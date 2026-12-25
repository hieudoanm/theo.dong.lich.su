"""Phase 4 explicit editorial review records.

Review records live in ``packages/data/reviews/vietnam.yaml`` — one record
per event, written by an actual review operation. They are editorial
metadata, not event data: they never change what the event claims, only
how thoroughly that claim has been assessed.

Three distinct operations are recorded and must not be conflated:

1. **Automated checks** — heuristics in ``pipeline._content_warnings`` and
   ``review.py`` flag candidates; they never mark anything reviewed.
2. **Editorial review** — a reviewer assesses identity, chronology,
   description, classification and evidence, and records the outcome.
3. **Evidence verification** — per-source ``verification`` state and
   per-citation ``claim_status`` record how far the *evidence* has been
   checked.

A review record may only carry a ``reviewer``/``reviewed_at`` that was
actually supplied; both stay empty when unknown.
"""

from __future__ import annotations

import re
from datetime import date as iso_date
from pathlib import Path
from typing import Any

import yaml

REVIEW_STATUSES = {
    "not_reviewed",
    "needs_source",
    "source_found",
    "partially_reviewed",
    "date_reviewed",
    "content_reviewed",
    "fully_reviewed",
    "disputed",
    "unverifiable",
}

# Per-dimension assessments. ``unassessed`` means the dimension has not
# been looked at; every other value is a recorded editorial judgement.
ASSESSMENT_VOCABULARY: dict[str, set[str]] = {
    "identity": {"unassessed", "confirmed", "questionable", "rejected"},
    "date": {
        "unassessed",
        "consistent",            # existing date matches the evidence found
        "corrected",             # date fixed during review
        "precision_reduced",     # kept the claim, lowered the precision
        "disputed_documented",   # disagreement preserved on purpose
    },
    "content": {
        "unassessed",
        "confirmed",             # summary already describes the event
        "rewritten",             # summary replaced during review
        "flagged",               # issue found, fix still outstanding
    },
    "type": {"unassessed", "confirmed", "corrected", "ambiguous"},
    "sources": {
        "unassessed",
        "referenced",            # citations exist, content not checked
        "accessed",              # source content opened and relevant
        "claim_assessed",        # at least one claim-level outcome recorded
        "gaps_documented",       # missing evidence explicitly noted
    },
    "historical_status": {"unassessed", "consistent", "corrected"},
}

REVIEW_FIELDS = {
    "slug",
    "status",
    "reviewer",
    "reviewed_at",
    "batch",
    "assessments",
    "notes",
    "questions",
    "research_batch",
}
ASSESSMENT_FIELDS = set(ASSESSMENT_VOCABULARY)
REVIEW_BATCHES = {1, 2, 3, 4}
RESEARCH_BATCHES = {1, 2}
REVIEW_DOCUMENT_FIELDS = {"schema_version", "reviews"}

DEFAULT_REVIEWS_PATH = (
    Path(__file__).resolve().parents[2] / "reviews" / "vietnam.yaml"
)

_ISO_DATE = re.compile(r"\d{4}-\d{2}-\d{2}")


def load_reviews(path: Path = DEFAULT_REVIEWS_PATH) -> dict[str, Any]:
    if not path.exists():
        return {"schema_version": 1, "reviews": []}
    document = yaml.safe_load(path.read_text(encoding="utf-8"))
    if not isinstance(document, dict):
        raise ValueError(f"{path} must contain a YAML mapping")
    return document


def validate_reviews(
    reviews_doc: dict[str, Any], event_slugs: set[str]
) -> list[str]:
    """Structural validation of the review-record file. Returns errors."""
    errors: list[str] = []
    extra_document_fields = set(reviews_doc) - REVIEW_DOCUMENT_FIELDS
    if extra_document_fields:
        errors.append(f"reviews document: unknown fields {sorted(extra_document_fields)}")
    reviews = reviews_doc.get("reviews")
    if not isinstance(reviews, list):
        return ["reviews must be a list"]

    seen: set[str] = set()
    for index, record in enumerate(reviews, start=1):
        label = f"review #{index}"
        if not isinstance(record, dict):
            errors.append(f"{label}: review record must be a mapping")
            continue
        extra = set(record) - REVIEW_FIELDS
        if extra:
            errors.append(f"{label}: unknown fields {sorted(extra)}")

        slug = record.get("slug")
        label = f"review {slug!r}" if isinstance(slug, str) else label
        if not isinstance(slug, str):
            errors.append(f"review #{index}: slug must be a string")
            continue
        if slug in seen:
            errors.append(f"{label}: duplicate review record")
        seen.add(slug)
        if slug not in event_slugs:
            errors.append(f"{label}: unknown event slug")

        status = record.get("status")
        if status not in REVIEW_STATUSES:
            errors.append(f"{label}: unsupported status {status!r}")

        reviewer = record.get("reviewer", "")
        if reviewer is not None and not isinstance(reviewer, str):
            errors.append(f"{label}: reviewer must be a string")
        elif isinstance(reviewer, str) and reviewer != reviewer.strip():
            errors.append(f"{label}: reviewer must not have surrounding whitespace")
        reviewed_at = record.get("reviewed_at", "")
        if reviewed_at:
            if not isinstance(reviewed_at, str) or not _ISO_DATE.fullmatch(reviewed_at):
                errors.append(f"{label}: reviewed_at must be an ISO date (YYYY-MM-DD)")
            else:
                try:
                    iso_date.fromisoformat(reviewed_at)
                except ValueError:
                    errors.append(f"{label}: reviewed_at is not a valid calendar date")
        if bool(reviewer) != bool(reviewed_at):
            errors.append(f"{label}: reviewer and reviewed_at must be supplied together")

        batch = record.get("batch")
        if batch is not None and batch not in REVIEW_BATCHES:
            errors.append(f"{label}: batch must be one of {sorted(REVIEW_BATCHES)}")

        research_batch = record.get("research_batch")
        if research_batch is not None and research_batch not in RESEARCH_BATCHES:
            errors.append(
                f"{label}: research_batch must be one of {sorted(RESEARCH_BATCHES)}"
            )

        assessments = record.get("assessments")
        if assessments is not None:
            if not isinstance(assessments, dict):
                errors.append(f"{label}: assessments must be a mapping")
            else:
                extra_a = set(assessments) - ASSESSMENT_FIELDS
                if extra_a:
                    errors.append(f"{label}: unknown assessment fields {sorted(extra_a)}")
                for field, value in assessments.items():
                    if field not in ASSESSMENT_VOCABULARY:
                        continue
                    if value not in ASSESSMENT_VOCABULARY[field]:
                        errors.append(
                            f"{label}: assessments.{field}={value!r} unsupported"
                        )

        notes = record.get("notes")
        if notes is not None and not isinstance(notes, str):
            errors.append(f"{label}: notes must be a string")
        questions = record.get("questions")
        if questions is not None:
            if not isinstance(questions, list) or not all(
                isinstance(q, str) for q in questions
            ):
                errors.append(f"{label}: questions must be a list of strings")

        assessment_values = record.get("assessments") or {}
        if status == "date_reviewed" and assessment_values.get("date") in (None, "unassessed"):
            errors.append(f"{label}: date_reviewed requires an assessed date")
        if status == "content_reviewed" and assessment_values.get("content") in (None, "unassessed"):
            errors.append(f"{label}: content_reviewed requires assessed content")
        if status == "fully_reviewed":
            missing_dimensions = [
                field
                for field in ASSESSMENT_FIELDS
                if assessment_values.get(field) in (None, "unassessed")
            ]
            if missing_dimensions:
                errors.append(
                    f"{label}: fully_reviewed has unassessed dimensions {sorted(missing_dimensions)}"
                )
        if status == "unverifiable" and not (record.get("notes") or record.get("questions")):
            errors.append(f"{label}: unverifiable requires notes or questions documenting the assessment")
        if status == "disputed" and not (record.get("notes") or record.get("questions")):
            errors.append(f"{label}: disputed requires notes or questions documenting the disagreement")

    missing_slugs = sorted(event_slugs - seen)
    for slug in missing_slugs:
        errors.append(f"review {slug!r}: missing review record")

    return errors


def review_map(reviews_doc: dict[str, Any]) -> dict[str, dict[str, Any]]:
    """slug -> review record (last record wins; validation rejects dupes)."""
    return {
        r["slug"]: r
        for r in reviews_doc.get("reviews") or []
        if isinstance(r, dict) and isinstance(r.get("slug"), str)
    }


def era_batch(era_slug: str) -> int | None:
    """Map an era slug to its Phase 4 review batch (None = unassigned)."""
    batches = {
        1: {"thuoc-dia", "khang-chien", "thong-nhat-doi-moi"},
        2: {"ngo-dinh-le", "nha-ly", "nha-tran", "ho-thuoc-minh", "nha-le-so", "phan-tranh", "nha-nguyen-doc-lap"},
        3: {"bac-thuoc"},
        4: {"tien-su", "van-lang-au-lac"},
    }
    for batch, eras in batches.items():
        if era_slug in eras:
            return batch
    return None
