"""Loading and structural/evidence validation for the knowledge graph."""

from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any

import yaml

from .graph_models import (
    DEFAULT_GRAPH_PATH,
    ENTITY_FIELDS,
    ENTITY_TYPES,
    EVIDENCE_FIELDS,
    EVIDENCE_MODES,
    EVIDENCE_STATUSES,
    GRAPH_SCHEMA_VERSION,
    HUMAN_REVIEW_FIELDS,
    HUMAN_REVIEW_STATUSES,
    IDENTITY_STATUSES,
    RELATIONSHIP_ENDPOINT_COMPATIBILITY,
    RELATIONSHIP_FIELDS,
    RELATIONSHIP_STATUSES,
    SAME_ENDPOINT_TYPE_RELATIONSHIPS,
    TEMPORALLY_QUALIFIED_RELATIONSHIPS,
    VALID_TIME_FIELDS,
)
from .pipeline import (
    SLUG_PATTERN,
    V3_CALENDARS,
    V3_CERTAINTIES,
    V3_PRECISIONS,
    V3_REVIEWER_TYPES,
    ValidationResult,
    _validate_date_point,
    _validate_iso_datetime_date,
)

_DISPUTED_NOTE_RE = re.compile(r"conflict|tranh\s+chấp|disputed", re.IGNORECASE)
_TRADITIONAL_NOTE_RE = re.compile(r"traditional|truyền\s+thống", re.IGNORECASE)
_DUPLICATE_JUSTIFICATION_RE = re.compile(
    r"duplicate|trùng\s+lặp|intentional|có\s+chủ\s+đích|distinct\s+periods|giai\s+đoạn\s+khác",
    re.IGNORECASE,
)


def load_graph(path: Path = DEFAULT_GRAPH_PATH) -> dict[str, Any]:
    """Load a graph YAML document and check its two primary list sections."""
    with path.open(encoding="utf-8") as file:
        document = yaml.safe_load(file)
    if not isinstance(document, dict):
        raise ValueError(f"{path} must contain a YAML mapping")
    if not isinstance(document.get("entities"), list):
        raise ValueError(f"{path} must contain a top-level 'entities' list")
    if not isinstance(document.get("relationships"), list):
        raise ValueError(f"{path} must contain a top-level 'relationships' list")
    return document


def _id_label(value: Any, fallback: str) -> str:
    return value if isinstance(value, str) and value else fallback


def _entity_aliases(entity: dict[str, Any]) -> list[str]:
    aliases: list[str] = []
    for field in ("name_variants", "aliases"):
        values = entity.get(field)
        if isinstance(values, list):
            aliases.extend(value for value in values if isinstance(value, str))
    return aliases


def _validate_entity_lists(
    entities: list[Any], errors: list[str], warnings: list[str]
) -> dict[str, dict[str, Any]]:
    by_id: dict[str, dict[str, Any]] = {}
    alias_owner: dict[str, str] = {}

    for index, entity in enumerate(entities, start=1):
        label = _id_label(
            entity.get("id") if isinstance(entity, dict) else None,
            f"entity #{index}",
        )
        if not isinstance(entity, dict):
            errors.append(f"{label}: entity must be a mapping")
            continue

        extra = set(entity) - ENTITY_FIELDS
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")
        entity_id = entity.get("id")
        if not isinstance(entity_id, str) or not SLUG_PATTERN.fullmatch(entity_id):
            errors.append(f"{label}: id must be lowercase kebab-case")
        elif entity_id in by_id:
            errors.append(f"{label}: duplicate entity id")
        else:
            by_id[entity_id] = entity

        entity_type = entity.get("type")
        if entity_type not in ENTITY_TYPES:
            errors.append(f"{label}: unsupported entity type {entity_type!r}")
        identity_status = entity.get("identity_status")
        if identity_status not in IDENTITY_STATUSES:
            errors.append(
                f"{label}: unsupported identity_status {identity_status!r}"
            )
        if not isinstance(entity.get("name"), str) or not entity["name"].strip():
            errors.append(f"{label}: name must be a non-empty string")
        if "description" in entity and not isinstance(entity["description"], str):
            errors.append(f"{label}: description must be a string")

        for field in ("name_variants", "aliases"):
            if field not in entity:
                continue
            values = entity[field]
            if not isinstance(values, list):
                errors.append(f"{label}: {field} must be a list")
                continue
            seen_here: set[str] = set()
            for alias in values:
                if not isinstance(alias, str) or not alias.strip():
                    errors.append(f"{label}: {field} entries must be non-empty strings")
                    continue
                if alias in seen_here:
                    warnings.append(f"{label}: duplicate alias {alias!r} within entity")
                seen_here.add(alias)

        for alias in dict.fromkeys(_entity_aliases(entity)):
            owner = alias_owner.get(alias)
            if owner is not None and owner != entity_id:
                errors.append(
                    f"{label}: alias {alias!r} is also used by entity {owner!r}"
                )
            elif isinstance(entity_id, str):
                alias_owner.setdefault(alias, entity_id)

        has_event_slug = "event_slug" in entity and entity.get("event_slug") is not None
        if entity_type == "event":
            if not has_event_slug:
                errors.append(f"{label}: event entity requires event_slug")
        elif has_event_slug:
            errors.append(f"{label}: non-event entity must not have event_slug")
        if has_event_slug and not isinstance(entity.get("event_slug"), str):
            errors.append(f"{label}: event_slug must be a string")

    return by_id


def _date_definitely_precedes(end: dict[str, Any], start: dict[str, Any]) -> bool:
    """Return true only when ordering is certain at the recorded granularity."""
    end_year = end.get("year")
    start_year = start.get("year")
    if not isinstance(end_year, int) or not isinstance(start_year, int):
        return False
    if end_year != start_year:
        return end_year < start_year
    end_month = end.get("month")
    start_month = start.get("month")
    if isinstance(end_month, int) and isinstance(start_month, int):
        if end_month != start_month:
            return end_month < start_month
        end_day = end.get("day")
        start_day = start.get("day")
        if isinstance(end_day, int) and isinstance(start_day, int):
            return end_day < start_day
    return False


def _validate_valid_time(value: Any, label: str, errors: list[str]) -> None:
    if not isinstance(value, dict):
        errors.append(f"{label}: valid_time must be a mapping or null")
        return
    missing = {"precision", "certainty"} - set(value)
    extra = set(value) - VALID_TIME_FIELDS
    if missing:
        errors.append(f"{label}: valid_time missing fields {sorted(missing)}")
    if extra:
        errors.append(f"{label}: valid_time unknown fields {sorted(extra)}")

    precision = value.get("precision")
    certainty = value.get("certainty")
    if precision not in V3_PRECISIONS:
        errors.append(f"{label}: valid_time precision {precision!r} unsupported")
    if certainty not in V3_CERTAINTIES:
        errors.append(f"{label}: valid_time certainty {certainty!r} unsupported")
    calendar = value.get("calendar", "gregorian")
    if calendar not in V3_CALENDARS:
        errors.append(f"{label}: valid_time calendar {calendar!r} unsupported")
    if "display" in value and (
        not isinstance(value["display"], str) or not value["display"].strip()
    ):
        errors.append(f"{label}: valid_time display must be a non-empty string")

    start = _validate_date_point(
        value.get("start"),
        f"{label}.valid_time.start",
        errors,
        allow_null=precision == "unknown",
        calendar=calendar if isinstance(calendar, str) else "gregorian",
    )
    end_point = None
    if value.get("end") is not None:
        end_point = _validate_date_point(
            value.get("end"),
            f"{label}.valid_time.end",
            errors,
            allow_null=True,
            calendar=calendar if isinstance(calendar, str) else "gregorian",
        )

    if precision == "unknown":
        if start is not None:
            errors.append(f"{label}: precision 'unknown' requires valid_time.start: null")
    elif start is None:
        errors.append(
            f"{label}: valid_time.start is required for precision {precision!r}"
        )

    def granularity_errors(point: dict[str, Any] | None, point_name: str) -> tuple[bool, bool]:
        has_month = isinstance(point, dict) and point.get("month") is not None
        has_day = isinstance(point, dict) and point.get("day") is not None
        if precision in {"year", "decade", "century", "unknown"} and (has_month or has_day):
            errors.append(
                f"{label}: valid_time {point_name} precision {precision!r} cannot carry month/day"
            )
        if precision == "month" and has_day:
            errors.append(f"{label}: valid_time {point_name} precision 'month' cannot carry day")
        return has_month, has_day

    _, start_has_day = granularity_errors(start, "start")
    granularity_errors(end_point, "end")
    if precision == "day" and not start_has_day:
        errors.append(f"{label}: valid_time precision 'day' requires start day")

    if precision == "range" and end_point is None:
        errors.append(f"{label}: valid_time precision 'range' requires end")
    if end_point is not None and precision in {"decade", "century", "unknown"}:
        errors.append(
            f"{label}: valid_time end is not allowed with precision {precision!r}"
        )
    if isinstance(start, dict) and isinstance(end_point, dict):
        if _date_definitely_precedes(end_point, start):
            errors.append(f"{label}: valid_time.end definitely precedes valid_time.start")


def _evidence_status(entry: dict[str, Any]) -> Any:
    if entry.get("assessment_status") is not None:
        return entry.get("assessment_status")
    return entry.get("status")


def _validate_evidence(
    relationship: dict[str, Any],
    label: str,
    events_by_slug: dict[str, dict[str, Any]],
    sources_by_id: dict[str, dict[str, Any]],
    errors: list[str],
) -> list[str]:
    evidence = relationship.get("evidence")
    statuses: list[str] = []
    if not isinstance(evidence, list) or not evidence:
        errors.append(f"{label}: evidence must be a non-empty list")
        return statuses

    for index, entry in enumerate(evidence, start=1):
        entry_label = f"{label}.evidence[{index}]"
        if not isinstance(entry, dict):
            errors.append(f"{entry_label}: evidence entry must be a mapping")
            continue
        extra = set(entry) - EVIDENCE_FIELDS
        if extra:
            errors.append(f"{entry_label}: unknown fields {sorted(extra)}")
        for field in ("event_slug", "source_id"):
            if not isinstance(entry.get(field), str) or not entry[field].strip():
                errors.append(f"{entry_label}: {field} must be a non-empty string")

        status = _evidence_status(entry)
        if entry.get("assessment_status") is not None and entry.get("status") is not None:
            if entry.get("assessment_status") != entry.get("status"):
                errors.append(
                    f"{entry_label}: assessment_status and status disagree"
                )
        if status not in EVIDENCE_STATUSES:
            errors.append(f"{entry_label}: unsupported evidence status {status!r}")
        else:
            statuses.append(status)

        for field in ("claim_id", "evidence_mode", "locator", "note"):
            if field in entry and not isinstance(entry[field], str):
                errors.append(f"{entry_label}: {field} must be a string")

        evidence_mode = entry.get("evidence_mode")
        if evidence_mode not in EVIDENCE_MODES:
            errors.append(
                f"{entry_label}: evidence_mode must be one of {sorted(EVIDENCE_MODES)}"
            )
        claim_id = entry.get("claim_id")
        if evidence_mode == "claim_linked" and not isinstance(claim_id, str):
            errors.append(f"{entry_label}: claim_linked evidence requires claim_id")
        if evidence_mode == "direct_source":
            if isinstance(claim_id, str) and claim_id:
                errors.append(f"{entry_label}: direct_source evidence must not have claim_id")
            if not isinstance(entry.get("locator"), str) or not entry.get("locator", "").strip():
                errors.append(f"{entry_label}: direct_source evidence requires a meaningful locator")
            if not isinstance(entry.get("note"), str) or not entry.get("note", "").strip():
                errors.append(f"{entry_label}: direct_source evidence requires an explanatory note")
        if isinstance(claim_id, str) and claim_id and evidence_mode == "direct_source":
            errors.append(f"{entry_label}: claim_id requires evidence_mode 'claim_linked'")

        for field in ("reviewer", "reviewer_type", "assessed_at"):
            if field not in entry:
                errors.append(f"{entry_label}: missing required provenance field {field!r}")
        reviewer = entry.get("reviewer")
        reviewer_type = entry.get("reviewer_type")
        if not isinstance(reviewer, str) or not reviewer.strip():
            errors.append(f"{entry_label}: reviewer must be a non-empty string")
        elif reviewer != reviewer.strip():
            errors.append(f"{entry_label}: reviewer must not have surrounding whitespace")
        elif reviewer_type == "human" and re.search(r"devin|automated|bot", reviewer, re.I):
            errors.append(f"{entry_label}: automated-looking reviewer cannot be marked human")
        if reviewer_type not in V3_REVIEWER_TYPES:
            errors.append(f"{entry_label}: unsupported reviewer_type {reviewer_type!r}")
        _validate_iso_datetime_date(
            entry.get("assessed_at"), f"{entry_label}: assessed_at", errors
        )

        event_slug = entry.get("event_slug")
        event = events_by_slug.get(event_slug) if isinstance(event_slug, str) else None
        if isinstance(event_slug, str) and event is None:
            errors.append(f"{entry_label}: references unknown event_slug {event_slug!r}")

        source_id = entry.get("source_id")
        source = sources_by_id.get(source_id) if isinstance(source_id, str) else None
        if isinstance(source_id, str) and source is None:
            errors.append(f"{entry_label}: references unknown source_id {source_id!r}")
        elif status == "supports" and source is not None:
            if source.get("verification", "pending") != "content_accessed":
                errors.append(
                    f"{entry_label}: supports evidence requires source verification 'content_accessed'"
                )

        if isinstance(claim_id, str) and event is not None:
            claims = event.get("claims") or []
            claim = next(
                (
                    item
                    for item in claims
                    if isinstance(item, dict) and item.get("id") == claim_id
                ),
                None,
            )
            if claim is None:
                errors.append(
                    f"{entry_label}: claim_id {claim_id!r} does not resolve to a structured claim in event {event_slug!r}"
                )
            elif isinstance(source_id, str):
                assessment = next(
                    (
                        item
                        for item in claim.get("assessments") or []
                        if isinstance(item, dict) and item.get("source") == source_id
                    ),
                    None,
                )
                if assessment is None:
                    errors.append(
                        f"{entry_label}: source_id {source_id!r} has no assessment for claim {claim_id!r} in event {event_slug!r}"
                    )
                else:
                    canonical_status = assessment.get("status")
                    if status in EVIDENCE_STATUSES and canonical_status in EVIDENCE_STATUSES:
                        if status != canonical_status:
                            errors.append(
                                f"{entry_label}: assessment_status {status!r} does not match canonical claim assessment {canonical_status!r}"
                            )
                    for provenance_field in ("reviewer", "reviewer_type", "assessed_at"):
                        if (
                            entry.get(provenance_field) is not None
                            and assessment.get(provenance_field) is not None
                            and entry.get(provenance_field) != assessment.get(provenance_field)
                        ):
                            errors.append(
                                f"{entry_label}: {provenance_field} does not match canonical claim assessment provenance"
                            )
                    canonical_locator = assessment.get("locator")
                    if (
                        isinstance(canonical_locator, str)
                        and canonical_locator
                        and entry.get("locator") != canonical_locator
                    ):
                        errors.append(
                            f"{entry_label}: locator does not match canonical claim assessment locator"
                        )

    return statuses


def _validate_relationship_status(
    relationship: dict[str, Any],
    label: str,
    evidence_statuses: list[str],
    errors: list[str],
) -> None:
    status = relationship.get("status")
    notes = relationship.get("notes") if isinstance(relationship.get("notes"), str) else ""
    valid_time = relationship.get("valid_time")

    if status == "supported":
        if "supports" not in evidence_statuses:
            errors.append(f"{label}: status 'supported' requires at least one supports evidence")
        if any(item != "supports" for item in evidence_statuses):
            errors.append(
                f"{label}: status 'supported' requires every linked evidence assessment to be supports"
            )
    elif status == "partial":
        if "partial" not in evidence_statuses and "supports" not in evidence_statuses:
            errors.append(
                f"{label}: status 'partial' requires partial or supports evidence"
            )
        if "contradicts" in evidence_statuses:
            errors.append(
                f"{label}: status 'partial' cannot hide contradictory evidence; use 'disputed'"
            )
    elif status == "disputed":
        if "contradicts" not in evidence_statuses:
            errors.append(
                f"{label}: status 'disputed' requires contradicting evidence"
            )
    elif status == "traditional":
        traditional_time = (
            isinstance(valid_time, dict) and valid_time.get("certainty") == "traditional"
        )
        if not traditional_time and not _TRADITIONAL_NOTE_RE.search(notes):
            errors.append(
                f"{label}: status 'traditional' requires traditional certainty or an explanatory traditional/truyền thống note"
            )
    elif status == "unresolved":
        if evidence_statuses and all(item == "supports" for item in evidence_statuses):
            errors.append(
                f"{label}: status 'unresolved' cannot have only positive supports evidence"
            )


def _validate_human_reviews(
    relationship: dict[str, Any],
    label: str,
    evidence_count: int,
    errors: list[str],
    warnings: list[str],
) -> None:
    reviews = relationship.get("human_reviews")
    if reviews is None:
        return
    if not isinstance(reviews, list):
        errors.append(f"{label}: human_reviews must be a list")
        return

    for index, review in enumerate(reviews, start=1):
        review_label = f"{label}.human_reviews[{index}]"
        if not isinstance(review, dict):
            errors.append(f"{review_label}: human review must be a mapping")
            continue
        extra = set(review) - HUMAN_REVIEW_FIELDS
        if extra:
            errors.append(f"{review_label}: unknown fields {sorted(extra)}")

        status = review.get("status")
        if status not in HUMAN_REVIEW_STATUSES:
            errors.append(f"{review_label}: unsupported human review status {status!r}")

        reviewer = review.get("reviewer")
        reviewed_at = review.get("reviewed_at")
        if status == "not_reviewed":
            if reviewer is not None or reviewed_at is not None:
                errors.append(
                    f"{review_label}: not_reviewed placeholder must not carry reviewer or reviewed_at"
                )
        else:
            if not isinstance(reviewer, str) or not reviewer.strip():
                errors.append(f"{review_label}: reviewer must be a non-empty string")
            elif re.search(r"devin|automated|bot", reviewer, re.I):
                errors.append(f"{review_label}: automated-looking reviewer cannot be used for human review")
            if reviewed_at is None:
                errors.append(f"{review_label}: reviewed_at is required")
        if reviewed_at is not None:
            _validate_iso_datetime_date(
                reviewed_at, f"{review_label}: reviewed_at", errors
            )

        evidence_index = review.get("evidence_index")
        if evidence_index is not None:
            if not isinstance(evidence_index, int) or evidence_index < 1 or evidence_index > evidence_count:
                errors.append(
                    f"{review_label}: evidence_index must resolve to an evidence entry (1..{evidence_count})"
                )

        note = review.get("note")
        questions = review.get("questions")
        if note is not None and not isinstance(note, str):
            errors.append(f"{review_label}: note must be a string")
        if questions is not None and (
            not isinstance(questions, list)
            or any(not isinstance(question, str) or not question.strip() for question in questions)
        ):
            errors.append(f"{review_label}: questions must be a list of non-empty strings")

        correction = review.get("proposed_correction")
        if status == "proposes_correction":
            if not isinstance(correction, dict) or not correction:
                errors.append(
                    f"{review_label}: proposes_correction requires a non-empty proposed_correction mapping"
                )
            elif (
                "assessment_status" in correction
                and correction["assessment_status"] not in EVIDENCE_STATUSES
            ):
                errors.append(
                    f"{review_label}: proposed_correction.assessment_status unsupported"
                )
            if not note:
                errors.append(f"{review_label}: proposes_correction requires a note")
        elif correction is not None:
            errors.append(
                f"{review_label}: proposed_correction is only valid with status 'proposes_correction'"
            )

        if status in {"disagrees", "requests_research"} and not note and not questions:
            errors.append(
                f"{review_label}: {status} requires a note or questions"
            )
        if status in {"disagrees", "proposes_correction"} and relationship.get("status") == "supported":
            warnings.append(
                f"{review_label}: human review conflicts with supported relationship status; original assessment is preserved"
            )


def validate_graph(graph: dict[str, Any], event_bundle: dict[str, Any]) -> ValidationResult:
    """Validate graph structure, endpoint compatibility, temporality, and evidence.

    ``event_bundle`` is the canonical schema-v3 bundle. This function only reads
    it; it never mutates canonical events or the source registry.
    """
    errors: list[str] = []
    warnings: list[str] = []

    if graph.get("schema_version") != GRAPH_SCHEMA_VERSION:
        errors.append(
            f"unsupported graph schema_version {graph.get('schema_version')!r} "
            f"(expected {GRAPH_SCHEMA_VERSION!r})"
        )
    if "graph_id" in graph and (
        not isinstance(graph["graph_id"], str) or not graph["graph_id"].strip()
    ):
        errors.append("graph_id must be a non-empty string")

    entities_value = graph.get("entities")
    relationships_value = graph.get("relationships")
    if not isinstance(entities_value, list):
        errors.append("entities must be a list")
        entities_value = []
    if not isinstance(relationships_value, list):
        errors.append("relationships must be a list")
        relationships_value = []

    entities_by_id = _validate_entity_lists(entities_value, errors, warnings)
    events = event_bundle.get("events") or []
    sources = event_bundle.get("sources") or []
    events_by_slug = {
        event.get("slug"): event
        for event in events
        if isinstance(event, dict) and isinstance(event.get("slug"), str)
    }
    sources_by_id = {
        source.get("id"): source
        for source in sources
        if isinstance(source, dict) and isinstance(source.get("id"), str)
    }

    for entity_id, entity in entities_by_id.items():
        if entity.get("type") == "event":
            event_slug = entity.get("event_slug")
            if isinstance(event_slug, str) and event_slug not in events_by_slug:
                errors.append(
                    f"{entity_id}: event_slug {event_slug!r} does not resolve to a canonical event"
                )

    relationship_ids: set[str] = set()
    duplicate_keys: dict[tuple[str, str, str, str, str], str] = {}
    endpoint_use: dict[str, int] = {entity_id: 0 for entity_id in entities_by_id}

    for index, relationship in enumerate(relationships_value, start=1):
        label = _id_label(
            relationship.get("id") if isinstance(relationship, dict) else None,
            f"relationship #{index}",
        )
        if not isinstance(relationship, dict):
            errors.append(f"{label}: relationship must be a mapping")
            continue

        extra = set(relationship) - RELATIONSHIP_FIELDS
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")

        relationship_id = relationship.get("id")
        if not isinstance(relationship_id, str) or not SLUG_PATTERN.fullmatch(relationship_id):
            errors.append(f"{label}: id must be lowercase kebab-case")
        elif relationship_id in relationship_ids:
            errors.append(f"{label}: duplicate relationship id")
        elif relationship_id:
            relationship_ids.add(relationship_id)

        relationship_type = relationship.get("type")
        if relationship_type not in RELATIONSHIP_ENDPOINT_COMPATIBILITY:
            errors.append(f"{label}: unsupported relationship type {relationship_type!r}")

        status = relationship.get("status")
        if status not in RELATIONSHIP_STATUSES:
            errors.append(f"{label}: unsupported relationship status {status!r}")
        if "notes" in relationship and not isinstance(relationship["notes"], str):
            errors.append(f"{label}: notes must be a string")

        source_id = relationship.get("source")
        target_id = relationship.get("target")
        source_entity = entities_by_id.get(source_id) if isinstance(source_id, str) else None
        target_entity = entities_by_id.get(target_id) if isinstance(target_id, str) else None
        for endpoint, endpoint_id, resolved in (
            ("source", source_id, source_entity),
            ("target", target_id, target_entity),
        ):
            if not isinstance(endpoint_id, str) or not endpoint_id:
                errors.append(f"{label}: {endpoint} must be a non-empty entity id")
            elif resolved is None:
                errors.append(f"{label}: {endpoint} {endpoint_id!r} does not resolve")
            else:
                endpoint_use[endpoint_id] = endpoint_use.get(endpoint_id, 0) + 1

        if (
            isinstance(source_id, str)
            and isinstance(target_id, str)
            and source_id == target_id
        ):
            errors.append(f"{label}: self edges are not allowed")

        if (
            relationship_type in RELATIONSHIP_ENDPOINT_COMPATIBILITY
            and source_entity is not None
            and target_entity is not None
        ):
            allowed_sources, allowed_targets = RELATIONSHIP_ENDPOINT_COMPATIBILITY[relationship_type]
            source_type = source_entity.get("type")
            target_type = target_entity.get("type")
            if source_type not in allowed_sources or target_type not in allowed_targets:
                errors.append(
                    f"{label}: incompatible endpoint types for {relationship_type}: "
                    f"{source_type!r} -> {target_type!r}"
                )
            elif (
                relationship_type in SAME_ENDPOINT_TYPE_RELATIONSHIPS
                and source_type != target_type
            ):
                errors.append(
                    f"{label}: {relationship_type} requires source and target entity types to match"
                )

        valid_time = relationship.get("valid_time")
        if valid_time is not None:
            _validate_valid_time(valid_time, label, errors)
        elif relationship_type in TEMPORALLY_QUALIFIED_RELATIONSHIPS:
            errors.append(
                f"{label}: relationship type {relationship_type!r} requires valid_time"
            )

        evidence_statuses = _validate_evidence(
            relationship, label, events_by_slug, sources_by_id, errors
        )
        evidence_value = relationship.get("evidence")
        _validate_human_reviews(
            relationship,
            label,
            len(evidence_value) if isinstance(evidence_value, list) else 0,
            errors,
            warnings,
        )
        if status in RELATIONSHIP_STATUSES:
            _validate_relationship_status(
                relationship, label, evidence_statuses, errors
            )

        if isinstance(source_id, str) and isinstance(target_id, str) and isinstance(relationship_type, str):
            start_key = json.dumps(
                valid_time.get("start") if isinstance(valid_time, dict) else None,
                ensure_ascii=False,
                sort_keys=True,
            )
            end_key = json.dumps(
                valid_time.get("end") if isinstance(valid_time, dict) else None,
                ensure_ascii=False,
                sort_keys=True,
            )
            duplicate_key = (source_id, relationship_type, target_id, start_key, end_key)
            previous = duplicate_keys.get(duplicate_key)
            if previous is not None:
                notes = relationship.get("notes") if isinstance(relationship.get("notes"), str) else ""
                previous_relationship = next(
                    (
                        item
                        for item in relationships_value
                        if isinstance(item, dict) and item.get("id") == previous
                    ),
                    {},
                )
                previous_notes = (
                    previous_relationship.get("notes")
                    if isinstance(previous_relationship.get("notes"), str)
                    else ""
                )
                if not (
                    _DUPLICATE_JUSTIFICATION_RE.search(notes)
                    or _DUPLICATE_JUSTIFICATION_RE.search(previous_notes)
                ):
                    errors.append(
                        f"{label}: duplicate relationship of {previous!r} with same source/type/target/start/end"
                    )
            elif isinstance(relationship_id, str):
                duplicate_keys[duplicate_key] = relationship_id

    for entity_id, entity in entities_by_id.items():
        if entity.get("type") == "event" or entity.get("identity_status") == "rejected":
            continue
        if entity.get("type") in ENTITY_TYPES and endpoint_use.get(entity_id, 0) == 0:
            warnings.append(f"{entity_id}: entity has no relationships")

    return ValidationResult(errors, warnings)
