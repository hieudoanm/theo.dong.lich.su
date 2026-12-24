"""Phase 4 review ledger tests — completeness, vocabulary, dataset integrity."""

import csv
from collections import Counter
from pathlib import Path

import pytest
import yaml

from theo_dong_lich_su_data.pipeline import DEFAULT_EVENTS_PATH, validate_bundle
from theo_dong_lich_su_data.review import (
    LEDGER_FIELDS,
    build_ledger,
    ledger_row,
    review_report,
)
from theo_dong_lich_su_data.reviews import load_reviews, review_map

DATA_DIR = Path(__file__).resolve().parents[1]
LEDGER_PATH = (
    DATA_DIR.parents[1] / "docs/data-quality/phase-4-review-ledger.csv"
)

REVIEW_STATUSES = {
    "not_reviewed",
    "needs_source",
    "source_found",
    "partially_reviewed",
    "date_reviewed",
    "content_reviewed",
    "fully_reviewed",
    "disputed",
    "unverifiable",
}


@pytest.fixture(scope="module")
def bundle():
    return yaml.safe_load(DEFAULT_EVENTS_PATH.read_text(encoding="utf-8"))


@pytest.fixture(scope="module")
def ledger_rows(bundle):
    records = review_map(load_reviews())
    return build_ledger(bundle["events"], records)


def test_ledger_has_one_row_per_event(bundle, ledger_rows):
    slugs = [e["slug"] for e in bundle["events"]]
    assert len(ledger_rows) == len(slugs)
    assert len({r["slug"] for r in ledger_rows}) == len(slugs)
    assert set(r["slug"] for r in ledger_rows) == set(slugs)


def test_committed_ledger_csv_covers_every_slug(bundle):
    with LEDGER_PATH.open(newline="", encoding="utf-8") as file:
        rows = list(csv.DictReader(file))
    slugs = {e["slug"] for e in bundle["events"]}
    assert {r["slug"] for r in rows} == slugs
    assert len(rows) == len(slugs)


def test_ledger_vocabularies_are_controlled(bundle, ledger_rows):
    allowed = {
        "review_status": REVIEW_STATUSES,
        "identity_status": {"unassessed", "questionable", "verified"},
        "date_status": {
            "unassessed",
            "established_unverified",
            "approximate_unverified",
            "disputed",
            "traditional",
            "uncertain",
            "reviewed",
            "corrected",
            "precision_reduced",
        },
        "content_status": {
            "unreviewed",
            "confirmed",
            "rewritten",
            "thin",
            "truncated",
            "bio_intro",
            "geo_intro",
            "title_only",
            "flagged",
            "boilerplate",
            "unassessed",
        },
        "type_status": {"provisional", "reviewed", "ambiguous"},
        "source_status": {
            "missing",
            "referenced_only",
            "claim_attributed",
            "verified",
            "accessed",
            "gaps_documented",
        },
        "historical_status": {"established", "traditional", "disputed", "uncertain"},
    }
    for row in ledger_rows:
        for column, values in allowed.items():
            assert row[column] in values, f"{row['slug']}.{column}={row[column]!r}"
        for column in LEDGER_FIELDS:
            assert column in row


def test_disputed_event_is_flagged_in_ledger(ledger_rows):
    disputed = [r for r in ledger_rows if r["historical_status"] == "disputed"]
    assert len(disputed) >= 1
    assert all(r["review_status"] == "disputed" for r in disputed)


def test_tonkin_second_incident_is_disputed(ledger_rows):
    by_slug = {r["slug"]: r for r in ledger_rows}
    row = by_slug["vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964"]
    assert row["historical_status"] == "disputed"
    assert row["review_status"] == "disputed"


def test_corrected_events_marked_content_reviewed(bundle, ledger_rows):
    by_slug = {r["slug"]: r for r in ledger_rows}
    for slug in ("vn-au-lac-257", "vn-co-loa-citadel-257", "vn-ho-quy-ly-1400"):
        assert by_slug[slug]["review_status"] == "content_reviewed"
        assert by_slug[slug]["content_status"] == "rewritten"
        assert by_slug[slug]["type_status"] == "reviewed"
        assert by_slug[slug]["reviewed_by"]


def test_sports_events_have_dedicated_type(bundle):
    sports = [e for e in bundle["events"] if e.get("type") == "sports_event"]
    assert len(sports) >= 2
    assert all(e.get("type") != "other" for e in bundle["events"])


def test_no_duration_statistic_records(bundle):
    for event in bundle["events"]:
        title = event["title"]
        assert "kéo dài" not in title or "năm (" not in title, title


def test_review_report_shape(bundle, ledger_rows):
    report = review_report(bundle["events"], ledger_rows)
    assert report["total_events"] == len(bundle["events"])
    for key in ("review_status", "date_status", "event_types"):
        assert key in report
        assert sum(report[key].values()) >= 0


def test_ledger_row_flags_bio_intro():
    event = {
        "slug": "vn-test-bio",
        "title": "Vua Test lên ngôi",
        "summary": "Vua Test (chữ Hán: 某; 900 – 950) là một vị vua nổi tiếng.",
        "historical_status": "established",
        "date": {"certainty": "established"},
        "citations": [{"source": "src-x"}],
    }
    row = ledger_row(event)
    assert row["content_status"] == "bio_intro"
    assert row["identity_status"] == "questionable"
    assert row["review_status"] == "needs_source"




def test_explicit_content_assessments_are_not_replaced_by_heuristics():
    event = {
        "slug": "vn-test-content",
        "title": "Vua Test lên ngôi",
        "summary": "Vua Test (chữ Hán: 某; 900 – 950) là một vị vua nổi tiếng.",
        "historical_status": "established",
        "date": {"certainty": "established"},
        "citations": [{"source": "src-x"}],
    }
    expected = {
        "confirmed": "confirmed",
        "rewritten": "rewritten",
        "flagged": "flagged",
    }
    for assessment, status in expected.items():
        row = ledger_row(
            event,
            {
                "status": "content_reviewed",
                "reviewer": "test-reviewer",
                "reviewed_at": "2026-12-24",
                "assessments": {"content": assessment},
            },
        )
        assert row["content_status"] == status


def test_real_dataset_still_validates(bundle):
    result = validate_bundle(bundle)
    assert result.valid, result.errors
