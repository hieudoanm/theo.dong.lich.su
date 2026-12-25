"""Phase 5 evidence-state and evidence-report regression tests."""

from theo_dong_lich_su_data.pipeline import validate_bundle
from theo_dong_lich_su_data.review import evidence_report
from test_schema_v3 import ERA, SOURCE, _bundle, _event


def _assessed_citation(**overrides):
    citation = {
        "source": "src-test-001",
        "supports": ["date", "title", "summary", "type", "historical_status"],
        "claim_status": "supports",
        "reviewer": "automated-test",
        "verified_at": "2026-12-24",
    }
    citation.update(overrides)
    return citation


def test_unknown_precision_allows_null_start():
    event = _event(date={"start": None, "end": None, "precision": "unknown", "certainty": "uncertain", "calendar": "gregorian", "display": "chưa rõ"})
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_supports_scope_requires_assessed_claim_status():
    citation = _assessed_citation()
    del citation["claim_status"]
    event = _event(citations=[citation])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("supports claims require an assessed claim_status" in e for e in result.errors)


def test_positive_claim_requires_supports_and_real_verified_date():
    missing_scope = _event(citations=[_assessed_citation(supports=[])])
    bad_date = _event(slug="vn-b", citations=[_assessed_citation(verified_at="2026-02-31")])
    result = validate_bundle(_bundle([missing_scope, bad_date]))
    assert any("requires supports claims" in e for e in result.errors)
    assert any("verified_at is not a valid calendar date" in e for e in result.errors)


def test_assessed_citation_requires_content_accessed_source():
    pending_source = {**SOURCE, "verification": "pending"}
    event = _event(citations=[_assessed_citation()])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")], sources=[pending_source]))
    assert any("requires source verification 'content_accessed'" in e for e in result.errors)


def test_reviewer_and_verified_at_are_pairwise():
    event = _event(citations=[_assessed_citation(reviewer=None)])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("reviewer and verified_at must be supplied together" in e for e in result.errors)


def test_verified_source_lifecycle_requires_minimum_metadata():
    incomplete = {k: v for k, v in SOURCE.items() if k != "publisher"}
    event = _event(citations=[{"source": "src-test-001"}])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")], sources=[incomplete]))
    assert any("requires metadata fields" in e for e in result.errors)


def test_duplicate_source_url_is_an_error():
    duplicate = {**SOURCE, "id": "src-test-002"}
    event = _event(citations=[{"source": "src-test-001"}])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")], sources=[SOURCE, duplicate]))
    assert any("duplicate source url" in e for e in result.errors)


def test_evidence_report_counts_claims_and_unresolved_gaps():
    covered = _event(citations=[_assessed_citation()])
    uncovered = _event(slug="vn-uncovered", citations=[{"source": "src-test-001"}])
    report = evidence_report([covered, uncovered], [SOURCE])
    assert report["sources_content_accessed"] == 1
    assert report["citations_total"] == 2
    assert report["citations_assessed"] == 1
    assert report["claims_supported"] == 5
    assert report["events_important_claims_assessed"] == ["vn-test-event"]
    assert report["events_unresolved_evidence_gaps"]["vn-uncovered"] == [
        "date",
        "title",
        "summary",
        "type",
        "historical_status",
    ]


def test_context_is_required_in_evidence_coverage_when_present():
    citation = _assessed_citation()
    event = _event(
        citations=[citation],
        context={"background": "Bối cảnh lịch sử."},
    )
    report = evidence_report([event], [SOURCE])
    assert report["events_unresolved_evidence_gaps"]["vn-test-event"] == ["context"]

    citation["supports"].append("context")
    report = evidence_report([event], [SOURCE])
    assert report["events_important_claims_assessed"] == ["vn-test-event"]


def _structured_claim(**overrides):
    claim = {
        "id": "date-of-event",
        "category": "date",
        "text": "Sự kiện xảy ra trong năm 1900.",
        "assessments": [
            {
                "source": "src-test-001",
                "locator": "phần đầu",
                "status": "supports",
                "reviewer": "automated-test",
                "reviewer_type": "automated",
                "assessed_at": "2026-12-24",
                "note": "Nguồn thử nghiệm xác nhận niên đại.",
            }
        ],
    }
    claim.update(overrides)
    return claim


def test_valid_structured_claim_evidence():
    event = _event(claims=[_structured_claim()])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_structured_claim_requires_real_calendar_assessment_date():
    claim = _structured_claim()
    claim["assessments"][0]["assessed_at"] = "2026-02-31"
    event = _event(claims=[claim])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("assessed_at is not a valid calendar date" in e for e in result.errors)


def test_structured_claim_assessment_requires_content_accessed_source():
    pending_source = {**SOURCE, "verification": "metadata_verified"}
    event = _event(claims=[_structured_claim()])
    result = validate_bundle(
        _bundle([event, _event(slug="vn-b")], sources=[pending_source])
    )
    assert any("requires source verification 'content_accessed'" in e for e in result.errors)


def test_structured_claim_human_provenance_rejects_automated_identity():
    claim = _structured_claim()
    claim["assessments"][0].update(
        {"reviewer": "devin-research", "reviewer_type": "human"}
    )
    event = _event(claims=[claim])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("cannot be marked human" in e for e in result.errors)


def test_structured_claim_report_distinguishes_conflicting_and_missing_locator():
    source_two = {**SOURCE, "id": "src-test-002", "url": "https://example.com/other"}
    claim = _structured_claim()
    assessment = dict(claim["assessments"][0])
    assessment["source"] = "src-test-002"
    assessment["status"] = "contradicts"
    del assessment["locator"]
    claim["assessments"].append(assessment)
    event = _event(claims=[claim])
    report = evidence_report([event], [SOURCE, source_two])
    assert report["structured_claims_conflicting"] == 1
    assert report["structured_claims_unresolved"] == 1
    assert report["structured_claim_assessments_supported"] == 1
    assert report["structured_claim_assessments_contradicted"] == 1
    assert report["structured_claim_assessments_missing_locator"] == 1
    assert report["events_unresolved_structured_claims"]["vn-test-event"] == [
        "date-of-event: conflicting"
    ]


def test_structured_claim_report_counts_partial_as_not_positively_supported():
    claim = _structured_claim()
    claim["assessments"][0]["status"] = "partial"
    event = _event(claims=[claim])
    report = evidence_report([event], [SOURCE])
    assert report["structured_claims_supported"] == 0
    assert report["structured_claims_partially_supported"] == 1
    assert report["structured_claims_unresolved"] == 1
    assert report["structured_claim_assessments_automated"] == 1
    assert report["structured_claim_assessments_human"] == 0


def test_multiple_structured_claims_can_use_different_sources():
    source_two = {**SOURCE, "id": "src-test-002", "url": "https://example.com/other"}
    first = _structured_claim()
    second = _structured_claim(id="event-outcome", category="outcome")
    second["assessments"][0]["source"] = "src-test-002"
    event = _event(claims=[first, second])
    result = validate_bundle(
        _bundle([event, _event(slug="vn-b")], sources=[SOURCE, source_two])
    )
    assert result.errors == []
    report = evidence_report([event], [SOURCE, source_two])
    assert report["structured_claims_supported"] == 2
    assert report["structured_claim_assessments_supported"] == 2
