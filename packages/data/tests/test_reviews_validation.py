"""Phase 5 review-record integrity tests."""

import copy
from pathlib import Path

import yaml

from theo_dong_lich_su_data.reviews import load_reviews, validate_reviews


def _document():
    return copy.deepcopy(load_reviews())


def _slugs(document):
    return {record["slug"] for record in document["reviews"]}


def test_missing_review_record_reports_slug_explicitly():
    document = _document()
    removed = document["reviews"].pop(0)
    errors = validate_reviews(document, _slugs(document) | {removed["slug"]})
    assert f"review {removed['slug']!r}: missing review record" in errors


def test_duplicate_review_record_rejected():
    document = _document()
    document["reviews"].append(copy.deepcopy(document["reviews"][0]))
    errors = validate_reviews(document, _slugs(document))
    assert any("duplicate review record" in error for error in errors)


def test_unknown_review_slug_rejected():
    document = _document()
    document["reviews"].append(
        {
            "slug": "vn-not-a-real-event",
            "status": "not_reviewed",
            "reviewer": "",
            "reviewed_at": "",
            "batch": 1,
            "assessments": {},
            "notes": "",
            "questions": [],
        }
    )
    errors = validate_reviews(document, _slugs(document) - {"vn-not-a-real-event"})
    assert any("unknown event slug" in error and "vn-not-a-real-event" in error for error in errors)


def test_unknown_record_and_document_fields_rejected():
    document = _document()
    document["unexpected"] = True
    document["reviews"][0]["unexpected"] = True
    errors = validate_reviews(document, _slugs(document))
    assert any("reviews document: unknown fields" in error for error in errors)
    assert any("unknown fields" in error for error in errors)


def test_invalid_status_and_assessment_vocabulary_rejected():
    document = _document()
    record = document["reviews"][0]
    record["status"] = "looks_good"
    record["assessments"] = {"content": "probably_fine", "mystery": "confirmed"}
    errors = validate_reviews(document, _slugs(document))
    assert any("unsupported status 'looks_good'" in error for error in errors)
    assert any("assessments.content" in error and "unsupported" in error for error in errors)
    assert any("unknown assessment fields" in error and "mystery" in error for error in errors)


def test_reviewed_at_must_be_real_iso_calendar_date():
    document = _document()
    document["reviews"][0]["reviewer"] = "test-reviewer"
    document["reviews"][0]["reviewed_at"] = "2026-02-31"
    errors = validate_reviews(document, _slugs(document))
    assert any("reviewed_at is not a valid calendar date" in error for error in errors)


def test_reviewer_and_reviewed_at_must_be_supplied_together():
    document = _document()
    document["reviews"][0]["reviewed_at"] = ""
    document["reviews"][0]["reviewer"] = "test-reviewer"
    errors = validate_reviews(document, _slugs(document))
    assert any("reviewer and reviewed_at must be supplied together" in error for error in errors)


def test_fully_reviewed_requires_all_dimensions_assessed():
    document = _document()
    record = document["reviews"][0]
    record["status"] = "fully_reviewed"
    record["assessments"] = {"identity": "confirmed"}
    errors = validate_reviews(document, _slugs(document))
    assert any("fully_reviewed has unassessed dimensions" in error for error in errors)


def test_committed_review_records_are_valid():
    document = _document()
    assert validate_reviews(document, _slugs(document)) == []
    events_path = Path(__file__).resolve().parents[1] / "events/vietnam.yaml"
    assert len(document["reviews"]) == len(yaml.safe_load(events_path.read_text())["events"])


def test_research_batch_must_use_controlled_vocabulary():
    document = _document()
    document["reviews"][0]["research_batch"] = 99
    errors = validate_reviews(document, _slugs(document))
    assert any("research_batch must be one of" in error for error in errors)


def test_valid_research_batch_accepted():
    document = _document()
    document["reviews"][0]["research_batch"] = 2
    errors = validate_reviews(document, _slugs(document))
    assert not any("research_batch" in error for error in errors)
