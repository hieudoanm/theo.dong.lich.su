"""Phase 3/4 review ledger — per-event editorial status classification.

Generates ``docs/data-quality/phase-4-review-ledger.csv`` and summary
reports. Statuses describe *editorial workflow progress*, never historical
truth.

Phase 4 change: explicit review records (``reviews.py`` /
``packages/data/reviews/vietnam.yaml``) are the source of truth for
reviewed dimensions. Heuristics only fill dimensions no reviewer has
assessed — a well-formed summary is not evidence of review.
"""

from __future__ import annotations

import csv
import re
from collections import Counter
from pathlib import Path
from typing import Any

from .reviews import ASSESSMENT_VOCABULARY, REVIEW_STATUSES, era_batch

LEDGER_FIELDS = [
    "slug",
    "review_status",
    "batch",
    "identity_status",
    "date_status",
    "content_status",
    "type_status",
    "source_status",
    "historical_status",
    "reviewed_by",
    "reviewed_at",
    "notes",
]

_BIO_RE = re.compile(r"^[A-ZÀ-Ỹ][^,]{2,60}\s*\((chữ|tên|tên húy|tên thật|tự|hiệu)")
_GEO_RE = re.compile(r"^Nước Việt Nam, với đường bờ biển dài")


def _heuristic_content(event: dict[str, Any]) -> str:
    summary = str(event.get("summary", "")).strip()
    title = str(event.get("title", "")).strip()
    if summary == title:
        return "title_only"
    if _BIO_RE.match(summary):
        return "bio_intro"
    if _GEO_RE.match(summary):
        return "geo_intro"
    if summary and not re.search(r"[.!?…][\"'”’]?$", summary):
        return "truncated"
    return "unreviewed"


def _heuristic_date(event: dict[str, Any]) -> str:
    certainty = (event.get("date") or {}).get("certainty", "established")
    return {
        "established": "established_unverified",
        "approximate": "approximate_unverified",
        "disputed": "disputed",
        "traditional": "traditional",
        "uncertain": "uncertain",
    }.get(certainty, "unassessed")


def _heuristic_source(event: dict[str, Any]) -> str:
    citations = event.get("citations") or []
    if not citations:
        return "missing"
    if any(
        c.get("supports") or c.get("claim_status") in {"supports", "partial", "contradicts"}
        for c in citations
        if isinstance(c, dict)
    ):
        return "claim_attributed"
    return "referenced_only"


# Map explicit review-record assessments onto ledger vocabulary. Values
# already inside the assessment vocabulary pass through unchanged.
_IDENTITY_MAP = {"confirmed": "verified", "rejected": "questionable"}
_DATE_MAP = {
    "consistent": "established_unverified",
    "corrected": "corrected",
    "precision_reduced": "precision_reduced",
    "disputed_documented": "disputed",
}
_CONTENT_MAP = {
    "confirmed": "confirmed",
    "rewritten": "rewritten",
    "flagged": "flagged",
}
_TYPE_MAP = {"confirmed": "reviewed", "corrected": "reviewed", "ambiguous": "ambiguous"}
_SOURCE_MAP = {
    "referenced": "referenced_only",
    "accessed": "accessed",
    "claim_assessed": "claim_attributed",
    "gaps_documented": "gaps_documented",
}


def _assessed(record: dict[str, Any] | None, field: str) -> str | None:
    if not record:
        return None
    value = (record.get("assessments") or {}).get(field)
    if value in (None, "unassessed"):
        return None
    return value


def ledger_row(
    event: dict[str, Any], record: dict[str, Any] | None = None
) -> dict[str, str]:
    slug = event["slug"]
    status = event.get("historical_status", "established")
    heuristic_content = _heuristic_content(event)

    if record and record.get("status"):
        review_status = record["status"]
    elif status == "disputed":
        review_status = "disputed"
    elif heuristic_content in {"title_only", "bio_intro", "geo_intro"}:
        review_status = "needs_source"
    else:
        review_status = "not_reviewed"

    identity = _assessed(record, "identity")
    date_a = _assessed(record, "date")
    content_a = _assessed(record, "content")
    type_a = _assessed(record, "type")
    source_a = _assessed(record, "sources")
    hstatus_a = _assessed(record, "historical_status")

    identity_status = (
        _IDENTITY_MAP.get(identity, identity)
        if identity
        else ("questionable" if heuristic_content in {"title_only", "bio_intro", "geo_intro"} else "unassessed")
    )
    date_status = _DATE_MAP.get(date_a, date_a) if date_a else _heuristic_date(event)
    if content_a in _CONTENT_MAP:
        content_status = _CONTENT_MAP[content_a]
    elif heuristic_content != "unreviewed":
        content_status = heuristic_content
    else:
        content_status = "unreviewed"
    type_status = _TYPE_MAP.get(type_a, "provisional") if type_a else "provisional"
    source_status = _SOURCE_MAP.get(source_a, "referenced_only") if source_a else _heuristic_source(event)
    historical_status = status if not hstatus_a else status

    notes: list[str] = []
    if record and record.get("notes"):
        notes.append(str(record["notes"]))
    for question in (record or {}).get("questions") or []:
        notes.append(f"open: {question}")
    if heuristic_content == "bio_intro":
        notes.append("summary is a biographical/dynasty introduction")
    elif heuristic_content == "geo_intro":
        notes.append("summary is a generic geography introduction")
    elif heuristic_content == "title_only":
        notes.append("summary identical to title")
    elif heuristic_content == "truncated":
        notes.append("summary lacks terminal punctuation")
    if date_a is None and (event.get("date") or {}).get("certainty") == "approximate":
        notes.append("approximate date not yet verified")

    return {
        "slug": slug,
        "review_status": review_status,
        "batch": str(era_batch(str(event.get("era", ""))) or ""),
        "identity_status": identity_status or "unassessed",
        "date_status": date_status or "unassessed",
        "content_status": content_status,
        "type_status": type_status,
        "source_status": source_status,
        "historical_status": historical_status,
        "reviewed_by": str((record or {}).get("reviewer") or ""),
        "reviewed_at": str((record or {}).get("reviewed_at") or ""),
        "notes": "; ".join(notes),
    }


def build_ledger(
    events: list[dict[str, Any]],
    records: dict[str, dict[str, Any]] | None = None,
) -> list[dict[str, str]]:
    records = records or {}
    return [ledger_row(event, records.get(event["slug"])) for event in events]


def write_ledger(rows: list[dict[str, str]], output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=LEDGER_FIELDS)
        writer.writeheader()
        writer.writerows(rows)


def _claim_counts(events: list[dict[str, Any]]) -> Counter:
    counts: Counter = Counter()
    for event in events:
        for citation in event.get("citations") or []:
            if isinstance(citation, dict):
                counts[citation.get("claim_status") or "unset"] += 1
    return counts


IMPORTANT_CLAIMS = ("date", "title", "summary", "type", "historical_status")
ASSESSED_CLAIM_STATUSES = {"supports", "partial", "contradicts", "cannot_assess"}


def _citation_claim_scope(citation: dict[str, Any]) -> list[str]:
    supports = citation.get("supports")
    if isinstance(supports, list) and supports:
        return [str(claim) for claim in supports]
    return ["unattributed"]


def _claim_assessment_counts(events: list[dict[str, Any]]) -> Counter:
    """Count individual claim assessments, not merely citations."""
    counts: Counter = Counter()
    for event in events:
        for citation in event.get("citations") or []:
            if not isinstance(citation, dict):
                continue
            status = citation.get("claim_status") or "unset"
            for _claim in _citation_claim_scope(citation):
                counts[status] += 1
    return counts


def _structured_claim_rollup(claim: dict[str, Any]) -> str:
    """Roll up independent assessments for one structured claim.

    A claim is conservative: partial support or contradiction is never hidden
    by a positive assessment from another source. ``cannot_assess`` documents
    an attempted assessment, so it counts as coverage but remains unresolved.
    """
    assessments = claim.get("assessments") or []
    if not assessments:
        return "unassessed"
    statuses = {
        assessment.get("status")
        for assessment in assessments
        if isinstance(assessment, dict)
    }
    if "supports" in statuses and "contradicts" in statuses:
        return "conflicting"
    if "contradicts" in statuses:
        return "contradicted"
    if "partial" in statuses:
        return "partially_supported"
    if "supports" in statuses:
        return "supported"
    return "cannot_assess"


def _structured_claim_metrics(
    events: list[dict[str, Any]],
) -> dict[str, Any]:
    claims_total = 0
    assessments_total = 0
    events_with_claims: list[str] = []
    events_all_claims_assessed: list[str] = []
    unresolved_claims: dict[str, list[str]] = {}
    claim_rollups: Counter = Counter()
    assessments_by_status: Counter = Counter()
    assessments_by_reviewer_type: Counter = Counter()
    assessments_missing_locator = 0
    category_rollups: dict[str, Counter] = {}

    for event in events:
        slug = str(event.get("slug", "?"))
        claims = event.get("claims") or []
        if not claims:
            continue
        events_with_claims.append(slug)
        event_unresolved: list[str] = []
        all_covered = True
        for claim in claims:
            if not isinstance(claim, dict):
                continue
            claims_total += 1
            claim_id = str(claim.get("id", "?"))
            assessments = [
                assessment
                for assessment in (claim.get("assessments") or [])
                if isinstance(assessment, dict)
            ]
            if not assessments:
                all_covered = False
            assessments_total += len(assessments)
            for assessment in assessments:
                assessments_by_status[assessment.get("status") or "unset"] += 1
                assessments_by_reviewer_type[assessment.get("reviewer_type") or "unset"] += 1
                if not assessment.get("locator"):
                    assessments_missing_locator += 1
            rollup = _structured_claim_rollup(claim)
            claim_rollups[rollup] += 1
            category = str(claim.get("category", "uncategorised"))
            category_rollups.setdefault(category, Counter())[rollup] += 1
            if rollup != "supported":
                event_unresolved.append(f"{claim_id}: {rollup}")
        if all_covered:
            events_all_claims_assessed.append(slug)
        if event_unresolved:
            unresolved_claims[slug] = event_unresolved

    return {
        "events_with_structured_claims": sorted(events_with_claims),
        "events_with_structured_claims_count": len(events_with_claims),
        "structured_claims_total": claims_total,
        "structured_claim_assessments_total": assessments_total,
        "structured_claims_assessed": sum(
            count
            for status, count in claim_rollups.items()
            if status != "unassessed"
        ),
        "structured_claims_supported": claim_rollups.get("supported", 0),
        "structured_claims_partially_supported": claim_rollups.get(
            "partially_supported", 0
        ),
        "structured_claims_contradicted": claim_rollups.get("contradicted", 0),
        "structured_claims_conflicting": claim_rollups.get("conflicting", 0),
        "structured_claims_cannot_assess": claim_rollups.get("cannot_assess", 0),
        "structured_claims_unassessed": claim_rollups.get("unassessed", 0),
        # Conservative unresolved definition: anything not cleanly supported.
        "structured_claims_unresolved": claims_total
        - claim_rollups.get("supported", 0),
        "structured_claim_assessments_supported": assessments_by_status.get(
            "supports", 0
        ),
        "structured_claim_assessments_partial": assessments_by_status.get(
            "partial", 0
        ),
        "structured_claim_assessments_contradicted": assessments_by_status.get(
            "contradicts", 0
        ),
        "structured_claim_assessments_cannot_assess": assessments_by_status.get(
            "cannot_assess", 0
        ),
        "structured_claim_assessments_human": assessments_by_reviewer_type.get(
            "human", 0
        ),
        "structured_claim_assessments_automated": assessments_by_reviewer_type.get(
            "automated", 0
        ),
        "structured_claim_assessments_missing_locator": assessments_missing_locator,
        "events_all_structured_claims_assessed": sorted(events_all_claims_assessed),
        "events_all_structured_claims_assessed_count": len(
            events_all_claims_assessed
        ),
        "events_unresolved_structured_claims": dict(sorted(unresolved_claims.items())),
        "events_unresolved_structured_claims_count": len(unresolved_claims),
        "structured_claim_rollup_by_category": {
            category: dict(counter)
            for category, counter in sorted(category_rollups.items())
        },
    }


def evidence_report(
    events: list[dict[str, Any]],
    sources: list[dict[str, Any]] | None = None,
) -> dict[str, Any]:
    """Research-coverage and evidentiary-confidence metrics.

    The legacy citation metrics below preserve the broad Phase 5 citation
    model. Structured-claim metrics are the primary Phase 6 evidence trail:
    they distinguish coverage (an assessment exists) from confidence (the
    claim is cleanly supported). ``events_important_claims_assessed`` is an
    evidence-coverage metric, not proof of historical truth or full review.
    """
    citations_total = 0
    citations_assessed = 0
    events_with_citations: list[str] = []
    events_with_assessed_citations: list[str] = []
    unresolved: dict[str, list[str]] = {}
    fully_covered: list[str] = []
    outcomes_by_claim: dict[str, Counter] = {
        claim: Counter() for claim in IMPORTANT_CLAIMS
    }

    for event in events:
        slug = str(event.get("slug", "?"))
        required = list(IMPORTANT_CLAIMS)
        if event.get("context"):
            required.append("context")
        assessed_claims: set[str] = set()
        has_citation = False
        has_assessed_citation = False
        for citation in event.get("citations") or []:
            if not isinstance(citation, dict):
                continue
            has_citation = True
            citations_total += 1
            status = citation.get("claim_status") or "unset"
            if status in ASSESSED_CLAIM_STATUSES:
                has_assessed_citation = True
                citations_assessed += 1
            for claim in _citation_claim_scope(citation):
                if claim in outcomes_by_claim:
                    outcomes_by_claim[claim][status] += 1
                if status in ASSESSED_CLAIM_STATUSES:
                    assessed_claims.add(claim)
        if has_citation:
            events_with_citations.append(slug)
        if has_assessed_citation:
            events_with_assessed_citations.append(slug)
        missing = [claim for claim in required if claim not in assessed_claims]
        if missing:
            unresolved[slug] = missing
        else:
            fully_covered.append(slug)

    source_counts = Counter(
        source.get("verification", "pending")
        for source in sources or []
        if isinstance(source, dict)
    )
    claim_counts = _claim_assessment_counts(events)
    report = {
        "sources_discovered": source_counts.get("discovered", 0),
        "sources_metadata_verified": source_counts.get("metadata_verified", 0),
        "sources_content_accessed": source_counts.get("content_accessed", 0),
        "sources_unverifiable": source_counts.get("unverifiable", 0),
        "citations_total": citations_total,
        "citations_assessed": citations_assessed,
        "events_with_evidence_records": sorted(events_with_citations),
        "events_with_evidence_records_count": len(events_with_citations),
        "events_with_assessed_citations": sorted(events_with_assessed_citations),
        "events_with_assessed_citations_count": len(events_with_assessed_citations),
        # Legacy broad-citation outcomes. These count claim/category instances
        # and must not be compared directly with structured factual claims.
        "legacy_claim_instances_referenced": claim_counts.get("referenced", 0),
        "legacy_claim_instances_accessed": claim_counts.get("accessed", 0),
        "legacy_claim_instances_supported": claim_counts.get("supports", 0),
        "legacy_claim_instances_partial": claim_counts.get("partial", 0),
        "legacy_claim_instances_contradicted": claim_counts.get("contradicts", 0),
        "legacy_claim_instances_cannot_assess": claim_counts.get("cannot_assess", 0),
        "legacy_claim_instances_unset": claim_counts.get("unset", 0),
        # Backward-compatible aliases retained for existing consumers.
        "claims_referenced": claim_counts.get("referenced", 0),
        "claims_accessed": claim_counts.get("accessed", 0),
        "claims_supported": claim_counts.get("supports", 0),
        "claims_partial": claim_counts.get("partial", 0),
        "claims_contradicted": claim_counts.get("contradicts", 0),
        "claims_cannot_assess": claim_counts.get("cannot_assess", 0),
        "claims_unset": claim_counts.get("unset", 0),
        "claim_outcomes": {
            claim: dict(counter) for claim, counter in outcomes_by_claim.items()
        },
        "events_important_claims_assessed": sorted(fully_covered),
        "events_important_claims_assessed_count": len(fully_covered),
        "events_unresolved_evidence_gaps": dict(sorted(unresolved.items())),
        "events_unresolved_evidence_gaps_count": len(unresolved),
    }
    report.update(_structured_claim_metrics(events))
    return report


def review_report(
    events: list[dict[str, Any]],
    rows: list[dict[str, str]],
    sources: list[dict[str, Any]] | None = None,
    records: dict[str, dict[str, Any]] | None = None,
) -> dict[str, Any]:
    report: dict[str, Any] = {
        "total_events": len(events),
        "review_status": dict(Counter(r["review_status"] for r in rows)),
        "date_status": dict(Counter(r["date_status"] for r in rows)),
        "content_status": dict(Counter(r["content_status"] for r in rows)),
        "type_status": dict(Counter(r["type_status"] for r in rows)),
        "source_status": dict(Counter(r["source_status"] for r in rows)),
        "historical_status": dict(Counter(r["historical_status"] for r in rows)),
        "event_types": dict(Counter(e.get("type", "?") for e in events)),
        "batches": dict(Counter(r["batch"] or "unassigned" for r in rows)),
        "citation_claim_status": dict(_claim_counts(events)),
        "events_without_citations": sorted(
            e["slug"] for e in events if not e.get("citations")
        ),
    }

    if sources is not None:
        report["source_verification"] = dict(
            Counter(s.get("verification", "pending") for s in sources)
        )
        cited: set[str] = set()
        for event in events:
            for citation in event.get("citations") or []:
                if isinstance(citation, dict) and isinstance(citation.get("source"), str):
                    cited.add(citation["source"])
            for claim in event.get("claims") or []:
                if not isinstance(claim, dict):
                    continue
                for assessment in claim.get("assessments") or []:
                    if isinstance(assessment, dict) and isinstance(assessment.get("source"), str):
                        cited.add(assessment["source"])
        report["uncited_sources"] = sorted(
            s.get("id", "?") for s in sources if s.get("id") not in cited
        )

    report["evidence"] = evidence_report(events, sources)

    if records is not None:
        events_by_slug = {event.get("slug"): event for event in events}
        research_batches: dict[str, Any] = {}
        grouped: dict[int, list[str]] = {}
        for slug, record in records.items():
            research_batch = record.get("research_batch")
            if isinstance(research_batch, int) and slug in events_by_slug:
                grouped.setdefault(research_batch, []).append(slug)
        for batch, slugs in sorted(grouped.items()):
            batch_events = [events_by_slug[slug] for slug in sorted(slugs)]
            research_batches[str(batch)] = {
                "events": sorted(slugs),
                "events_count": len(slugs),
                "evidence": evidence_report(batch_events, sources),
            }
        report["research_batches"] = research_batches

    # Remaining work, grouped by problem type.
    remaining: dict[str, list[str]] = {}
    for row in rows:
        slug = row["slug"]
        if row["review_status"] in {"not_reviewed", "needs_source"}:
            problem = row["content_status"] if row["content_status"] != "unreviewed" else "unreviewed"
            remaining.setdefault(problem, []).append(slug)
        if row["date_status"] in {"approximate_unverified", "established_unverified"}:
            remaining.setdefault("unverified_dates", []).append(slug)
        if row["source_status"] in {"missing", "referenced_only"}:
            remaining.setdefault("insufficient_sources", []).append(slug)
        if row["type_status"] == "provisional":
            remaining.setdefault("provisional_types", []).append(slug)
    report["remaining_work"] = {k: sorted(v) for k, v in remaining.items()}
    return report
