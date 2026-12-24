"""Reference-integrity and evidence-semantics tests for graph validation."""

import copy

from theo_dong_lich_su_data.graph import validate_graph

from test_graph_fixtures import bundle_copy, direct_evidence, evidence, graph_copy


def test_relationship_ids_unique_and_lowercase_kebab():
    graph = graph_copy()
    graph["relationships"].append(copy.deepcopy(graph["relationships"][0]))
    result = validate_graph(graph, bundle_copy())
    assert any("duplicate relationship id" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0]["id"] = "Rel_BAD"
    result = validate_graph(graph, bundle_copy())
    assert any("Rel_BAD" in error and "lowercase kebab-case" in error for error in result.errors)


def test_dangling_relationship_endpoints_identify_relationship():
    graph = graph_copy()
    graph["relationships"][0]["source"] = "person-missing"
    graph["relationships"][1]["target"] = "place-missing"
    result = validate_graph(graph, bundle_copy())
    assert any("rel-person-participated" in error and "source 'person-missing'" in error for error in result.errors)
    assert any("rel-event-place" in error and "target 'place-missing'" in error for error in result.errors)


def test_evidence_is_required():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = []
    result = validate_graph(graph, bundle_copy())
    assert any("evidence must be a non-empty list" in error for error in result.errors)


def test_evidence_event_and_source_must_resolve():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [
        evidence(event_slug="vn-missing", source_id="src-missing")
    ]
    result = validate_graph(graph, bundle_copy())
    assert any("unknown event_slug 'vn-missing'" in error for error in result.errors)
    assert any("unknown source_id 'src-missing'" in error for error in result.errors)


def test_claim_id_must_resolve_to_structured_claim_in_same_event():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [evidence(claim_id="missing-claim")]
    result = validate_graph(graph, bundle_copy())
    assert any("claim_id 'missing-claim' does not resolve" in error for error in result.errors)

    graph = graph_copy()
    bundle = bundle_copy()
    del bundle["events"][0]["claims"]
    result = validate_graph(graph, bundle)
    assert any("does not resolve to a structured claim" in error for error in result.errors)


def test_positive_support_requires_content_accessed_source():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [evidence(source_id="src-pending")]
    result = validate_graph(graph, bundle_copy())
    assert any("requires source verification 'content_accessed'" in error for error in result.errors)


def test_negative_or_uncertain_evidence_may_use_pending_source():
    graph = graph_copy()
    graph["relationships"][0].update(
        {
            "status": "unresolved",
            "evidence": [
                evidence(
                    source_id="src-pending",
                    assessment_status="cannot_assess",
                    claim_id="principal-actions",
                )
            ],
        }
    )
    result = validate_graph(graph, bundle_copy())
    assert not any("content_accessed" in error for error in result.errors)


def test_evidence_status_controlled_and_status_alias_accepted():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [evidence(assessment_status="proves")]
    result = validate_graph(graph, bundle_copy())
    assert any("unsupported evidence status 'proves'" in error for error in result.errors)

    graph = graph_copy()
    entry = evidence()
    del entry["assessment_status"]
    entry["status"] = "supports"
    graph["relationships"][0]["evidence"] = [entry]
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []


def test_conflicting_evidence_status_aliases_rejected():
    graph = graph_copy()
    entry = evidence()
    entry["status"] = "partial"
    graph["relationships"][0]["evidence"] = [entry]
    result = validate_graph(graph, bundle_copy())
    assert any("assessment_status and status disagree" in error for error in result.errors)


def test_supported_requires_positive_support():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [direct_evidence(assessment_status="partial")]
    result = validate_graph(graph, bundle_copy())
    assert any("status 'supported' requires at least one supports evidence" in error for error in result.errors)


def test_supported_rejects_contradictory_or_unassessable_evidence():
    for status in ("contradicts", "cannot_assess"):
        graph = graph_copy()
        graph["relationships"][0]["evidence"] = [
            evidence(),
            direct_evidence(assessment_status=status),
        ]
        result = validate_graph(graph, bundle_copy())
        assert any("requires every linked evidence assessment to be supports" in error for error in result.errors)


def test_partial_requires_partial_or_supports_evidence():
    graph = graph_copy()
    graph["relationships"][0].update(
        {"status": "partial", "evidence": [direct_evidence(assessment_status="cannot_assess")]}
    )
    result = validate_graph(graph, bundle_copy())
    assert any("status 'partial' requires partial or supports evidence" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0].update(
        {"status": "partial", "evidence": [direct_evidence(assessment_status="partial")]}
    )
    result = validate_graph(graph, bundle_copy())
    assert not any("rel-person-participated" in error for error in result.errors)


def test_disputed_requires_contradicting_evidence_or_explanatory_note():
    graph = graph_copy()
    graph["relationships"][0].update(
        {"status": "disputed", "evidence": [direct_evidence(assessment_status="partial")], "notes": "Không rõ."}
    )
    result = validate_graph(graph, bundle_copy())
    assert any("status 'disputed' requires" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0].update(
        {"status": "disputed", "evidence": [direct_evidence(assessment_status="contradicts")], "notes": "Nguồn khác mâu thuẫn."}
    )
    result = validate_graph(graph, bundle_copy())
    assert not any("rel-person-participated" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0].update(
        {"status": "disputed", "evidence": [direct_evidence(assessment_status="partial")], "notes": "Có tranh chấp giữa các nguồn."}
    )
    result = validate_graph(graph, bundle_copy())
    assert any("status 'disputed' requires contradicting evidence" in error for error in result.errors)


def test_traditional_requires_traditional_certainty_or_note():
    graph = graph_copy()
    graph["relationships"][0]["status"] = "traditional"
    graph["relationships"][0]["notes"] = "Được truyền lại như một sự kiện."
    result = validate_graph(graph, bundle_copy())
    assert any("status 'traditional' requires" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0]["status"] = "traditional"
    graph["relationships"][0]["notes"] = "Theo truyền thống, nhân vật tham gia."
    result = validate_graph(graph, bundle_copy())
    assert not any("rel-person-participated" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0]["status"] = "traditional"
    graph["relationships"][0]["valid_time"] = {
        "start": {"year": 40},
        "end": None,
        "precision": "year",
        "certainty": "traditional",
        "calendar": "traditional",
    }
    graph["relationships"][0]["notes"] = "Được ghi nhận qua truyền khẩu."
    result = validate_graph(graph, bundle_copy())
    assert not any("rel-person-participated" in error for error in result.errors)


def test_unresolved_cannot_have_only_positive_support():
    graph = graph_copy()
    graph["relationships"][0]["status"] = "unresolved"
    result = validate_graph(graph, bundle_copy())
    assert any("cannot have only positive supports evidence" in error for error in result.errors)

    graph = graph_copy()
    graph["relationships"][0].update(
        {
            "status": "unresolved",
            "evidence": [evidence(), direct_evidence(assessment_status="cannot_assess")],
        }
    )
    result = validate_graph(graph, bundle_copy())
    assert not any("rel-person-participated" in error for error in result.errors)


def test_unknown_evidence_fields_are_rejected():
    graph = graph_copy()
    entry = evidence()
    entry["confidence"] = "high"
    graph["relationships"][0]["evidence"] = [entry]
    result = validate_graph(graph, bundle_copy())
    assert any("unknown fields ['confidence']" in error for error in result.errors)
