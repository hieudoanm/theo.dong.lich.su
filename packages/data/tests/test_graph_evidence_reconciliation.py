"""Exact graph-evidence to canonical-claim reconciliation tests."""

from theo_dong_lich_su_data.graph import validate_graph

from test_graph_fixtures import bundle_copy, direct_evidence, evidence, graph_copy


def first_relationship_evidence(graph):
    return graph["relationships"][0]["evidence"][0]


def canonical_assessment(bundle):
    return bundle["events"][0]["claims"][0]["assessments"][0]


def test_correct_claim_source_assessment_combination_passes():
    result = validate_graph(graph_copy(), bundle_copy())
    assert result.errors == []


def test_existing_claim_with_wrong_source_fails():
    graph = graph_copy()
    first_relationship_evidence(graph)["source_id"] = "src-pending"
    result = validate_graph(graph, bundle_copy())
    assert any("has no assessment for claim" in error for error in result.errors)


def test_correct_source_with_incorrect_assessment_status_fails():
    graph = graph_copy()
    first_relationship_evidence(graph)["assessment_status"] = "partial"
    result = validate_graph(graph, bundle_copy())
    assert any("does not match canonical claim assessment" in error for error in result.errors)


def test_partial_canonical_assessment_cannot_be_promoted_to_supports():
    bundle = bundle_copy()
    canonical_assessment(bundle)["status"] = "partial"
    result = validate_graph(graph_copy(), bundle)
    assert any("does not match canonical claim assessment" in error for error in result.errors)


def test_contradictory_canonical_assessment_cannot_be_hidden():
    bundle = bundle_copy()
    canonical_assessment(bundle)["status"] = "contradicts"
    graph = graph_copy()
    first_relationship_evidence(graph)["assessment_status"] = "contradicts"
    result = validate_graph(graph, bundle)
    assert any("cannot hide contradictory evidence" in error or "requires every linked evidence assessment" in error for error in result.errors)


def test_missing_claim_assessment_fails():
    bundle = bundle_copy()
    bundle["events"][0]["claims"][0]["assessments"] = []
    result = validate_graph(graph_copy(), bundle)
    assert any("has no assessment for claim" in error for error in result.errors)


def test_claim_evidence_requires_exact_locator_and_provenance():
    graph = graph_copy()
    entry = first_relationship_evidence(graph)
    entry["locator"] = "đoạn khác"
    result = validate_graph(graph, bundle_copy())
    assert any("locator does not match canonical" in error for error in result.errors)

    graph = graph_copy()
    first_relationship_evidence(graph)["assessed_at"] = "2026-12-26"
    result = validate_graph(graph, bundle_copy())
    assert any("assessed_at does not match canonical" in error for error in result.errors)


def test_direct_source_evidence_requires_mode_locator_and_note():
    graph = graph_copy()
    entry = first_relationship_evidence(graph)
    entry.pop("claim_id")
    entry["evidence_mode"] = "direct_source"
    entry["note"] = "Đoạn nguồn nêu trực tiếp nhân vật tham gia sự kiện."
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []

    graph = graph_copy()
    entry = first_relationship_evidence(graph)
    entry.pop("claim_id")
    entry["evidence_mode"] = "direct_source"
    entry["note"] = "Đoạn nguồn nêu trực tiếp nhân vật tham gia sự kiện."
    entry.pop("locator")
    result = validate_graph(graph, bundle_copy())
    assert any("direct_source evidence requires a meaningful locator" in error for error in result.errors)

    graph = graph_copy()
    entry = first_relationship_evidence(graph)
    entry.pop("claim_id")
    entry["evidence_mode"] = "direct_source"
    entry.pop("note", None)
    result = validate_graph(graph, bundle_copy())
    assert any("direct_source evidence requires an explanatory note" in error for error in result.errors)


def test_claim_id_requires_claim_linked_mode():
    graph = graph_copy()
    first_relationship_evidence(graph)["evidence_mode"] = "direct_source"
    result = validate_graph(graph, bundle_copy())
    assert any("direct_source evidence must not have claim_id" in error for error in result.errors)


def test_unknown_event_and_claim_are_rejected():
    graph = graph_copy()
    first_relationship_evidence(graph)["event_slug"] = "vn-missing"
    result = validate_graph(graph, bundle_copy())
    assert any("references unknown event_slug" in error for error in result.errors)

    graph = graph_copy()
    first_relationship_evidence(graph)["claim_id"] = "missing-claim"
    result = validate_graph(graph, bundle_copy())
    assert any("does not resolve to a structured claim" in error for error in result.errors)


def test_pending_source_cannot_be_positive_direct_support():
    graph = graph_copy()
    entry = first_relationship_evidence(graph)
    entry.pop("claim_id")
    entry["evidence_mode"] = "direct_source"
    entry["source_id"] = "src-pending"
    entry["note"] = "Giải thích trực tiếp."
    result = validate_graph(graph, bundle_copy())
    assert any("requires source verification 'content_accessed'" in error for error in result.errors)


def test_reviewer_type_mismatch_is_rejected():
    bundle = bundle_copy()
    canonical_assessment(bundle)["reviewer_type"] = "human"
    canonical_assessment(bundle)["reviewer"] = "human-reviewer"
    result = validate_graph(graph_copy(), bundle)
    assert any("reviewer_type does not match canonical" in error for error in result.errors)
