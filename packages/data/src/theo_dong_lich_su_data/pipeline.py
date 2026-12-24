from __future__ import annotations

import csv
import json
import re
from datetime import date as iso_date
from dataclasses import dataclass
from pathlib import Path
from typing import Any
from urllib.parse import urlparse

import yaml

VALID_TAGS = {
    "war",
    "science",
    "politics",
    "sports",
    "music",
    "film",
    "technology",
    "space",
    "culture",
    "medicine",
}
ERA_FIELDS = {"slug", "title", "start_year", "end_year", "summary"}
EVENT_FIELDS = {
    "slug",
    "title",
    "year",
    "date_label",
    "era",
    "summary",
    "tags",
    "sources",
    "wiki",
    "difficulty",
}
OPTIONAL_EVENT_FIELDS = {"month"}

SCHEMA_VERSION_V2 = 2
SCHEMA_VERSION_V3 = 3
SUPPORTED_SCHEMA_VERSIONS = {SCHEMA_VERSION_V2, SCHEMA_VERSION_V3}

V3_SOURCE_FIELDS = {"id", "url", "title", "author", "publisher", "year", "source_type", "language", "verification"}
V3_REQUIRED_SOURCE_FIELDS = {"id", "url"}
V3_EVENT_REQUIRED = {
    "slug",
    "title",
    "era",
    "type",
    "historical_status",
    "date",
    "summary",
    "tags",
    "wiki",
    "difficulty",
}
V3_EVENT_OPTIONAL = {"status_note", "context", "location", "citations", "claims"}
V3_DATE_FIELDS = {"start", "end", "precision", "certainty", "calendar", "display"}
V3_LOCATION_FIELDS = {"previous", "now"}
V3_DATE_POINT_FIELDS = {"year", "month", "day"}
V3_PRECISIONS = {"day", "month", "year", "decade", "century", "range", "unknown"}
V3_CERTAINTIES = {"established", "approximate", "disputed", "traditional", "uncertain"}
V3_CALENDARS = {"gregorian", "lunar", "traditional"}
V3_EVENT_TYPES = {
    "battle",
    "military_campaign",
    "political_change",
    "dynastic_transition",
    "revolt",
    "diplomatic_event",
    "treaty",
    "law",
    "cultural_event",
    "scientific_event",
    "economic_event",
    "social_movement",
    "administrative_change",
    "disaster",
    "sports_event",
    "other",
}
V3_HISTORICAL_STATUSES = {"established", "disputed", "traditional", "uncertain"}
V3_SOURCE_TYPES = {"primary", "secondary", "reference", "archival", "academic", "other"}
# Source-level verification lifecycle (Phase 4). Describes how far the
# *source itself* has been checked — never whether it supports a claim;
# claim support is recorded per-citation via ``claim_status``.
#   pending            — registered, nothing checked
#   discovered         — located/identified, metadata not yet confirmed
#   metadata_verified  — title/author/publisher/date established
#   content_accessed   — relevant content actually opened and located
#   unverifiable       — assessed and found unverifiable or inaccessible
V3_VERIFICATION_STATES = {
    "pending",
    "discovered",
    "metadata_verified",
    "content_accessed",
    "unverifiable",
}
_BIO_INTRO_RE = re.compile(
    r"^[A-Z\u00c0-\u1ef8][^,]{2,60}\s*\((chữ|tên|tên húy|tên thật|tự|hiệu)"
)
_GEO_INTRO_RE = re.compile(r"^Nước Việt Nam, với đường bờ biển dài")

V3_CITATION_SUPPORTS = {
    "date",
    "title",
    "summary",
    "context",
    "location",
    "type",
    "historical_status",
}
V3_CLAIM_STATUSES = {
    "referenced",      # cited but content not checked
    "accessed",        # source opened and relevant
    "supports",        # supports the stated claim(s)
    "partial",         # partially supports the claim(s)
    "contradicts",     # conflicts with the claim(s)
    "cannot_assess",   # assessed but support cannot be determined
}
V3_CITATION_FIELDS = {
    "source",
    "supports",
    "locator",
    "note",
    "claim_status",
    "reviewer",
    "verified_at",
}

# Structured claim-level evidence (Phase 6). A claim is an independently
# assessable factual statement about the event; a citation remains a link from
# the event to a source. Multiple assessments may support or contradict the
# same claim without hiding the disagreement.
V3_CLAIM_CATEGORIES = {
    "event_identity",
    "date",
    "location",
    "participants",
    "actions",
    "outcome",
    "historical_interpretation",
    "terminology",
}
V3_CLAIM_FIELDS = {"id", "category", "text", "assessments"}
V3_CLAIM_ASSESSMENT_FIELDS = {
    "source",
    "locator",
    "status",
    "reviewer",
    "reviewer_type",
    "assessed_at",
    "note",
}
V3_CLAIM_ASSESSMENT_STATUSES = {"supports", "partial", "contradicts", "cannot_assess"}
V3_REVIEWER_TYPES = {"automated", "human"}
V3_CONTEXT_FIELDS = {"background", "outcome", "significance"}
SLUG_PATTERN = re.compile(r"^[a-z0-9]+(?:-[a-z0-9]+)*$")
PROJECT_ROOT = Path(__file__).resolve().parents[2]
DEFAULT_EVENTS_PATH = PROJECT_ROOT / "events" / "vietnam.yaml"


@dataclass(frozen=True)
class ValidationResult:
    errors: list[str]
    warnings: list[str] | None = None

    @property
    def valid(self) -> bool:
        return not self.errors

    @property
    def all_messages(self) -> list[str]:
        return [*self.errors, *(self.warnings or [])]


def load_bundle(path: Path = DEFAULT_EVENTS_PATH) -> dict[str, Any]:
    with path.open(encoding="utf-8") as file:
        document = yaml.safe_load(file)
    if not isinstance(document, dict):
        raise ValueError(f"{path} must contain a YAML mapping")
    if not isinstance(document.get("eras"), list):
        raise ValueError(f"{path} must contain a top-level 'eras' list")
    if not isinstance(document.get("events"), list):
        raise ValueError(f"{path} must contain a top-level 'events' list")
    return document


def load_events(path: Path = DEFAULT_EVENTS_PATH) -> list[dict[str, Any]]:
    return load_bundle(path)["events"]


def is_url(value: str) -> bool:
    parsed = urlparse(value)
    return parsed.scheme in {"http", "https"} and bool(parsed.netloc)


def validate_bundle(bundle: dict[str, Any]) -> ValidationResult:
    errors: list[str] = []
    eras = bundle["eras"]
    events = bundle["events"]

    if len(eras) < 1:
        errors.append("at least one era is required")
    if len(events) < 2:
        errors.append("at least two events are required")

    version = bundle.get("schema_version")
    if version not in SUPPORTED_SCHEMA_VERSIONS:
        errors.append(
            f"unsupported schema_version {version!r} "
            f"(supported: {sorted(SUPPORTED_SCHEMA_VERSIONS)})"
        )
        return ValidationResult(errors)

    era_errors, era_slugs = _validate_eras(eras)
    errors.extend(era_errors)

    if version == SCHEMA_VERSION_V2:
        errors.extend(_validate_v2_events(events, era_slugs))
    else:
        source_errors, source_ids = _validate_v3_sources(bundle.get("sources"))
        errors.extend(source_errors)
        registry_by_id = {
            s.get("id"): s for s in bundle.get("sources") or [] if isinstance(s, dict)
        }
        errors.extend(_validate_v3_events(events, era_slugs, source_ids, registry_by_id))

    warnings = _content_warnings(eras, events, bundle.get("sources"))
    return ValidationResult(errors, warnings)


def _validate_eras(eras: list[Any]) -> tuple[list[str], set[str]]:
    errors: list[str] = []
    era_slugs: set[str] = set()

    for era in eras:
        label = era.get("slug", "era") if isinstance(era, dict) else "era"
        if not isinstance(era, dict):
            errors.append(f"{label}: era must be a mapping")
            continue
        missing = ERA_FIELDS - set(era)
        extra = set(era) - ERA_FIELDS
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")

        slug = era.get("slug")
        if not isinstance(slug, str) or not SLUG_PATTERN.fullmatch(slug):
            errors.append(f"{label}: slug must be lowercase kebab-case")
        elif slug in era_slugs:
            errors.append(f"{label}: duplicate era slug")
        else:
            era_slugs.add(slug)

        for field in ("title", "summary"):
            if not isinstance(era.get(field), str) or not era[field].strip():
                errors.append(f"{label}: {field} must be a non-empty string")
        for field in ("start_year", "end_year"):
            if not isinstance(era.get(field), int) or isinstance(era.get(field), bool):
                errors.append(f"{label}: {field} must be an integer")
        if isinstance(era.get("start_year"), int) and isinstance(era.get("end_year"), int):
            if era["start_year"] >= era["end_year"]:
                errors.append(f"{label}: start_year must be before end_year")

    return errors, era_slugs


def _validate_v2_events(events: list[Any], era_slugs: set[str]) -> list[str]:
    errors: list[str] = []
    seen_slugs: set[str] = set()
    for index, event in enumerate(events, start=1):
        label = event.get("slug", f"event #{index}") if isinstance(event, dict) else f"event #{index}"
        if not isinstance(event, dict):
            errors.append(f"{label}: event must be a mapping")
            continue

        missing = EVENT_FIELDS - set(event)
        extra = set(event) - EVENT_FIELDS - OPTIONAL_EVENT_FIELDS
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")

        slug = event.get("slug")
        if not isinstance(slug, str) or not SLUG_PATTERN.fullmatch(slug):
            errors.append(f"{label}: slug must be lowercase kebab-case")
        elif slug in seen_slugs:
            errors.append(f"{label}: duplicate event slug")
        else:
            seen_slugs.add(slug)

        for field in ("title", "date_label", "summary"):
            if not isinstance(event.get(field), str) or not event[field].strip():
                errors.append(f"{label}: {field} must be a non-empty string")

        if not isinstance(event.get("year"), int) or isinstance(event.get("year"), bool):
            errors.append(f"{label}: year must be an integer")
        elif event["year"] == 0:
            errors.append(f"{label}: year 0 is not a valid historical year")
        month = event.get("month")
        if month is not None and (
            not isinstance(month, int) or isinstance(month, bool) or not 1 <= month <= 12
        ):
            errors.append(f"{label}: month must be an integer from 1 to 12")
        if event.get("era") not in era_slugs:
            errors.append(f"{label}: era {event.get('era')!r} does not resolve")
        if not isinstance(event.get("difficulty"), int) or not 1 <= event.get("difficulty", 0) <= 5:
            errors.append(f"{label}: difficulty must be an integer from 1 to 5")
        wiki = event.get("wiki")
        if not isinstance(wiki, str) or not is_url(wiki):
            errors.append(f"{label}: wiki must be a valid http(s) URL")

        tags = event.get("tags")
        if not isinstance(tags, list) or not tags:
            errors.append(f"{label}: tags must be a non-empty list")
        else:
            invalid = [tag for tag in tags if tag not in VALID_TAGS]
            if invalid:
                errors.append(f"{label}: unsupported tags {invalid!r}")

        sources = event.get("sources")
        if not isinstance(sources, list) or not sources:
            errors.append(f"{label}: sources must be a non-empty list")
        else:
            invalid_sources = [source for source in sources if not isinstance(source, str) or not is_url(source)]
            if invalid_sources:
                errors.append(f"{label}: sources must be valid http(s) URLs")

        wiki = event.get("wiki")
        if not isinstance(wiki, str) or not is_url(wiki):
            errors.append(f"{label}: wiki must be a valid http(s) URL")

    by_year: dict[int, list[dict[str, Any]]] = {}
    for event in events:
        if isinstance(event, dict) and isinstance(event.get("year"), int):
            by_year.setdefault(event["year"], []).append(event)
    for year, group in by_year.items():
        if len(group) < 2:
            continue
        months = [event.get("month") for event in group]
        if any(month is None for month in months):
            errors.append(f"year {year}: events sharing a year must all declare a month")
        elif len(set(months)) != len(months):
            errors.append(f"year {year}: events sharing a year must have distinct months")

    return errors


def _gregorian_leap_year(year: int) -> bool:
    """Proleptic Gregorian leap-year check for exact modern dates.

    The project has no year zero. For BCE labels the cycle is checked by
    absolute year number; validation never applies this rule to lunar or
    traditional-calendar dates.
    """
    value = abs(year)
    return value % 4 == 0 and (value % 100 != 0 or value % 400 == 0)


def _gregorian_month_days(year: int, month: int) -> int:
    if month == 2:
        return 29 if _gregorian_leap_year(year) else 28
    if month in {4, 6, 9, 11}:
        return 30
    return 31


def _validate_date_point(
    point: Any,
    label: str,
    errors: list[str],
    *,
    allow_null: bool = False,
    calendar: str = "gregorian",
) -> dict[str, Any] | None:
    """Validate a {year, month?, day?} date point. Returns normalized dict or None."""
    if point is None:
        if allow_null:
            return None
        errors.append(f"{label}: date point is required")
        return None
    if not isinstance(point, dict):
        errors.append(f"{label}: date point must be a mapping")
        return None
    extra = set(point) - V3_DATE_POINT_FIELDS
    if extra:
        errors.append(f"{label}: unknown date fields {sorted(extra)}")
    year = point.get("year")
    if not isinstance(year, int) or isinstance(year, bool):
        errors.append(f"{label}: date year must be an integer")
    elif year == 0:
        errors.append(f"{label}: year 0 is not a valid historical year")
    month = point.get("month")
    if month is not None and (
        not isinstance(month, int) or isinstance(month, bool) or not 1 <= month <= 12
    ):
        errors.append(f"{label}: month must be an integer from 1 to 12")
    day = point.get("day")
    if day is not None and (
        not isinstance(day, int) or isinstance(day, bool) or not 1 <= day <= 31
    ):
        errors.append(f"{label}: day must be an integer from 1 to 31")
    if month is not None and day is None:
        pass
    elif day is not None and month is None:
        errors.append(f"{label}: day requires a month")
    if (
        calendar == "gregorian"
        and isinstance(year, int)
        and not isinstance(year, bool)
        and isinstance(month, int)
        and not isinstance(month, bool)
        and 1 <= month <= 12
        and isinstance(day, int)
        and not isinstance(day, bool)
        and day > _gregorian_month_days(year, month)
    ):
        errors.append(
            f"{label}: day {day} is not valid for Gregorian month {month} of year {year}"
        )
    return point


def _date_sort_tuple(point: dict[str, Any]) -> tuple[int, int, int]:
    return (
        point.get("year") or 0,
        point.get("month") or 0,
        point.get("day") or 0,
    )


def _validate_v3_date(event: dict[str, Any], label: str, errors: list[str]) -> None:
    date = event.get("date")
    if not isinstance(date, dict):
        errors.append(f"{label}: date must be a mapping")
        return
    missing = {"precision", "certainty", "display"} - set(date)
    extra = set(date) - V3_DATE_FIELDS
    if missing:
        errors.append(f"{label}: date missing fields {sorted(missing)}")
    if extra:
        errors.append(f"{label}: date unknown fields {sorted(extra)}")

    precision = date.get("precision")
    certainty = date.get("certainty")
    if precision not in V3_PRECISIONS:
        errors.append(f"{label}: date precision {precision!r} unsupported")
    if certainty not in V3_CERTAINTIES:
        errors.append(f"{label}: date certainty {certainty!r} unsupported")
    calendar = date.get("calendar", "gregorian")
    if calendar not in V3_CALENDARS:
        errors.append(f"{label}: date calendar {calendar!r} unsupported")
    if not isinstance(date.get("display"), str) or not date["display"].strip():
        errors.append(f"{label}: date display must be a non-empty string")

    start = _validate_date_point(
        date.get("start"),
        f"{label}.date.start",
        errors,
        allow_null=precision == "unknown",
        calendar=calendar,
    )
    end = date.get("end")
    end_point = (
        _validate_date_point(
            end, f"{label}.date.end", errors, allow_null=True, calendar=calendar
        )
        if end is not None
        else None
    )

    if precision == "unknown":
        if start is not None:
            errors.append(f"{label}: precision 'unknown' requires start: null")
    elif start is None:
        errors.append(f"{label}: date.start is required for precision {precision!r}")

    has_month = isinstance(start, dict) and start.get("month") is not None
    has_day = isinstance(start, dict) and start.get("day") is not None
    if precision in {"year", "decade", "century", "unknown"} and (has_month or has_day):
        errors.append(f"{label}: precision {precision!r} cannot carry month/day")
    if precision == "month" and has_day:
        errors.append(f"{label}: precision 'month' cannot carry day")
    if precision == "day" and not has_day:
        errors.append(f"{label}: precision 'day' requires day")
    if precision == "range":
        if end is None:
            errors.append(f"{label}: precision 'range' requires date.end")
        elif isinstance(start, dict) and isinstance(end_point, dict):
            if _date_sort_tuple(end_point) < _date_sort_tuple(start):
                errors.append(f"{label}: date.end precedes date.start")
    elif end is not None:
        errors.append(f"{label}: date.end requires precision 'range'")


def _validate_v3_sources(sources: Any) -> tuple[list[str], set[str]]:
    errors: list[str] = []
    source_ids: set[str] = set()
    if sources is None:
        return errors, source_ids
    if not isinstance(sources, list):
        errors.append("sources must be a list")
        return errors, source_ids
    for index, source in enumerate(sources, start=1):
        label = source.get("id", f"source #{index}") if isinstance(source, dict) else f"source #{index}"
        if not isinstance(source, dict):
            errors.append(f"{label}: source must be a mapping")
            continue
        missing = V3_REQUIRED_SOURCE_FIELDS - set(source)
        extra = set(source) - V3_SOURCE_FIELDS
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")
        source_id = source.get("id")
        if not isinstance(source_id, str) or not SLUG_PATTERN.fullmatch(source_id):
            errors.append(f"{label}: source id must be lowercase kebab-case")
        elif source_id in source_ids:
            errors.append(f"{label}: duplicate source id")
        else:
            source_ids.add(source_id)
        url = source.get("url")
        if not isinstance(url, str) or not is_url(url):
            errors.append(f"{label}: url must be a valid http(s) URL")
        for field in ("title", "author", "publisher"):
            if field in source and not isinstance(source[field], str):
                errors.append(f"{label}: {field} must be a string")
        if "year" in source and (
            not isinstance(source["year"], int) or isinstance(source["year"], bool)
        ):
            errors.append(f"{label}: year must be an integer")
        if "source_type" in source and source["source_type"] not in V3_SOURCE_TYPES:
            errors.append(f"{label}: unsupported source_type {source['source_type']!r}")
        verification = source.get("verification", "pending")
        if "verification" in source and verification not in V3_VERIFICATION_STATES:
            errors.append(f"{label}: unsupported verification {source['verification']!r}")
        if verification in {"metadata_verified", "content_accessed"}:
            missing_identity = [
                field for field in ("title", "publisher") if not source.get(field)
            ]
            if missing_identity:
                errors.append(
                    f"{label}: verification {verification!r} requires metadata fields {missing_identity}"
                )
    urls: dict[str, str] = {}
    for source in sources:
        if not isinstance(source, dict):
            continue
        url = source.get("url")
        source_id = source.get("id")
        if isinstance(url, str) and isinstance(source_id, str):
            if url in urls:
                errors.append(
                    f"{source_id}: duplicate source url also used by {urls[url]!r}"
                )
            else:
                urls[url] = source_id
    return errors, source_ids


def _validate_iso_datetime_date(
    value: Any, label: str, errors: list[str]
) -> bool:
    """Validate YYYY-MM-DD as a real calendar date."""
    if not isinstance(value, str) or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        errors.append(f"{label} must be an ISO date (YYYY-MM-DD)")
        return False
    try:
        iso_date.fromisoformat(value)
    except ValueError:
        errors.append(f"{label} is not a valid calendar date")
        return False
    return True


def _validate_v3_claims(
    event: dict[str, Any],
    label: str,
    source_ids: set[str],
    source_registry: dict[str, dict[str, Any]],
    errors: list[str],
) -> None:
    claims = event.get("claims")
    if claims is None:
        return
    if not isinstance(claims, list):
        errors.append(f"{label}: claims must be a list")
        return
    seen_claim_ids: set[str] = set()
    for claim_index, claim in enumerate(claims, start=1):
        claim_label = f"{label}.claims[{claim_index}]"
        if not isinstance(claim, dict):
            errors.append(f"{claim_label}: claim must be a mapping")
            continue
        missing = {"id", "category", "text"} - set(claim)
        extra = set(claim) - V3_CLAIM_FIELDS
        if missing:
            errors.append(f"{claim_label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{claim_label}: unknown fields {sorted(extra)}")
        claim_id = claim.get("id")
        if not isinstance(claim_id, str) or not SLUG_PATTERN.fullmatch(claim_id):
            errors.append(f"{claim_label}: id must be lowercase kebab-case")
        elif claim_id in seen_claim_ids:
            errors.append(f"{claim_label}: duplicate claim id {claim_id!r}")
        else:
            seen_claim_ids.add(claim_id)
            claim_label = f"{label}.claim {claim_id!r}"
        if claim.get("category") not in V3_CLAIM_CATEGORIES:
            errors.append(f"{claim_label}: unsupported category {claim.get('category')!r}")
        if not isinstance(claim.get("text"), str) or not claim["text"].strip():
            errors.append(f"{claim_label}: text must be a non-empty string")

        assessments = claim.get("assessments")
        if assessments is None:
            continue
        if not isinstance(assessments, list):
            errors.append(f"{claim_label}: assessments must be a list")
            continue
        for assessment_index, assessment in enumerate(assessments, start=1):
            a_label = f"{claim_label}.assessments[{assessment_index}]"
            if not isinstance(assessment, dict):
                errors.append(f"{a_label}: assessment must be a mapping")
                continue
            missing_a = {"source", "status", "reviewer", "reviewer_type", "assessed_at"} - set(assessment)
            extra_a = set(assessment) - V3_CLAIM_ASSESSMENT_FIELDS
            if missing_a:
                errors.append(f"{a_label}: missing fields {sorted(missing_a)}")
            if extra_a:
                errors.append(f"{a_label}: unknown fields {sorted(extra_a)}")
            source = assessment.get("source")
            if source not in source_ids:
                errors.append(f"{a_label}: references unknown source {source!r}")
            else:
                source_record = source_registry.get(source) or {}
                if source_record.get("verification", "pending") != "content_accessed":
                    errors.append(
                        f"{a_label}: requires source verification 'content_accessed'"
                    )
            status = assessment.get("status")
            if status not in V3_CLAIM_ASSESSMENT_STATUSES:
                errors.append(f"{a_label}: unsupported status {status!r}")
            reviewer_type = assessment.get("reviewer_type")
            if reviewer_type not in V3_REVIEWER_TYPES:
                errors.append(f"{a_label}: unsupported reviewer_type {reviewer_type!r}")
            reviewer = assessment.get("reviewer")
            if not isinstance(reviewer, str) or not reviewer.strip():
                errors.append(f"{a_label}: reviewer must be a non-empty string")
            elif reviewer != reviewer.strip():
                errors.append(f"{a_label}: reviewer must not have surrounding whitespace")
            elif reviewer_type == "human" and re.search(r"devin|automated|bot", reviewer, re.I):
                errors.append(f"{a_label}: automated-looking reviewer cannot be marked human")
            for field in ("locator", "note"):
                if field in assessment and not isinstance(assessment[field], str):
                    errors.append(f"{a_label}: {field} must be a string")
            _validate_iso_datetime_date(
                assessment.get("assessed_at"), f"{a_label}: assessed_at", errors
            )


def _validate_v3_events(
    events: list[Any],
    era_slugs: set[str],
    source_ids: set[str],
    source_registry: dict[str, dict[str, Any]] | None = None,
) -> list[str]:
    errors: list[str] = []
    seen_slugs: set[str] = set()
    for index, event in enumerate(events, start=1):
        label = event.get("slug", f"event #{index}") if isinstance(event, dict) else f"event #{index}"
        if not isinstance(event, dict):
            errors.append(f"{label}: event must be a mapping")
            continue

        missing = V3_EVENT_REQUIRED - set(event)
        extra = set(event) - V3_EVENT_REQUIRED - V3_EVENT_OPTIONAL
        if missing:
            errors.append(f"{label}: missing fields {sorted(missing)}")
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")

        slug = event.get("slug")
        if not isinstance(slug, str) or not SLUG_PATTERN.fullmatch(slug):
            errors.append(f"{label}: slug must be lowercase kebab-case")
        elif slug in seen_slugs:
            errors.append(f"{label}: duplicate event slug")
        else:
            seen_slugs.add(slug)

        for field in ("title", "summary"):
            if not isinstance(event.get(field), str) or not event[field].strip():
                errors.append(f"{label}: {field} must be a non-empty string")

        if event.get("era") not in era_slugs:
            errors.append(f"{label}: era {event.get('era')!r} does not resolve")

        event_type = event.get("type")
        if event_type not in V3_EVENT_TYPES:
            errors.append(f"{label}: unsupported type {event_type!r}")
        status = event.get("historical_status")
        if status not in V3_HISTORICAL_STATUSES:
            errors.append(f"{label}: unsupported historical_status {status!r}")
        if "status_note" in event and not isinstance(event["status_note"], str):
            errors.append(f"{label}: status_note must be a string")

        location = event.get("location")
        if location is not None:
            if not isinstance(location, dict):
                errors.append(f"{label}: location must be a mapping")
            else:
                missing_loc = V3_LOCATION_FIELDS - set(location)
                extra_loc = set(location) - V3_LOCATION_FIELDS
                if missing_loc:
                    errors.append(f"{label}: location missing fields {sorted(missing_loc)}")
                if extra_loc:
                    errors.append(f"{label}: location unknown fields {sorted(extra_loc)}")
                for field in sorted(V3_LOCATION_FIELDS & set(location)):
                    value = location.get(field)
                    if not isinstance(value, str) or not value.strip():
                        errors.append(f"{label}: location.{field} must be a non-empty string")
                    elif value != value.strip():
                        errors.append(f"{label}: location.{field} must not have surrounding whitespace")
                previous = location.get("previous")
                now = location.get("now")
                if (previous == "country-wide") != (now == "country-wide"):
                    errors.append(
                        f"{label}: location previous/now must both be 'country-wide' or neither"
                    )

        _validate_v3_date(event, label, errors)

        context = event.get("context")
        if context is not None:
            if not isinstance(context, dict):
                errors.append(f"{label}: context must be a mapping")
            else:
                extra_ctx = set(context) - V3_CONTEXT_FIELDS
                if extra_ctx:
                    errors.append(f"{label}: context unknown fields {sorted(extra_ctx)}")
                for field, value in context.items():
                    if not isinstance(value, str):
                        errors.append(f"{label}: context.{field} must be a string")

        if not isinstance(event.get("difficulty"), int) or not 1 <= event.get("difficulty", 0) <= 5:
            errors.append(f"{label}: difficulty must be an integer from 1 to 5")
        wiki = event.get("wiki")
        if not isinstance(wiki, str) or not is_url(wiki):
            errors.append(f"{label}: wiki must be a valid http(s) URL")

        tags = event.get("tags")
        if not isinstance(tags, list) or not tags:
            errors.append(f"{label}: tags must be a non-empty list")
        else:
            invalid = [tag for tag in tags if tag not in VALID_TAGS]
            if invalid:
                errors.append(f"{label}: unsupported tags {invalid!r}")

        citations = event.get("citations")
        if citations is not None:
            if not isinstance(citations, list):
                errors.append(f"{label}: citations must be a list")
            else:
                for citation in citations:
                    if not isinstance(citation, dict):
                        errors.append(f"{label}: citation must be a mapping")
                        continue
                    extra_c = set(citation) - V3_CITATION_FIELDS
                    if extra_c:
                        errors.append(f"{label}: citation unknown fields {sorted(extra_c)}")
                    cited = citation.get("source")
                    if cited not in source_ids:
                        errors.append(
                            f"{label}: citation references unknown source {cited!r}"
                        )
                    supports = citation.get("supports")
                    if supports is not None:
                        if not isinstance(supports, list):
                            errors.append(f"{label}: citation supports must be a list")
                        else:
                            invalid_s = [s for s in supports if s not in V3_CITATION_SUPPORTS]
                            if invalid_s:
                                errors.append(f"{label}: unsupported citation supports {invalid_s!r}")
                    for field in ("locator", "note", "reviewer"):
                        if field in citation and not isinstance(citation[field], str):
                            errors.append(f"{label}: citation {field} must be a string")
                    verified_at = citation.get("verified_at")
                    valid_verified_at = False
                    if verified_at is not None:
                        if (
                            not isinstance(verified_at, str)
                            or not re.fullmatch(r"\d{4}-\d{2}-\d{2}", verified_at)
                        ):
                            errors.append(
                                f"{label}: citation verified_at must be an ISO date (YYYY-MM-DD)"
                            )
                        else:
                            try:
                                iso_date.fromisoformat(verified_at)
                                valid_verified_at = True
                            except ValueError:
                                errors.append(
                                    f"{label}: citation verified_at is not a valid calendar date"
                                )
                    reviewer = citation.get("reviewer")
                    if bool(reviewer) != bool(verified_at):
                        errors.append(
                            f"{label}: citation reviewer and verified_at must be supplied together"
                        )
                    claim_status = citation.get("claim_status")
                    if claim_status is not None and claim_status not in V3_CLAIM_STATUSES:
                        errors.append(
                            f"{label}: unsupported claim_status {claim_status!r}"
                        )
                    if supports and claim_status in (None, "referenced"):
                        errors.append(
                            f"{label}: citation supports claims require an assessed claim_status"
                        )
                    if claim_status in {"supports", "partial", "contradicts"} and not supports:
                        errors.append(
                            f"{label}: citation claim_status {claim_status!r} requires supports claims"
                        )
                    if claim_status in {"accessed", "supports", "partial", "contradicts", "cannot_assess"}:
                        if not valid_verified_at:
                            errors.append(
                                f"{label}: citation claim_status {claim_status!r} requires a valid verified_at"
                            )
                    if claim_status in {"accessed", "supports", "partial", "contradicts"}:
                        source_record = (source_registry or {}).get(cited) or {}
                        if source_record.get("verification", "pending") != "content_accessed":
                            errors.append(
                                f"{label}: citation claim_status {claim_status!r} requires source verification 'content_accessed'"
                            )

        _validate_v3_claims(
            event, label, source_ids, source_registry or {}, errors
        )

    return errors


def _event_year(event: dict[str, Any]) -> int | None:
    """Effective sort year for v2 (``year``) or v3 (``date.start.year``)."""
    if "date" in event:
        start = (event.get("date") or {}).get("start")
        return start.get("year") if isinstance(start, dict) else None
    year = event.get("year")
    return year if isinstance(year, int) else None


def _established_start_component(event: dict[str, Any], component: str) -> int | None:
    """Return a month/day only when it is safe for chronological ordering.

    Approximate, disputed, traditional, uncertain, lunar, and traditional-
    calendar components remain part of the historical claim, but they are
    not treated as established Gregorian positions merely because a month or
    day field exists.
    """
    date = event.get("date") or {}
    start = date.get("start")
    if (
        date.get("precision") in {"month", "day", "range"}
        and date.get("certainty") == "established"
        and date.get("calendar", "gregorian") == "gregorian"
        and isinstance(start, dict)
    ):
        value = start.get(component)
        return value if isinstance(value, int) and not isinstance(value, bool) else None
    return None


def _event_month(event: dict[str, Any]) -> int | None:
    if "date" in event:
        return _established_start_component(event, "month")
    month = event.get("month")
    return month if isinstance(month, int) else None


def _event_day(event: dict[str, Any]) -> int | None:
    if "date" in event:
        return _established_start_component(event, "day")
    return None


def _event_sources(event: dict[str, Any]) -> list[str]:
    """Source URLs (v2) — v3 resolves citations through the registry."""
    sources = event.get("sources")
    return [s for s in sources if isinstance(s, str)] if isinstance(sources, list) else []


def _content_warnings(
    eras: list[Any],
    events: list[dict[str, Any]],
    sources_registry: list[dict[str, Any]] | None = None,
) -> list[str]:
    """Editorial warnings — reported but never fatal."""
    warnings: list[str] = []
    era_by_slug = {
        era.get("slug"): era for era in eras if isinstance(era, dict)
    }
    registry_by_id = {
        s.get("id"): s for s in (sources_registry or []) if isinstance(s, dict)
    }

    title_counts: dict[str, int] = {}
    summary_counts: dict[str, int] = {}
    source_counts: dict[str, int] = {}
    for event in events:
        if not isinstance(event, dict):
            continue
        title = str(event.get("title", "")).strip()
        summary = str(event.get("summary", "")).strip()
        title_counts[title] = title_counts.get(title, 0) + 1
        summary_counts[summary] = summary_counts.get(summary, 0) + 1
        if "sources" in event:
            for source in _event_sources(event):
                source_counts[source] = source_counts.get(source, 0) + 1
        else:
            for citation in event.get("citations") or []:
                if isinstance(citation, dict):
                    src = registry_by_id.get(citation.get("source")) or {}
                    url = src.get("url")
                    if isinstance(url, str):
                        source_counts[url] = source_counts.get(url, 0) + 1

    for event in events:
        if not isinstance(event, dict):
            continue
        label = str(event.get("slug", "event"))
        title = str(event.get("title", "")).strip()
        summary = str(event.get("summary", "")).strip()

        if title_counts.get(title, 0) > 1:
            warnings.append(f"{label}: duplicate title {title!r}")
        if summary == title:
            warnings.append(f"{label}: summary identical to title")
        elif _BIO_INTRO_RE.match(summary):
            warnings.append(f"{label}: summary is a biographical introduction")
        elif _GEO_INTRO_RE.match(summary):
            warnings.append(f"{label}: summary is a generic geography introduction")
        elif 0 < len(summary.split()) < 12:
            warnings.append(f"{label}: very short summary ({len(summary.split())} words)")
        if summary and not re.search(r"[.!?…][\"'”’]?$", summary):
            warnings.append(f"{label}: summary lacks terminal punctuation")
        if len(title) > 110:
            warnings.append(f"{label}: unusually long title ({len(title)} chars)")
        if "thể loại" in title.lower():
            warnings.append(f"{label}: title contains template residue")
        if re.search(
            r"&(?:nbsp|amp|lt|gt|quot|apos|#\d+|#x[0-9a-fA-F]+);?",
            f"{title} {summary}",
        ):
            warnings.append(f"{label}: text contains an HTML entity")
        year = _event_year(event)
        month = _event_month(event)
        era = era_by_slug.get(event.get("era"))
        if (
            isinstance(year, int)
            and isinstance(era, dict)
            and not (era["start_year"] <= year <= era["end_year"])
        ):
            warnings.append(
                f"{label}: year {year} outside era {event.get('era')!r} "
                f"({era['start_year']}..{era['end_year']})"
            )
        if "date" in event:
            date = event.get("date") or {}
            certainty = date.get("certainty")
            if certainty not in (None, "established"):
                warnings.append(f"{label}: date certainty is {certainty!r}")
            status = event.get("historical_status")
            if status not in (None, "established"):
                warnings.append(f"{label}: historical_status is {status!r}")
            if event.get("type") == "other":
                warnings.append(f"{label}: event type fell back to 'other'")
            citations = event.get("citations")
            if not citations:
                warnings.append(f"{label}: no citations")
            else:
                for citation in citations:
                    if not isinstance(citation, dict):
                        continue
                    cited = citation.get("source")
                    if not citation.get("supports"):
                        warnings.append(
                            f"{label}: citation {cited!r} lacks supports claim list"
                        )
                    claim_status = citation.get("claim_status")
                    if claim_status in {"supports", "partial", "contradicts"} and not citation.get("supports"):
                        warnings.append(
                            f"{label}: citation {cited!r} claims {claim_status!r} without claim attribution"
                        )
                    if claim_status in {"supports", "partial", "contradicts"} and not citation.get("verified_at"):
                        warnings.append(
                            f"{label}: citation {cited!r} is {claim_status!r} without verified_at"
                        )
                    source = registry_by_id.get(cited) or {}
                    src_verification = source.get("verification", "pending")
                    if (
                        claim_status in {"supports", "partial", "contradicts"}
                        and src_verification in {"pending", "discovered", "metadata_verified"}
                    ):
                        warnings.append(
                            f"{label}: citation {cited!r} claims {claim_status!r} "
                            f"but source verification is {src_verification!r}"
                        )
        elif (
            month is not None
            and isinstance(year, int)
            and sum(
                1
                for other in events
                if isinstance(other, dict) and _event_year(other) == year
            )
            == 1
        ):
            warnings.append(f"{label}: month set on a unique-year event")
        wiki = event.get("wiki")
        if isinstance(wiki, str) and re.fullmatch(r"https://en\.wikipedia\.org/wiki/\d{3,4}", wiki):
            warnings.append(f"{label}: wiki link points to a year article")
        urls = _event_sources(event)
        if "citations" in event and not urls:
            urls = [
                (registry_by_id.get(c.get("source")) or {}).get("url", "")
                for c in event.get("citations") or []
                if isinstance(c, dict)
            ]
        for source_url in urls:
            if isinstance(source_url, str) and "vi.wikipedia.org/wiki/L%E1%BB%8Bch_s%E1%BB%AD_Vi%E1%BB%87t_Nam" in source_url:
                warnings.append(f"{label}: generic source (master chronology article)")
                break

    for summary, count in summary_counts.items():
        if count > 3 and summary:
            warnings.append(f"summary shared by {count} events: {summary[:60]!r}…")
    for source, count in source_counts.items():
        if count > 200:
            warnings.append(f"source used by {count} events: {source}")

    pending = sum(
        1
        for s in (sources_registry or [])
        if isinstance(s, dict) and s.get("verification", "pending") == "pending"
    )
    if pending:
        warnings.append(f"{pending} sources still have verification: pending")

    if sources_registry:
        cited_ids: set[str] = set()
        for event in events:
            if not isinstance(event, dict):
                continue
            for citation in event.get("citations") or []:
                if isinstance(citation, dict) and isinstance(citation.get("source"), str):
                    cited_ids.add(citation["source"])
            for claim in event.get("claims") or []:
                if not isinstance(claim, dict):
                    continue
                for assessment in claim.get("assessments") or []:
                    if isinstance(assessment, dict) and isinstance(assessment.get("source"), str):
                        cited_ids.add(assessment["source"])
        urls_seen: dict[str, str] = {}
        for source in sources_registry:
            if not isinstance(source, dict):
                continue
            url = source.get("url")
            if isinstance(url, str):
                if url in urls_seen:
                    warnings.append(
                        f"duplicate source url {url!r} "
                        f"({urls_seen[url]!r} and {source.get('id')!r})"
                    )
                else:
                    urls_seen[url] = str(source.get("id"))
            if source.get("id") not in cited_ids:
                warnings.append(
                    f"source {source.get('id')!r} is never cited by any event"
                )
            missing_meta = [
                f for f in ("title", "author", "publisher", "year")
                if f not in source
            ]
            if missing_meta:
                warnings.append(
                    f"source {source.get('id')!r} lacks metadata fields {missing_meta}"
                )

    return warnings


def validate_events(events: list[dict[str, Any]]) -> ValidationResult:
    bundle = {"schema_version": SCHEMA_VERSION_V2, "eras": [], "events": events}
    result = validate_bundle(bundle)
    era_errors = [error for error in result.errors if "at least one era" not in error and "does not resolve" not in error]
    return ValidationResult(era_errors)


def _event_sort_key(event: dict[str, Any]) -> tuple[int, int, int, int, str]:
    if "date" in event:
        start = (event.get("date") or {}).get("start")
        year = start.get("year") if isinstance(start, dict) else None
        if year is None:
            return (1, 0, 0, 0, event["slug"])
        month = _event_month(event) or 0
        day = _event_day(event) or 0 if month else 0
        return (0, year, month, day, event["slug"])
    year = event.get("year")
    if not isinstance(year, int):
        return (1, 0, 0, 0, event["slug"])
    return (0, year, event.get("month") or 0, 0, event["slug"])


def _legacy_fields(event: dict[str, Any], registry_by_id: dict[str, dict[str, Any]]) -> dict[str, Any]:
    """Derive v2-compatible fields from a v3 event for the generated JSON."""
    date = event.get("date") or {}
    start = date.get("start") or {}
    fields: dict[str, Any] = {
        "year": start.get("year"),
        "date_label": date.get("display", ""),
    }
    ordering_month = _event_month(event)
    if ordering_month is not None:
        fields["month"] = ordering_month
    urls: list[str] = []
    evidence_sources: list[str] = []
    for citation in event.get("citations") or []:
        if isinstance(citation, dict) and isinstance(citation.get("source"), str):
            evidence_sources.append(citation["source"])
    for claim in event.get("claims") or []:
        if not isinstance(claim, dict):
            continue
        for assessment in claim.get("assessments") or []:
            if isinstance(assessment, dict) and isinstance(assessment.get("source"), str):
                evidence_sources.append(assessment["source"])
    for source_id in evidence_sources:
        source = registry_by_id.get(source_id)
        url = source.get("url") if isinstance(source, dict) else None
        if isinstance(url, str) and url not in urls:
            urls.append(url)
    fields["sources"] = urls
    return fields


def _with_legacy_fields(
    event: dict[str, Any], registry_by_id: dict[str, dict[str, Any]]
) -> dict[str, Any]:
    if "date" not in event:
        return event
    return {**event, **_legacy_fields(event, registry_by_id)}


def build_bundle(bundle: dict[str, Any]) -> dict[str, Any]:
    eras = sorted(bundle["eras"], key=lambda era: (era["start_year"], era["slug"]))
    registry_by_id = {
        s.get("id"): s for s in bundle.get("sources") or [] if isinstance(s, dict)
    }
    events = [
        _with_legacy_fields(event, registry_by_id)
        for event in sorted(bundle["events"], key=_event_sort_key)
    ]
    result: dict[str, Any] = {"eras": eras, "events": events}
    if "sources" in bundle:
        result["sources"] = bundle["sources"]
        result["schema_version"] = bundle.get("schema_version")
    return result


def build_events(events: list[dict[str, Any]]) -> list[dict[str, Any]]:
    return sorted(events, key=_event_sort_key)


def export_bundle(bundle: dict[str, Any], output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    payload = json.dumps(bundle, ensure_ascii=False, indent=2) + "\n"
    output.write_text(payload, encoding="utf-8")


CSV_FIELDS = [
    "slug",
    "title",
    "year",
    "month",
    "date_label",
    "era",
    "summary",
    "difficulty",
    "tags",
    "sources",
    "wiki",
]

V3_CSV_FIELDS = CSV_FIELDS + [
    "type",
    "historical_status",
    "date_precision",
    "date_certainty",
    "citations",
]


def export_csv(events: list[dict[str, Any]], output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    has_v3 = any("date" in event for event in events)
    fieldnames = V3_CSV_FIELDS if has_v3 else CSV_FIELDS
    with output.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=fieldnames)
        writer.writeheader()
        for event in events:
            row = dict(event)
            row["tags"] = "; ".join(event.get("tags") or [])
            sources = event.get("sources")
            if isinstance(sources, list):
                row["sources"] = "; ".join(s for s in sources if isinstance(s, str))
            if "date" in event:
                date = event.get("date") or {}
                row["date_precision"] = date.get("precision", "")
                row["date_certainty"] = date.get("certainty", "")
                row["citations"] = "; ".join(
                    c.get("source", "")
                    for c in event.get("citations") or []
                    if isinstance(c, dict)
                )
            writer.writerow({field: row.get(field, "") for field in fieldnames})
