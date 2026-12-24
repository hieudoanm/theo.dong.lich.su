"""Phase 3 review ledger — per-event editorial status classification.

Generates ``docs/data-quality/phase-3-review-ledger.csv`` and summary
reports. Statuses describe *editorial workflow progress*, never historical
truth: an event marked ``content_reviewed`` had its description rewritten
by a reviewer; it is not thereby historically verified.
"""

from __future__ import annotations

import csv
import re
from pathlib import Path
from typing import Any

REVIEWED_AT = "2025-12-24"
REVIEWED_BY = "devin-phase3"

# Events whose summaries/types were corrected in the Phase 3 batch.
CONTENT_REVIEWED_SLUGS = {
    "vn-co-loa-citadel-257",
    "vn-au-lac-257",
    "vn-ly-nam-de-544",
    "vn-ly-bon-emperor-544",
    "vn-trieu-quang-phuc-548",
    "vn-dinh-bo-linh-968",
    "vn-dai-co-viet-968",
    "vn-le-hoan-980",
    "vn-ly-thanh-tong-1054",
    "vn-tran-thai-tong-1225",
    "vn-tran-dynasty-1226",
    "vn-ho-quy-ly-1400",
    "vn-le-thanh-tong-1460",
    "vn-trinh-nguyen-war-1627",
    "vn-gia-long-unify-1802",
    "vn-hue-citadel-1804",
    "vn-gia-long-code-1815",
    "vn-duy-tan-hoi-1904",
    "vn-u23-asian-cup-2018",
    "vn-seagames-31-2022",
    "vn-an-duong-vuong-thon-tinh-van-lang-thanh-lap-quoc-gia-au-207",
    "vn-trieu-da-xam-luoc-nuoc-au-lac-sap-nhap-vao-quoc-gia-nam-179",
    "vn-tcn-ong-danh-bai-an-duong-vuong-va-sap-nhap-au-lac-vao-179",
    "vn-khoi-nghia-luong-long-178",
    "vn-luu-du-ep-tan-cung-de-nhuong-ngoi-lap-ra-nha-luu-tong-420",
    "vn-tieu-dien-phe-truat-tieu-bao-dung-thanh-lap-nha-luong-502",
}

LEDGER_FIELDS = [
    "slug",
    "review_status",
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


def _date_status(event: dict[str, Any]) -> str:
    certainty = (event.get("date") or {}).get("certainty", "established")
    return {
        "established": "established_unverified",
        "approximate": "approximate_unverified",
        "disputed": "disputed",
        "traditional": "traditional",
        "uncertain": "uncertain",
    }.get(certainty, "unassessed")


def _content_status(event: dict[str, Any]) -> str:
    summary = str(event.get("summary", "")).strip()
    title = str(event.get("title", "")).strip()
    if summary == title:
        return "thin"
    if _BIO_RE.match(summary):
        return "bio_intro"
    if summary and not re.search(r"[.!?…][\"'”’]?$", summary):
        return "truncated"
    return "unreviewed"


def _source_status(event: dict[str, Any]) -> str:
    citations = event.get("citations") or []
    if not citations:
        return "missing"
    if any(c.get("supports") or c.get("claim_status") == "supports" for c in citations if isinstance(c, dict)):
        return "claim_attributed"
    return "referenced_only"


def ledger_row(event: dict[str, Any]) -> dict[str, str]:
    slug = event["slug"]
    reviewed = slug in CONTENT_REVIEWED_SLUGS
    status = event.get("historical_status", "established")

    if status == "disputed":
        review_status = "disputed"
    elif reviewed:
        review_status = "content_reviewed"
    elif _content_status(event) in {"thin", "bio_intro"}:
        review_status = "needs_source"
    else:
        review_status = "not_reviewed"

    notes = []
    if reviewed:
        notes.append("Phase 3 batch: summary rewritten event-specific; type reviewed")
    if status == "disputed":
        notes.append("Historical dispute documented in status_note")
    content = _content_status(event)
    if content == "bio_intro" and not reviewed:
        notes.append("Summary is a biographical/dynasty introduction, not event-specific")
    elif content == "thin":
        notes.append("Summary identical to title")
    elif content == "truncated":
        notes.append("Summary lacks terminal punctuation")

    return {
        "slug": slug,
        "review_status": review_status,
        "identity_status": "questionable" if content in {"thin", "bio_intro"} and not reviewed else "unassessed",
        "date_status": _date_status(event),
        "content_status": "rewritten" if reviewed else content,
        "type_status": "reviewed" if reviewed else "provisional",
        "source_status": _source_status(event),
        "historical_status": status,
        "reviewed_by": REVIEWED_BY if reviewed or status == "disputed" else "",
        "reviewed_at": REVIEWED_AT if reviewed or status == "disputed" else "",
        "notes": "; ".join(notes),
    }


def build_ledger(events: list[dict[str, Any]]) -> list[dict[str, str]]:
    return [ledger_row(event) for event in events]


def write_ledger(rows: list[dict[str, str]], output: Path) -> None:
    output.parent.mkdir(parents=True, exist_ok=True)
    with output.open("w", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=LEDGER_FIELDS)
        writer.writeheader()
        writer.writerows(rows)


def review_report(events: list[dict[str, Any]], rows: list[dict[str, str]]) -> dict[str, Any]:
    from collections import Counter

    return {
        "total_events": len(events),
        "review_status": dict(Counter(r["review_status"] for r in rows)),
        "date_status": dict(Counter(r["date_status"] for r in rows)),
        "content_status": dict(Counter(r["content_status"] for r in rows)),
        "type_status": dict(Counter(r["type_status"] for r in rows)),
        "source_status": dict(Counter(r["source_status"] for r in rows)),
        "historical_status": dict(Counter(r["historical_status"] for r in rows)),
        "event_types": dict(Counter(e.get("type", "?") for e in events)),
    }
