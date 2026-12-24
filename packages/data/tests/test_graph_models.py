"""Schema constant and basic parsing tests for the Phase 8 graph model."""

from theo_dong_lich_su_data.graph import validate_graph
from theo_dong_lich_su_data.graph_models import (
    ENTITY_TYPES,
    GRAPH_SCHEMA_VERSION,
    IDENTITY_STATUSES,
    RELATIONSHIP_ENDPOINT_COMPATIBILITY,
    RELATIONSHIP_STATUSES,
)
from test_graph_fixtures import bundle_copy, graph_copy


def test_controlled_vocabularies_include_required_initial_types():
    assert GRAPH_SCHEMA_VERSION == "knowledge-graph/v1"
    assert {
        "person",
        "polity",
        "dynasty",
        "place",
        "organization",
        "event",
        "institution",
        "concept",
    } <= ENTITY_TYPES
    assert {"approved", "provisional", "ambiguous", "rejected"} <= IDENTITY_STATUSES
    assert {"supported", "partial", "disputed", "traditional", "unresolved"} <= RELATIONSHIP_STATUSES
    for relationship_type in (
        "participated_in",
        "led_by",
        "founded",
        "ruled",
        "commanded",
        "fought_against",
        "occurred_at",
        "capital_of",
        "moved_capital_to",
        "controlled",
        "resulted_in",
        "contributed_to",
        "overthrew",
    ):
        assert relationship_type in RELATIONSHIP_ENDPOINT_COMPATIBILITY


def test_valid_graph_parsing_and_optional_null_temporal_fields():
    result = validate_graph(graph_copy(), bundle_copy())
    assert result.errors == []


def test_invalid_entity_type_and_missing_name_are_errors():
    graph = graph_copy()
    graph["entities"][0]["type"] = "nation"
    graph["entities"][1]["name"] = ""
    result = validate_graph(graph, bundle_copy())
    assert any("unsupported entity type" in error for error in result.errors)
    assert any("name must be a non-empty string" in error for error in result.errors)


def test_invalid_entity_id_is_an_error():
    graph = graph_copy()
    graph["entities"][0]["id"] = "Person A"
    result = validate_graph(graph, bundle_copy())
    assert any("id must be lowercase kebab-case" in error for error in result.errors)


def test_invalid_relationship_type_and_status_are_errors():
    graph = graph_copy()
    graph["relationships"][0]["type"] = "related_to"
    graph["relationships"][0]["status"] = "verified"
    result = validate_graph(graph, bundle_copy())
    assert any("unsupported relationship type" in error for error in result.errors)
    assert any("unsupported relationship status" in error for error in result.errors)


def test_endpoint_compatibility_exactly_reflects_taxonomy_table():
    assert RELATIONSHIP_ENDPOINT_COMPATIBILITY == {
        "participated_in": (
            frozenset({"person", "polity", "organization", "dynasty"}),
            frozenset({"event"}),
        ),
        "led_by": (frozenset({"event"}), frozenset({"person"})),
        "founded": (
            frozenset({"person", "polity", "organization"}),
            frozenset({"polity", "dynasty", "organization", "institution"}),
        ),
        "succeeded": (
            frozenset({"dynasty", "polity", "person"}),
            frozenset({"dynasty", "polity", "person"}),
        ),
        "ruled": (frozenset({"person"}), frozenset({"polity"})),
        "commanded": (frozenset({"person"}), frozenset({"organization"})),
        "fought_against": (
            frozenset({"person", "polity", "organization"}),
            frozenset({"person", "polity", "organization"}),
        ),
        "occurred_at": (frozenset({"event"}), frozenset({"place"})),
        "located_at": (
            frozenset({"place", "institution", "organization"}),
            frozenset({"place"}),
        ),
        "capital_of": (frozenset({"place"}), frozenset({"polity"})),
        "moved_capital_to": (frozenset({"person", "polity"}), frozenset({"place"})),
        "controlled": (frozenset({"polity", "organization"}), frozenset({"place"})),
        "resulted_in": (
            frozenset({"event"}),
            frozenset({"event", "polity", "dynasty", "institution"}),
        ),
        "contributed_to": (frozenset({"event"}), frozenset({"event"})),
        "overthrew": (
            frozenset({"person", "organization", "polity", "event"}),
            frozenset({"person", "polity", "dynasty"}),
        ),
    }
