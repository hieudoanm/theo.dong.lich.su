"""Deterministic migration from schema_version 2 to schema_version 3.

Converts the flat ``year``/``month``/``date_label``/``sources`` model into
the structured ``date``/``citations``/``sources``-registry model. The
migration never invents dates, months, or source metadata: months that
only existed to satisfy the v2 shared-year ordering rule are preserved
as data but marked ``certainty: approximate``.
"""

from __future__ import annotations

import re
from typing import Any
from urllib.parse import urlparse

SCHEMA_VERSION_V3 = 3

PRECISION_ORDER = ("day", "month", "year", "decade", "century", "range", "unknown")

EVENT_TYPES = {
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

HISTORICAL_STATUSES = {"established", "disputed", "traditional", "uncertain"}
DATE_CERTAINTIES = {"established", "approximate", "disputed", "traditional", "uncertain"}
CALENDARS = {"gregorian", "lunar", "traditional"}
SOURCE_TYPES = {"primary", "secondary", "reference", "archival", "academic", "other"}
VERIFICATION_STATES = {"pending", "partial", "verified"}
CITATION_SUPPORTS = {
    "date",
    "title",
    "summary",
    "context",
    "type",
    "historical_status",
}

ENCYCLOPEDIA_HOSTS = {
    "en.wikipedia.org",
    "vi.wikipedia.org",
    "britannica.com",
    "www.britannica.com",
}

# Events resting on legendary/traditional chronology (Văn Lang, Âu Lạc).
# Archaeological cultures in the same era get ``approximate`` instead.
TRADITIONAL_SLUGS = {"vn-van-lang-2879", "vn-au-lac-257"}
TRADITIONAL_NOTE = (
    "Niên đại truyền thuyết; chưa có chứng cứ khảo cổ xác nhận."
)
# Eras whose dates are scholarly/archaeological estimates rather than
# documentary chronology.
APPROXIMATE_CERTAINTY_ERAS = {"van-lang-au-lac", "tien-su"}

# Events whose month is independently documented (textbook dates), even
# though they share a year with other events. Everything else on a
# multi-event year stays ``approximate`` — the v2 months there existed
# for ordering and cannot be verified post-hoc.
ESTABLISHED_MONTH_SLUGS = {
    "vn-japanese-coup-1945",          # đảo chính 9/3/1945
    "vn-august-revolution-1945",      # Cách mạng tháng Tám
    "vn-independence-declaration-1945",  # Tuyên ngôn 2/9/1945
    "vn-treaty-saigon-1862",          # Hiệp ước Sài Gòn 5/6/1862
    "vn-dien-bien-phu-1954",          # kết thúc 7/5/1954
    "vn-geneva-accords-1954",         # hội nghị 8–21/7/1954
    "vn-hanoi-liberated-1954",        # giải phóng 10/10/1954
    "vn-gulf-of-tonkin-1964",         # sự kiện vịnh Bắc Bộ 8/1964
    "vn-tet-offensive-1968",          # Tết Mậu Thân 1/1968
    "vn-fall-of-saigon-1975",         # 30/4/1975
}

# Events with documented date disputes (Phase 1 audit findings).
DISPUTED_OVERRIDES = {
    "vn-nguyen-anh-xung-vuong-1780": (
        "Nguồn niên biểu ghi 1777; các tài liệu khác ghi tháng 1/1780. "
        "Năm 1780 được giữ làm ngày chuẩn với mức chắc chắn tranh cãi."
    ),
}

_MONTH_RULES: tuple[tuple[str, str], ...] = (
    ("chiến dịch", "military_campaign"),
    ("trận ", "battle"),
    ("chiến thắng", "battle"),
    ("đại thắng", "battle"),
    ("thắng trận", "battle"),
    ("vây hãm", "battle"),
    ("phản công", "battle"),
    ("tiêu diệt", "battle"),
    ("đánh chiếm", "battle"),
    ("khởi nghĩa", "revolt"),
    ("khởi binh", "revolt"),
    ("nổi dậy", "revolt"),
    ("chiến tranh", "military_campaign"),
    ("hòa ước", "treaty"),
    ("hiệp định", "treaty"),
    ("điều ước", "treaty"),
    ("hiệp thương", "diplomatic_event"),
    ("ngoại giao", "diplomatic_event"),
    ("sứ giả", "diplomatic_event"),
    ("liên minh", "diplomatic_event"),
    ("luật", "law"),
    ("bộ luật", "law"),
    ("hình luật", "law"),
    ("văn hóa", "cultural_event"),
    ("âm nhạc", "cultural_event"),
    ("văn học", "cultural_event"),
    ("kiến trúc", "cultural_event"),
    ("chùa", "cultural_event"),
    ("đền", "cultural_event"),
    ("hội họa", "cultural_event"),
    ("khoa học", "scientific_event"),
    ("phát minh", "scientific_event"),
    ("vắc xin", "scientific_event"),
    ("thuốc", "scientific_event"),
    ("kinh tế", "economic_event"),
    ("thương mại", "economic_event"),
    ("tiền tệ", "economic_event"),
    ("thuế", "economic_event"),
    ("bão", "disaster"),
    ("lũ", "disaster"),
    ("động đất", "disaster"),
    ("dịch bệnh", "disaster"),
    ("u23", "sports_event"),
    ("sea games", "sports_event"),
    ("asiad", "sports_event"),
    ("olympic", "sports_event"),
    ("aff cup", "sports_event"),
    ("world cup", "sports_event"),
    ("đại dịch", "disaster"),
    ("nạn đói", "disaster"),
    ("nhà nước", "political_change"),
    ("vương quốc", "political_change"),
    ("sách", "cultural_event"),
    ("tái bản", "cultural_event"),
    ("xuất bản", "cultural_event"),
    ("cách mạng", "political_change"),
    ("độc lập", "political_change"),
    ("bầu cử", "political_change"),
    ("tổng tuyển", "political_change"),
    ("xưng vương", "dynastic_transition"),
    ("lên ngôi", "dynastic_transition"),
    ("băng hà", "dynastic_transition"),
    ("qua đời", "dynastic_transition"),
    ("phế truất", "dynastic_transition"),
    ("sáp nhập", "administrative_change"),
    ("thành lập", "administrative_change"),
    ("phong trào", "social_movement"),
    ("biểu tình", "social_movement"),
    ("đình công", "social_movement"),
)


def slugify_source(url: str, index: int) -> str:
    """Deterministic source id: ``src-<host-slug>-<nnn>``.

    The numeric suffix is the first-seen order, so ids are stable for a
    given input file without encoding URL paths into the identifier.
    """
    host = urlparse(url).netloc.removeprefix("www.")
    host_slug = re.sub(r"[^a-z0-9]+", "-", host.lower()).strip("-")
    return f"src-{host_slug}-{index:03d}"


def classify_event_type(event: dict[str, Any]) -> str:
    """Best-effort event type from title + tags; ``other`` when unsure."""
    text = f"{event.get('title', '')} {' '.join(event.get('tags') or [])}".lower()
    for needle, event_type in _MONTH_RULES:
        if needle in text:
            return event_type
    tags = set(event.get("tags") or [])
    if "war" in tags:
        return "military_campaign"
    if "politics" in tags:
        return "political_change"
    if "culture" in tags:
        return "cultural_event"
    if "science" in tags:
        return "scientific_event"
    if "technology" in tags or "space" in tags:
        return "scientific_event"
    return "other"


def migrate_date(event: dict[str, Any], year_groups: dict[int, int]) -> dict[str, Any]:
    """Convert flat year/month/date_label into the structured date model."""
    year = event["year"]
    month = event.get("month")
    date_label = event.get("date_label", "")

    start: dict[str, Any] = {"year": year}
    if month is not None:
        start["month"] = month

    certainty = "established"
    # Months on multi-event years existed mainly for v2 ordering; keep the
    # value but mark it approximate unless it is the only event that year
    # or the month is independently documented.
    if (
        month is not None
        and year_groups.get(year, 0) > 1
        and event["slug"] not in ESTABLISHED_MONTH_SLUGS
    ):
        certainty = "approximate"

    display = date_label.strip() or f"năm {year}"
    return {
        "start": start,
        "end": None,
        "precision": "month" if month is not None else "year",
        "certainty": certainty,
        "calendar": "gregorian",
        "display": display,
    }


def migrate_sources(
    events: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], list[dict[str, list[str]]]]:
    """Build the source registry and per-event citation lists.

    Returns ``(registry, citations_by_slug)``. URLs are preserved verbatim;
    no titles, authors, or locators are fabricated.
    """
    registry: list[dict[str, Any]] = []
    id_by_url: dict[str, str] = {}
    citations_by_slug: dict[str, list[dict[str, Any]]] = {}
    next_index = 1

    for event in events:
        citations = []
        seen: set[str] = set()
        for url in event.get("sources") or []:
            if url not in id_by_url:
                source_id = slugify_source(url, next_index)
                next_index += 1
                host = urlparse(url).netloc.removeprefix("www.")
                source: dict[str, Any] = {
                    "id": source_id,
                    "url": url,
                    "verification": "pending",
                }
                if host in ENCYCLOPEDIA_HOSTS:
                    source["source_type"] = "reference"
                    lang = "vi" if "vi.wikipedia" in host else "en" if "en.wikipedia" in host else None
                    if lang:
                        source["language"] = lang
                registry.append(source)
                id_by_url[url] = source_id
            source_id = id_by_url[url]
            if source_id not in seen:
                seen.add(source_id)
                citations.append({"source": source_id})
        citations_by_slug[event["slug"]] = citations

    return registry, citations_by_slug


def migrate_bundle(bundle: dict[str, Any]) -> tuple[dict[str, Any], dict[str, Any]]:
    """Convert a v2 bundle to v3. Returns ``(bundle_v3, report)``."""
    if bundle.get("schema_version") == SCHEMA_VERSION_V3:
        raise ValueError("bundle is already schema_version 3")

    events = bundle["events"]
    year_groups: dict[int, int] = {}
    for event in events:
        year_groups[event["year"]] = year_groups.get(event["year"], 0) + 1

    registry, citations_by_slug = migrate_sources(events)

    migrated_events: list[dict[str, Any]] = []
    type_counts: dict[str, int] = {}
    review: list[str] = []

    for event in events:
        slug = event["slug"]
        new_event: dict[str, Any] = {
            "slug": slug,
            "title": event["title"],
            "era": event["era"],
            "type": classify_event_type(event),
            "historical_status": "established",
            "date": migrate_date(event, year_groups),
            "summary": event["summary"],
            "tags": event["tags"],
            "citations": citations_by_slug.get(slug, []),
            "wiki": event["wiki"],
            "difficulty": event["difficulty"],
        }
        type_counts[new_event["type"]] = type_counts.get(new_event["type"], 0) + 1

        era = event["era"]
        if slug in TRADITIONAL_SLUGS:
            new_event["historical_status"] = "traditional"
            new_event["status_note"] = TRADITIONAL_NOTE
            new_event["date"]["certainty"] = "traditional"
        elif era in APPROXIMATE_CERTAINTY_ERAS:
            new_event["date"]["certainty"] = "approximate"

        if slug in DISPUTED_OVERRIDES:
            new_event["historical_status"] = "disputed"
            new_event["status_note"] = DISPUTED_OVERRIDES[slug]
            new_event["date"]["certainty"] = "disputed"

        if new_event["type"] == "other":
            review.append(f"{slug}: type fell back to 'other'")
        migrated_events.append(new_event)

    bundle_v3 = {
        "schema_version": SCHEMA_VERSION_V3,
        "sources": registry,
        "eras": bundle["eras"],
        "events": migrated_events,
    }

    report = {
        "events": len(migrated_events),
        "sources": len(registry),
        "type_counts": type_counts,
        "months_marked_approximate": sum(
            1
            for event, old in zip(migrated_events, events)
            if old.get("month") is not None
            and event["date"]["certainty"] == "approximate"
        ),
        "traditional": sum(
            1 for e in migrated_events if e["historical_status"] == "traditional"
        ),
        "disputed": sum(
            1 for e in migrated_events if e["historical_status"] == "disputed"
        ),
        "review": review,
    }
    return bundle_v3, report
