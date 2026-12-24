"""Constants describing the Phase 8 knowledge-graph schema."""

from __future__ import annotations

from pathlib import Path

GRAPH_SCHEMA_VERSION = "knowledge-graph/v1"

ENTITY_TYPES = {
    "person",
    "polity",
    "dynasty",
    "place",
    "organization",
    "event",
    "institution",
    "concept",
}

IDENTITY_STATUSES = {"approved", "provisional", "ambiguous", "rejected"}
RELATIONSHIP_STATUSES = {"supported", "partial", "disputed", "traditional", "unresolved"}
EVIDENCE_STATUSES = {"supports", "partial", "contradicts", "cannot_assess"}

# This table is the machine-readable form of
# docs/knowledge-graph/relationship-taxonomy.md. Direction is significant.
RELATIONSHIP_ENDPOINT_COMPATIBILITY: dict[str, tuple[frozenset[str], frozenset[str]]] = {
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
    "moved_capital_to": (
        frozenset({"person", "polity"}),
        frozenset({"place"}),
    ),
    "controlled": (
        frozenset({"polity", "organization"}),
        frozenset({"place"}),
    ),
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

RELATIONSHIP_TYPES = frozenset(RELATIONSHIP_ENDPOINT_COMPATIBILITY)
SAME_ENDPOINT_TYPE_RELATIONSHIPS = {"succeeded"}

# The taxonomy marks moved_capital_to, controlled, and overthrew as required;
# ruled and commanded as normally required; and event-scoped fought_against as
# required. The initial graph uses event-scoped conflict edges, so validation
# requires valid_time for the complete controlled set rather than silently
# treating missing temporal scope as a settled historical claim.
TEMPORALLY_QUALIFIED_RELATIONSHIPS = {
    "ruled",
    "commanded",
    "fought_against",
    "moved_capital_to",
    "controlled",
    "overthrew",
}

ENTITY_FIELDS = {
    "id",
    "type",
    "name",
    "name_variants",
    "aliases",
    "description",
    "identity_status",
    "event_slug",
}
RELATIONSHIP_FIELDS = {
    "id",
    "source",
    "type",
    "target",
    "valid_time",
    "evidence",
    "status",
    "notes",
    "human_reviews",
}
EVIDENCE_FIELDS = {
    "event_slug",
    "source_id",
    "claim_id",
    "evidence_mode",
    "assessment_status",
    "status",
    "locator",
    "note",
    "reviewer",
    "reviewer_type",
    "assessed_at",
}
EVIDENCE_MODES = {"claim_linked", "direct_source"}
HUMAN_REVIEW_STATUSES = {
    "not_reviewed",
    "completed",
    "agrees",
    "proposes_correction",
    "disagrees",
    "requests_research",
}
HUMAN_REVIEW_FIELDS = {
    "reviewer",
    "reviewed_at",
    "status",
    "note",
    "questions",
    "evidence_index",
    "proposed_correction",
}
VALID_TIME_FIELDS = {"start", "end", "precision", "certainty", "calendar", "display"}

PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_GRAPH_PATH = PROJECT_ROOT / "knowledge-graph" / "vietnam.yaml"
DEFAULT_GRAPH_OUTPUT = (
    PROJECT_ROOT.parent.parent
    / "packages"
    / "landing"
    / "src"
    / "data"
    / "vietnam-knowledge-graph.json"
)
