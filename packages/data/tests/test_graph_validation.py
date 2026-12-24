"""Structural and temporal validation tests for the knowledge graph."""

import copy

from theo_dong_lich_su_data.graph import load_graph, validate_graph
from theo_dong_lich_su_data.graph_models import DEFAULT_GRAPH_PATH

from test_graph_fixtures import bundle_copy, direct_evidence, evidence, graph_copy, valid_time


def test_valid_synthetic_graph():
    result = validate_graph(graph_copy(), bundle_copy())
    assert result.errors == []
    assert result.warnings == []
    assert result.valid


def test_canonical_graph_file_loads_expected_shape():
    graph = load_graph(DEFAULT_GRAPH_PATH)
    assert graph["schema_version"] == "knowledge-graph/v1"
    assert len(graph["entities"]) == 72
    assert len(graph["relationships"]) == 75


def test_wrong_schema_version_rejected():
    graph = graph_copy()
    graph["schema_version"] = "knowledge-graph/v2"
    result = validate_graph(graph, bundle_copy())
    assert any("unsupported graph schema_version" in error for error in result.errors)


def test_entity_ids_must_be_unique_lowercase_kebab():
    graph = graph_copy()
    graph["entities"].append(copy.deepcopy(graph["entities"][0]))
    graph["entities"][1]["id"] = "Person_Bad"
    result = validate_graph(graph, bundle_copy())
    assert any("Person_Bad" in error and "lowercase kebab-case" in error for error in result.errors)

    graph = graph_copy()
    graph["entities"].append(copy.deepcopy(graph["entities"][0]))
    result = validate_graph(graph, bundle_copy())
    assert any("person-a: duplicate entity id" in error for error in result.errors)


def test_invalid_entity_type_identity_and_empty_name_rejected():
    graph = graph_copy()
    entity = graph["entities"][0]
    entity["type"] = "nation"
    entity["identity_status"] = "certain"
    entity["name"] = "  "
    result = validate_graph(graph, bundle_copy())
    assert any("unsupported entity type" in error for error in result.errors)
    assert any("unsupported identity_status" in error for error in result.errors)
    assert any("name must be a non-empty string" in error for error in result.errors)


def test_duplicate_aliases_within_and_across_entities():
    graph = graph_copy()
    graph["entities"][0]["name_variants"].append("Nguyễn A")
    result = validate_graph(graph, bundle_copy())
    assert result.valid
    assert any("duplicate alias" in warning for warning in result.warnings or [])

    graph = graph_copy()
    graph["entities"][1]["name_variants"] = ["Nguyễn A"]
    result = validate_graph(graph, bundle_copy())
    assert any("also used by entity" in error for error in result.errors)


def test_event_slug_entity_rules():
    graph = graph_copy()
    graph["entities"][3]["event_slug"] = "vn-missing"
    result = validate_graph(graph, bundle_copy())
    assert any("does not resolve to a canonical event" in error for error in result.errors)

    graph = graph_copy()
    del graph["entities"][3]["event_slug"]
    result = validate_graph(graph, bundle_copy())
    assert any("event entity requires event_slug" in error for error in result.errors)

    graph = graph_copy()
    graph["entities"][0]["event_slug"] = "vn-test-event"
    result = validate_graph(graph, bundle_copy())
    assert any("non-event entity must not have event_slug" in error for error in result.errors)


def test_orphan_non_event_entity_warns_but_event_and_rejected_do_not():
    graph = graph_copy()
    graph["entities"].append(
        {
            "id": "concept-orphan",
            "type": "concept",
            "name": "Khái niệm mồ côi",
            "identity_status": "approved",
        }
    )
    graph["entities"].append(
        {
            "id": "event-orphan",
            "type": "event",
            "name": "Sự kiện mồ côi",
            "identity_status": "approved",
            "event_slug": "vn-test-event",
        }
    )
    graph["entities"].append(
        {
            "id": "person-rejected",
            "type": "person",
            "name": "Nhân vật bị loại",
            "identity_status": "rejected",
        }
    )
    result = validate_graph(graph, bundle_copy())
    warnings = result.warnings or []
    assert any("concept-orphan" in warning for warning in warnings)
    assert not any("event-orphan" in warning for warning in warnings)
    assert not any("person-rejected" in warning for warning in warnings)


def test_endpoint_compatibility_rejects_wrong_direction_and_type():
    graph = graph_copy()
    relationship = graph["relationships"][0]
    relationship["source"] = "place-a"
    result = validate_graph(graph, bundle_copy())
    assert any("incompatible endpoint types" in error for error in result.errors)

    graph = graph_copy()
    relationship = graph["relationships"][1]
    relationship["source"] = "place-a"
    relationship["target"] = "event-test"
    result = validate_graph(graph, bundle_copy())
    assert any("incompatible endpoint types" in error for error in result.errors)


def test_succeeded_requires_same_endpoint_type():
    graph = graph_copy()
    graph["entities"][1]["type"] = "polity"
    graph["relationships"][2].update(
        {
            "type": "succeeded",
            "source": "person-a",
            "target": "organization-a",
            "valid_time": None,
        }
    )
    result = validate_graph(graph, bundle_copy())
    assert any("requires source and target entity types to match" in error for error in result.errors)


def test_unknown_relationship_type_rejected():
    graph = graph_copy()
    graph["relationships"][0]["type"] = "related_to"
    result = validate_graph(graph, bundle_copy())
    assert any("unsupported relationship type" in error for error in result.errors)


def test_self_edge_rejected_even_when_types_are_compatible():
    graph = graph_copy()
    graph["relationships"][0].update(
        {"type": "fought_against", "source": "person-a", "target": "person-a", "valid_time": valid_time()}
    )
    result = validate_graph(graph, bundle_copy())
    assert any("self edges are not allowed" in error for error in result.errors)


def test_required_temporal_qualifier():
    graph = graph_copy()
    graph["relationships"][2]["valid_time"] = None
    result = validate_graph(graph, bundle_copy())
    assert any("requires valid_time" in error for error in result.errors)


def test_valid_time_controlled_values_and_display_shape():
    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "minute"
    result = validate_graph(graph, bundle_copy())
    assert any("precision 'minute' unsupported" in error for error in result.errors)

    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["certainty"] = "certain"
    value["calendar"] = "julian"
    value["display"] = " "
    result = validate_graph(graph, bundle_copy())
    assert any("certainty 'certain' unsupported" in error for error in result.errors)
    assert any("calendar 'julian' unsupported" in error for error in result.errors)
    assert any("display must be a non-empty string" in error for error in result.errors)


def test_valid_time_granularity_rules():
    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "year"
    result = validate_graph(graph, bundle_copy())
    assert any("cannot carry month/day" in error for error in result.errors)

    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "day"
    del value["start"]["day"]
    result = validate_graph(graph, bundle_copy())
    assert any("precision 'day' requires start day" in error for error in result.errors)


def test_valid_time_end_ordering_and_range_requirements():
    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["end"] = {"year": 1967, "month": 1, "day": 1}
    result = validate_graph(graph, bundle_copy())
    assert any("valid_time.end definitely precedes valid_time.start" in error for error in result.errors)

    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "range"
    value["end"] = None
    result = validate_graph(graph, bundle_copy())
    assert any("precision 'range' requires end" in error for error in result.errors)


def test_mixed_granularity_ordering_does_not_invent_precision():
    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "range"
    value["start"] = {"year": 1968, "month": 6}
    value["end"] = {"year": 1968}
    result = validate_graph(graph, bundle_copy())
    assert not any("definitely precedes" in error for error in result.errors)

    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "range"
    value["start"] = {"year": 1969}
    value["end"] = {"year": 1968}
    result = validate_graph(graph, bundle_copy())
    assert any("definitely precedes" in error for error in result.errors)


def test_year_month_day_interval_end_is_allowed_by_taxonomy():
    graph = graph_copy()
    value = graph["relationships"][2]["valid_time"]
    value["precision"] = "year"
    value["start"] = {"year": 1968}
    value["end"] = {"year": 1969}
    result = validate_graph(graph, bundle_copy())
    assert result.errors == []


def test_duplicate_relationship_same_endpoints_and_time_rejected():
    graph = graph_copy()
    duplicate = copy.deepcopy(graph["relationships"][2])
    duplicate["id"] = "rel-person-commanded-copy"
    graph["relationships"].append(duplicate)
    result = validate_graph(graph, bundle_copy())
    assert any("duplicate relationship" in error for error in result.errors)


def test_duplicate_relationship_can_be_explicitly_justified():
    graph = graph_copy()
    duplicate = copy.deepcopy(graph["relationships"][2])
    duplicate["id"] = "rel-person-commanded-copy"
    duplicate["notes"] = "Duplicate intentional: distinct periods are documented in the source note."
    graph["relationships"].append(duplicate)
    result = validate_graph(graph, bundle_copy())
    assert not any("duplicate relationship" in error for error in result.errors)


def test_positive_support_requires_content_accessed_source():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [evidence(source_id="src-pending")]
    result = validate_graph(graph, bundle_copy())
    assert any("requires source verification 'content_accessed'" in error for error in result.errors)


def test_supported_relationship_requires_supporting_assessment():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [direct_evidence(assessment_status="partial")]
    result = validate_graph(graph, bundle_copy())
    assert any("requires at least one supports evidence" in error for error in result.errors)


def test_supported_relationship_rejects_contradictory_or_unassessable_evidence():
    graph = graph_copy()
    graph["relationships"][0]["evidence"].append(
        direct_evidence(assessment_status="contradicts", source_id="src-accessed")
    )
    result = validate_graph(graph, bundle_copy())
    assert any("requires every linked evidence assessment to be supports" in error for error in result.errors)


def test_unresolved_relationship_cannot_have_only_positive_evidence():
    graph = graph_copy()
    graph["relationships"][0]["status"] = "unresolved"
    result = validate_graph(graph, bundle_copy())
    assert any("cannot have only positive supports evidence" in error for error in result.errors)


def test_unknown_claim_reference_is_rejected_when_event_exists():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = [evidence(claim_id="missing-claim")]
    result = validate_graph(graph, bundle_copy())
    assert any("does not resolve to a structured claim" in error for error in result.errors)


def test_missing_evidence_and_provenance_are_rejected():
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = []
    result = validate_graph(graph, bundle_copy())
    assert any("evidence must be a non-empty list" in error for error in result.errors)

    graph = graph_copy()
    provenanceless = evidence()
    del provenanceless["reviewer"]
    graph["relationships"][0]["evidence"] = [provenanceless]
    result = validate_graph(graph, bundle_copy())
    assert any("missing required provenance field 'reviewer'" in error for error in result.errors)


def test_duplicate_justification_may_be_on_original_relationship():
    graph = graph_copy()
    graph["relationships"][2]["notes"] = "Duplicate intentional: distinct periods are documented."
    duplicate = copy.deepcopy(graph["relationships"][2])
    duplicate["id"] = "rel-person-commanded-copy"
    duplicate["notes"] = "Second assertion of the same scoped claim."
    graph["relationships"].append(duplicate)
    result = validate_graph(graph, bundle_copy())
    assert not any("duplicate relationship" in error for error in result.errors)
