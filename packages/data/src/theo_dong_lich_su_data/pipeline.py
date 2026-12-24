from __future__ import annotations

import csv
import json
import re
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
    era_slugs: set[str] = set()

    if len(eras) < 1:
        errors.append("at least one era is required")
    if len(events) < 2:
        errors.append("at least two events are required")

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

    warnings = _content_warnings(eras, events)
    return ValidationResult(errors, warnings)


def _content_warnings(
    eras: list[Any], events: list[dict[str, Any]]
) -> list[str]:
    """Editorial warnings — reported but never fatal."""
    warnings: list[str] = []
    era_by_slug = {
        era.get("slug"): era for era in eras if isinstance(era, dict)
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
        for source in event.get("sources") or []:
            if isinstance(source, str):
                source_counts[source] = source_counts.get(source, 0) + 1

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
        elif 0 < len(summary.split()) < 12:
            warnings.append(f"{label}: very short summary ({len(summary.split())} words)")
        if summary and not re.search(r"[.!?…][\"'”’]?$", summary):
            warnings.append(f"{label}: summary lacks terminal punctuation")
        if len(title) > 110:
            warnings.append(f"{label}: unusually long title ({len(title)} chars)")
        if "thể loại" in title.lower():
            warnings.append(f"{label}: title contains template residue")
        year = event.get("year")
        month = event.get("month")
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
        if (
            month is not None
            and isinstance(year, int)
            and sum(
                1
                for other in events
                if isinstance(other, dict) and other.get("year") == year
            )
            == 1
        ):
            warnings.append(f"{label}: month set on a unique-year event")
        wiki = event.get("wiki")
        if isinstance(wiki, str) and re.fullmatch(r"https://en\.wikipedia\.org/wiki/\d{3,4}", wiki):
            warnings.append(f"{label}: wiki link points to a year article")
        for source in event.get("sources") or []:
            if isinstance(source, str) and "vi.wikipedia.org/wiki/L%E1%BB%8Bch_s%E1%BB%AD_Vi%E1%BB%87t_Nam" in source:
                warnings.append(f"{label}: generic source (master chronology article)")
                break

    for summary, count in summary_counts.items():
        if count > 3 and summary:
            warnings.append(f"summary shared by {count} events: {summary[:60]!r}…")
    for source, count in source_counts.items():
        if count > 200:
            warnings.append(f"source used by {count} events: {source}")

    return warnings


def validate_events(events: list[dict[str, Any]]) -> ValidationResult:
    bundle = {"eras": [], "events": events}
    result = validate_bundle(bundle)
    era_errors = [error for error in result.errors if "at least one era" not in error and "does not resolve" not in error]
    return ValidationResult(era_errors)


def _event_sort_key(event: dict[str, Any]) -> tuple[int, int, str]:
    return (event["year"], event.get("month") or 0, event["slug"])


def build_bundle(bundle: dict[str, Any]) -> dict[str, Any]:
    eras = sorted(bundle["eras"], key=lambda era: (era["start_year"], era["slug"]))
    events = sorted(bundle["events"], key=_event_sort_key)
    return {
        "eras": eras,
        "events": events,
    }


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


def export_csv(events: list[dict[str, Any]], output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=CSV_FIELDS)
        writer.writeheader()
        for event in events:
            row = dict(event)
            row["tags"] = "; ".join(event["tags"])
            row["sources"] = "; ".join(event["sources"])
            writer.writerow({field: row.get(field, "") for field in CSV_FIELDS})
