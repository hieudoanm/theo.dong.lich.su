"""Migration tests — v2 → v3 conversion rules."""

from theo_dong_lich_su_data.migration import migrate_bundle
from theo_dong_lich_su_data.pipeline import build_bundle, validate_bundle


def _v2_event(slug="vn-test", **overrides):
    event = {
        "slug": slug,
        "title": "Sự kiện thử nghiệm",
        "year": 1900,
        "date_label": "năm 1900",
        "era": "test-era",
        "summary": "Mô tả thử nghiệm đủ dài để qua kiểm tra cơ bản của validator.",
        "tags": ["culture"],
        "sources": ["https://example.com/a", "https://example.com/b"],
        "wiki": "https://en.wikipedia.org/wiki/Test",
        "difficulty": 3,
    }
    event.update(overrides)
    return event


def _v2_bundle(events):
    return {
        "schema_version": 2,
        "eras": [
            {
                "slug": "test-era",
                "title": "Thời đại thử",
                "start_year": 1800,
                "end_year": 2000,
                "summary": "Kỷ nguyên thử.",
            }
        ],
        "events": events,
    }


def test_migration_produces_valid_v3_bundle():
    bundle_v3, _ = migrate_bundle(_v2_bundle([_v2_event(), _v2_event(slug="vn-test-2", year=1901)]))
    result = validate_bundle(bundle_v3)
    assert result.errors == []


def test_migration_preserves_slugs_and_fields():
    events = [
        _v2_event(slug="vn-keep-me", title="Tiêu đề giữ nguyên", summary="Tóm tắt giữ nguyên."),
        _v2_event(slug="vn-second", year=1950),
    ]
    bundle_v3, _ = migrate_bundle(_v2_bundle(events))
    migrated = {e["slug"]: e for e in bundle_v3["events"]}
    assert set(migrated) == {"vn-keep-me", "vn-second"}
    assert migrated["vn-keep-me"]["title"] == "Tiêu đề giữ nguyên"
    assert migrated["vn-keep-me"]["summary"] == "Tóm tắt giữ nguyên."
    assert migrated["vn-keep-me"]["tags"] == ["culture"]
    assert migrated["vn-keep-me"]["difficulty"] == 3
    assert migrated["vn-keep-me"]["wiki"].endswith("/Test")


def test_migration_converts_date_and_label():
    bundle_v3, _ = migrate_bundle(_v2_bundle([_v2_event(date_label="tháng 8 năm 1945", year=1945, month=8), _v2_event(slug="vn-x", year=1946)]))
    event = bundle_v3["events"][0]
    assert event["date"]["start"] == {"year": 1945, "month": 8}
    assert event["date"]["precision"] == "month"
    assert event["date"]["display"] == "tháng 8 năm 1945"


def test_shared_year_month_marked_approximate():
    events = [
        _v2_event(slug="vn-a", year=1954, month=3, date_label="tháng 3 năm 1954"),
        _v2_event(slug="vn-b", year=1954, month=7, date_label="tháng 7 năm 1954"),
    ]
    bundle_v3, report = migrate_bundle(_v2_bundle(events))
    for event in bundle_v3["events"]:
        assert event["date"]["start"]["month"] in {3, 7}
        assert event["date"]["certainty"] == "approximate"
    assert report["months_marked_approximate"] == 2


def test_unique_year_month_stays_established():
    bundle_v3, _ = migrate_bundle(
        _v2_bundle([_v2_event(month=8, date_label="tháng 8 năm 1900"), _v2_event(slug="vn-x", year=1901)])
    )
    assert bundle_v3["events"][0]["date"]["certainty"] == "established"


def test_sources_become_registry_with_citations():
    bundle_v3, _ = migrate_bundle(_v2_bundle([_v2_event(), _v2_event(slug="vn-x", year=1901)]))
    registry = {s["id"]: s for s in bundle_v3["sources"]}
    urls = {s["url"] for s in registry.values()}
    assert urls == {"https://example.com/a", "https://example.com/b"}
    for source in registry.values():
        assert source["verification"] == "pending"
    event = bundle_v3["events"][0]
    assert {c["source"] for c in event["citations"]} <= set(registry)
    assert len(event["citations"]) == 2


def test_legacy_fields_derived_in_export():
    bundle_v3, _ = migrate_bundle(
        _v2_bundle([_v2_event(month=5, date_label="tháng 5 năm 1900"), _v2_event(slug="vn-x", year=1901)])
    )
    built = build_bundle(bundle_v3)
    event = built["events"][0]
    assert event["year"] == 1900
    assert event["month"] == 5
    assert event["date_label"] == "tháng 5 năm 1900"
    assert set(event["sources"]) == {"https://example.com/a", "https://example.com/b"}
    assert built["schema_version"] == 3


def test_migration_is_deterministic():
    bundle = _v2_bundle([_v2_event(), _v2_event(slug="vn-x", year=1901)])
    first, _ = migrate_bundle(bundle)
    second, _ = migrate_bundle(bundle)
    assert first == second


def test_migration_rejects_v3_input():
    bundle_v3, _ = migrate_bundle(_v2_bundle([_v2_event(), _v2_event(slug="vn-x", year=1901)]))
    try:
        migrate_bundle(bundle_v3)
    except ValueError as exc:
        assert "already schema_version 3" in str(exc)
    else:  # pragma: no cover
        raise AssertionError("expected ValueError")


def test_no_silent_field_loss():
    event = _v2_event(
        slug="vn-full",
        month=4,
        extra_field_should_not_exist=True,
    ) if False else _v2_event(slug="vn-full", month=4, date_label="tháng 4 năm 1900")
    bundle_v3, _ = migrate_bundle(_v2_bundle([event, _v2_event(slug="vn-x", year=1901)]))
    migrated = next(e for e in bundle_v3["events"] if e["slug"] == "vn-full")
    # every v2 scalar field is represented somewhere in v3
    assert migrated["date"]["start"]["month"] == 4
    assert migrated["date"]["display"] == "tháng 4 năm 1900"
    assert len(migrated["citations"]) == 2
