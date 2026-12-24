"""Deterministic frontend export for the validated knowledge graph."""

from __future__ import annotations

import copy
import json
from collections import Counter
from pathlib import Path
from typing import Any

from .graph_models import (
    EVIDENCE_MODES,
    EVIDENCE_STATUSES,
    HUMAN_REVIEW_STATUSES,
    RELATIONSHIP_STATUSES,
)


def _sorted_counter(values: list[Any]) -> dict[str, int]:
    counts = Counter(value for value in values if isinstance(value, str))
    return {key: counts[key] for key in sorted(counts)}


def _sorted_counter_with_defaults(values: list[Any], keys: set[str]) -> dict[str, int]:
    counts = Counter(value for value in values if isinstance(value, str))
    return {key: counts.get(key, 0) for key in sorted(keys)}


def _date_year(point: Any) -> int | None:
    if isinstance(point, dict) and isinstance(point.get("year"), int):
        return point["year"]
    return None


def _event_date_parts(event: dict[str, Any]) -> tuple[Any, Any, str | None]:
    date = event.get("date")
    if isinstance(date, dict):
        start = date.get("start")
        if isinstance(start, dict):
            year = start.get("year")
            month = start.get("month")
        else:
            year = None
            month = None
        display = date.get("display")
    else:
        year = event.get("year")
        month = event.get("month")
        display = event.get("date_label")
    if not isinstance(display, str) or not display:
        display = event.get("date_label") if isinstance(event.get("date_label"), str) else None
    return year, month, display


def _event_index_entry(event: dict[str, Any]) -> dict[str, Any]:
    year, month, display = _event_date_parts(event)
    entry: dict[str, Any] = {
        "slug": event.get("slug"),
        "title": event.get("title"),
        "year": year,
        "era": event.get("era"),
        "type": event.get("type"),
        "historical_status": event.get("historical_status"),
    }
    if month is not None:
        entry["month"] = month
    if display is not None:
        entry["date_label"] = display
    return entry


def _source_index_entry(source: dict[str, Any]) -> dict[str, Any]:
    return {
        "id": source.get("id"),
        "url": source.get("url"),
        "title": source.get("title"),
        "publisher": source.get("publisher"),
        "year": source.get("year"),
        "source_type": source.get("source_type"),
        "language": source.get("language"),
        "verification": source.get("verification", "pending"),
    }


def _evidence_entries(relationships: list[dict[str, Any]]) -> list[dict[str, Any]]:
    entries: list[dict[str, Any]] = []
    for relationship in relationships:
        evidence = relationship.get("evidence")
        if isinstance(evidence, list):
            entries.extend(entry for entry in evidence if isinstance(entry, dict))
    return entries


def build_graph_export(
    graph: dict[str, Any], event_bundle: dict[str, Any]
) -> dict[str, Any]:
    """Build a deterministic JSON-ready graph payload without mutating inputs."""
    entities = [
        copy.deepcopy(entity)
        for entity in graph.get("entities") or []
        if isinstance(entity, dict)
    ]
    relationships = [
        copy.deepcopy(relationship)
        for relationship in graph.get("relationships") or []
        if isinstance(relationship, dict)
    ]
    entities.sort(key=lambda entity: str(entity.get("id", "")))
    relationships.sort(key=lambda relationship: str(relationship.get("id", "")))

    evidence_entries = _evidence_entries(relationships)
    represented_event_slugs = {
        entity.get("event_slug")
        for entity in entities
        if entity.get("type") == "event" and isinstance(entity.get("event_slug"), str)
    }
    represented_slugs = set(represented_event_slugs)
    represented_slugs.update(
        entry.get("event_slug")
        for entry in evidence_entries
        if isinstance(entry.get("event_slug"), str)
    )

    canonical_events = {
        event.get("slug"): event
        for event in event_bundle.get("events") or []
        if isinstance(event, dict) and isinstance(event.get("slug"), str)
    }
    event_index = {
        slug: _event_index_entry(copy.deepcopy(canonical_events[slug]))
        for slug in sorted(represented_slugs)
        if slug in canonical_events
    }

    referenced_source_ids = {
        entry.get("source_id")
        for entry in evidence_entries
        if isinstance(entry.get("source_id"), str)
    }
    canonical_sources = {
        source.get("id"): source
        for source in event_bundle.get("sources") or []
        if isinstance(source, dict) and isinstance(source.get("id"), str)
    }
    source_index = {
        source_id: _source_index_entry(copy.deepcopy(canonical_sources[source_id]))
        for source_id in sorted(referenced_source_ids)
        if source_id in canonical_sources
    }

    endpoint_ids = {
        value
        for relationship in relationships
        for value in (relationship.get("source"), relationship.get("target"))
        if isinstance(value, str)
    }
    entities_without_relationships = sum(
        1 for entity in entities if entity.get("id") not in endpoint_ids
    )
    relationships_with_claim_level_evidence = sum(
        1
        for relationship in relationships
        if any(
            isinstance(entry.get("claim_id"), str) and entry.get("claim_id")
            for entry in relationship.get("evidence") or []
            if isinstance(entry, dict)
        )
    )
    relationships_with_direct_source_evidence = sum(
        1
        for relationship in relationships
        if any(
            entry.get("evidence_mode") == "direct_source" or not entry.get("claim_id")
            for entry in relationship.get("evidence") or []
            if isinstance(entry, dict)
        )
    )
    relationships_with_only_direct_source_evidence = sum(
        1
        for relationship in relationships
        if not any(
            isinstance(entry.get("claim_id"), str) and entry.get("claim_id")
            for entry in relationship.get("evidence") or []
            if isinstance(entry, dict)
        )
    )

    human_reviews = [
        review
        for relationship in relationships
        for review in relationship.get("human_reviews") or []
        if isinstance(review, dict)
    ]
    relationships_with_human_review = sum(
        1
        for relationship in relationships
        if any(
            review.get("status") != "not_reviewed"
            for review in relationship.get("human_reviews") or []
            if isinstance(review, dict)
        )
    )
    relationships_with_conflicting_human_review = sum(
        1
        for relationship in relationships
        if any(
            review.get("status") in {"disagrees", "proposes_correction"}
            for review in relationship.get("human_reviews") or []
            if isinstance(review, dict)
        )
    )

    relationships_without_supporting_evidence = sum(
        1
        for relationship in relationships
        if not any(
            entry.get("assessment_status", entry.get("status")) == "supports"
            for entry in relationship.get("evidence") or []
            if isinstance(entry, dict)
        )
    )

    valid_times = [
        relationship["valid_time"]
        for relationship in relationships
        if isinstance(relationship.get("valid_time"), dict)
    ]
    start_years = [
        year
        for year in (_date_year(valid_time.get("start")) for valid_time in valid_times)
        if year is not None
    ]
    end_years = []
    for valid_time in valid_times:
        end_year = _date_year(valid_time.get("end"))
        if end_year is not None:
            end_years.append(end_year)
    explicit_end_count = sum(
        1 for valid_time in valid_times if isinstance(valid_time.get("end"), dict)
    )
    temporal_coverage = {
        "relationships_with_valid_time": len(valid_times),
        "relationships_without_valid_time": len(relationships) - len(valid_times),
        "relationships_with_explicit_end": explicit_end_count,
        "relationships_without_explicit_end": len(valid_times) - explicit_end_count,
        "min_start_year": min(start_years) if start_years else None,
        "max_explicit_end_year": max(end_years) if end_years else None,
        "precision": _sorted_counter([valid_time.get("precision") for valid_time in valid_times]),
        "certainty": _sorted_counter([valid_time.get("certainty") for valid_time in valid_times]),
    }

    stats = {
        "entities_by_type": _sorted_counter([entity.get("type") for entity in entities]),
        "relationships_by_type": _sorted_counter(
            [relationship.get("type") for relationship in relationships]
        ),
        "relationships_by_status": _sorted_counter_with_defaults(
            [relationship.get("status") for relationship in relationships],
            RELATIONSHIP_STATUSES,
        ),
        "evidence_by_status": _sorted_counter_with_defaults(
            [
                entry.get("assessment_status", entry.get("status"))
                for entry in evidence_entries
            ],
            EVIDENCE_STATUSES,
        ),
        "evidence_by_mode": _sorted_counter_with_defaults(
            [entry.get("evidence_mode") for entry in evidence_entries],
            EVIDENCE_MODES,
        ),
        "evidence_by_reviewer_type": _sorted_counter(
            [entry.get("reviewer_type") for entry in evidence_entries]
        ),
        "evidence_by_source_verification": _sorted_counter(
            [
                (source_index.get(entry.get("source_id")) or {}).get("verification", "missing")
                for entry in evidence_entries
            ]
        ),
        "human_reviews_by_status": _sorted_counter_with_defaults(
            [review.get("status") for review in human_reviews],
            HUMAN_REVIEW_STATUSES,
        ),
        "represented_events": len(represented_event_slugs),
        "referenced_events": len(event_index),
        "events_referenced_only_as_evidence": len(event_index) - len(represented_event_slugs),
        "entities_without_relationships": entities_without_relationships,
        "relationships_with_claim_level_evidence": relationships_with_claim_level_evidence,
        "relationships_with_direct_source_evidence": relationships_with_direct_source_evidence,
        "relationships_with_only_direct_source_evidence": relationships_with_only_direct_source_evidence,
        "relationships_without_supporting_evidence": relationships_without_supporting_evidence,
        "relationships_with_human_review": relationships_with_human_review,
        "relationships_awaiting_human_review": len(relationships) - relationships_with_human_review,
        "relationships_with_conflicting_human_review": relationships_with_conflicting_human_review,
        "temporal_coverage": temporal_coverage,
    }

    return {
        "schema_version": graph.get("schema_version"),
        "graph_id": graph.get("graph_id"),
        "entities": entities,
        "relationships": relationships,
        "event_index": event_index,
        "source_index": source_index,
        "stats": stats,
    }


def export_graph(
    graph: dict[str, Any], event_bundle: dict[str, Any], output: Path
) -> dict[str, Any]:
    """Write deterministic UTF-8 JSON and return the exported payload."""
    payload = build_graph_export(graph, event_bundle)
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2, sort_keys=True) + "\n",
        encoding="utf-8",
    )
    return payload
