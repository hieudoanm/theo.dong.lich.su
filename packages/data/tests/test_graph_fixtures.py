"""Shared synthetic graph fixtures for Phase 8 tests."""

from __future__ import annotations

import copy
from typing import Any


def source_accessed() -> dict[str, Any]:
    return {
        "id": "src-accessed",
        "url": "https://example.com/accessed",
        "title": "Nguồn đã truy cập",
        "publisher": "Viện thử nghiệm",
        "year": 2024,
        "source_type": "academic",
        "language": "vi",
        "verification": "content_accessed",
    }


def source_pending() -> dict[str, Any]:
    return {
        "id": "src-pending",
        "url": "https://example.com/pending",
        "title": "Nguồn chưa kiểm chứng",
        "publisher": "Viện thử nghiệm",
        "source_type": "reference",
        "language": "vi",
        "verification": "pending",
    }


def canonical_event() -> dict[str, Any]:
    return {
        "slug": "vn-test-event",
        "title": "Chiến dịch thử nghiệm",
        "era": "test-era",
        "type": "battle",
        "historical_status": "established",
        "date": {
            "start": {"year": 1968, "month": 1, "day": 21},
            "end": {"year": 1968, "month": 4, "day": 8},
            "precision": "range",
            "certainty": "established",
            "calendar": "gregorian",
            "display": "21 tháng 1 – 8 tháng 4 năm 1968",
        },
        "summary": "Sự kiện tổng hợp phục vụ kiểm thử đồ thị.",
        "tags": ["war"],
        "wiki": "https://example.com/wiki",
        "difficulty": 3,
        "claims": [
            {
                "id": "principal-actions",
                "category": "actions",
                "text": "Các bên tham chiến trong sự kiện thử nghiệm.",
                "assessments": [
                    {
                        "source": "src-accessed",
                        "status": "supports",
                        "reviewer": "automated-test",
                        "reviewer_type": "automated",
                        "assessed_at": "2026-12-25",
                        "locator": "phần thử nghiệm",
                    }
                ],
            },
            {
                "id": "outcome",
                "category": "outcome",
                "text": "Kết quả sự kiện thử nghiệm.",
                "assessments": [],
            },
        ],
    }


def event_bundle() -> dict[str, Any]:
    return {
        "schema_version": 3,
        "sources": [source_accessed(), source_pending()],
        "eras": [
            {
                "slug": "test-era",
                "title": "Thời đại thử nghiệm",
                "start_year": 1900,
                "end_year": 2000,
                "summary": "Kỷ nguyên thử nghiệm.",
            }
        ],
        "events": [canonical_event()],
    }


def valid_time() -> dict[str, Any]:
    return {
        "start": {"year": 1968, "month": 1, "day": 21},
        "end": {"year": 1968, "month": 4, "day": 8},
        "precision": "day",
        "certainty": "established",
        "calendar": "gregorian",
    }


def evidence(**overrides: Any) -> dict[str, Any]:
    item = {
        "event_slug": "vn-test-event",
        "source_id": "src-accessed",
        "assessment_status": "supports",
        "claim_id": "principal-actions",
        "evidence_mode": "claim_linked",
        "locator": "phần thử nghiệm",
        "reviewer": "automated-test",
        "reviewer_type": "automated",
        "assessed_at": "2026-12-25",
    }
    item.update(overrides)
    return item


def direct_evidence(**overrides: Any) -> dict[str, Any]:
    item = evidence()
    item.pop("claim_id", None)
    item["evidence_mode"] = "direct_source"
    item.setdefault("note", "Đoạn nguồn nêu trực tiếp nội dung quan hệ thử nghiệm.")
    item.update(overrides)
    return item


def valid_graph() -> dict[str, Any]:
    return {
        "schema_version": "knowledge-graph/v1",
        "graph_id": "test-graph",
        "entities": [
            {
                "id": "person-a",
                "type": "person",
                "name": "Nguyễn Văn A",
                "name_variants": ["Nguyễn A"],
                "description": "Nhân vật thử nghiệm.",
                "identity_status": "approved",
            },
            {
                "id": "organization-a",
                "type": "organization",
                "name": "Lực lượng A",
                "name_variants": [],
                "identity_status": "approved",
            },
            {
                "id": "place-a",
                "type": "place",
                "name": "Địa điểm A",
                "name_variants": [],
                "identity_status": "approved",
            },
            {
                "id": "event-test",
                "type": "event",
                "name": "Chiến dịch thử nghiệm",
                "name_variants": [],
                "identity_status": "approved",
                "event_slug": "vn-test-event",
            },
        ],
        "relationships": [
            {
                "id": "rel-person-participated",
                "source": "person-a",
                "type": "participated_in",
                "target": "event-test",
                "valid_time": None,
                "evidence": [evidence()],
                "status": "supported",
                "notes": "Nhân vật tham gia sự kiện.",
            },
            {
                "id": "rel-event-place",
                "source": "event-test",
                "type": "occurred_at",
                "target": "place-a",
                "valid_time": None,
                "evidence": [evidence()],
                "status": "supported",
                "notes": "Sự kiện xảy ra tại địa điểm.",
            },
            {
                "id": "rel-person-commanded",
                "source": "person-a",
                "type": "commanded",
                "target": "organization-a",
                "valid_time": valid_time(),
                "evidence": [evidence()],
                "status": "supported",
                "notes": "Nhân vật chỉ huy lực lượng trong phạm vi sự kiện.",
            },
        ],
    }


def graph_copy() -> dict[str, Any]:
    return copy.deepcopy(valid_graph())


def bundle_copy() -> dict[str, Any]:
    return copy.deepcopy(event_bundle())
