"""Human-review provenance validation tests for graph relationships."""

from theo_dong_lich_su_data.graph import validate_graph

from test_graph_fixtures import bundle_copy, graph_copy


def add_review(graph, **overrides):
    review = {
        "reviewer": "human-reviewer",
        "reviewed_at": "2026-12-25",
        "status": "agrees",
        "note": "Đã đối chiếu đoạn nguồn.",
    }
    review.update(overrides)
    graph["relationships"][0]["human_reviews"] = [review]
    return review


def test_valid_human_review_preserves_relationship_status():
    graph = graph_copy()
    add_review(graph)
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []
    assert graph["relationships"][0]["status"] == "supported"


def test_not_reviewed_placeholder_cannot_carry_attribution():
    graph = graph_copy()
    add_review(graph, status="not_reviewed")
    result = validate_graph(graph, bundle_copy())
    assert any("must not carry reviewer or reviewed_at" in error for error in result.errors)


def test_explicit_not_reviewed_placeholder_is_valid():
    graph = graph_copy()
    graph["relationships"][0]["human_reviews"] = [{"status": "not_reviewed"}]
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []


def test_automated_identity_cannot_be_used_as_human_reviewer():
    graph = graph_copy()
    add_review(graph, reviewer="devin-cli")
    result = validate_graph(graph, bundle_copy())
    assert any("automated-looking reviewer" in error for error in result.errors)


def test_disagreement_requires_explanation_and_is_preserved_as_warning():
    graph = graph_copy()
    add_review(graph, status="disagrees", note=None, questions=[])
    result = validate_graph(graph, bundle_copy())
    assert any("requires a note or questions" in error for error in result.errors)

    graph = graph_copy()
    add_review(graph, status="disagrees", note="Nguồn không đủ chặt.")
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []
    assert any("conflicts with supported relationship" in warning for warning in result.warnings)
    assert graph["relationships"][0]["status"] == "supported"


def test_proposes_correction_requires_correction_payload_and_valid_status():
    graph = graph_copy()
    add_review(graph, status="proposes_correction")
    result = validate_graph(graph, bundle_copy())
    assert any("requires a non-empty proposed_correction" in error for error in result.errors)

    graph = graph_copy()
    add_review(
        graph,
        status="proposes_correction",
        proposed_correction={"assessment_status": "verified"},
    )
    result = validate_graph(graph, bundle_copy())
    assert any("proposed_correction.assessment_status unsupported" in error for error in result.errors)


def test_evidence_index_must_resolve():
    graph = graph_copy()
    add_review(graph, evidence_index=99)
    result = validate_graph(graph, bundle_copy())
    assert any("evidence_index must resolve" in error for error in result.errors)


def test_requests_research_requires_note_or_questions():
    graph = graph_copy()
    add_review(graph, status="requests_research", note=None)
    result = validate_graph(graph, bundle_copy())
    assert any("requires a note or questions" in error for error in result.errors)

    graph = graph_copy()
    add_review(graph, status="requests_research", note=None, questions=["Cần đối chiếu bản dịch nào?"])
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []
