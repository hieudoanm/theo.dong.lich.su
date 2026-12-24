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
