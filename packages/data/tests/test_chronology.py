"""Phase 5 chronology and calendar regression tests."""

from theo_dong_lich_su_data.pipeline import (
    _event_sort_key,
    _legacy_fields,
    build_bundle,
    validate_bundle,
)

ERA = {
    "slug": "test-era",
    "title": "Thời đại thử",
    "start_year": -3000,
    "end_year": 2100,
    "summary": "Kỷ nguyên thử nghiệm.",
}
SOURCE = {"id": "src-test-001", "url": "https://example.com/source"}


def _date(year=1900, **overrides):
    date = {
        "start": {"year": year},
        "end": None,
        "precision": "year",
        "certainty": "established",
        "calendar": "gregorian",
        "display": f"năm {year}",
    }
    overrides = dict(overrides)
    start = overrides.pop("start", None)
    if start is not None:
        date["start"] = start
    date.update(overrides)
    return date


def _event(slug="vn-test", **overrides):
    event = {
        "slug": slug,
        "title": "Sự kiện thử nghiệm",
        "era": "test-era",
        "type": "political_change",
        "historical_status": "established",
        "date": _date(),
        "summary": "Đây là phần mô tả thử nghiệm cho sự kiện kiểm tra validator.",
        "tags": ["culture"],
        "citations": [{"source": "src-test-001"}],
        "wiki": "https://en.wikipedia.org/wiki/Test",
        "difficulty": 3,
    }
    event.update(overrides)
    return event


def _bundle(events):
    return {"schema_version": 3, "sources": [SOURCE], "eras": [ERA], "events": events}


def test_gregorian_calendar_rejects_impossible_month_lengths():
    cases = [
        ({"year": 1901, "month": 2, "day": 31}, "day 31"),
        ({"year": 1901, "month": 4, "day": 31}, "day 31"),
        ({"year": 1900, "month": 2, "day": 29}, "day 29"),
    ]
    for start, fragment in cases:
        event = _event(
            date=_date(start=start, precision="day", display="ngày không hợp lệ")
        )
        result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
        assert any(fragment in error and "not valid for Gregorian month" in error for error in result.errors)


def test_gregorian_leap_day_valid_in_leap_year():
    event = _event(
        date=_date(
            start={"year": 2000, "month": 2, "day": 29},
            precision="day",
            display="ngày 29 tháng 2 năm 2000",
        )
    )
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_non_gregorian_dates_do_not_use_gregorian_month_lengths():
    event = _event(
        date=_date(
            start={"year": 1900, "month": 2, "day": 30},
            precision="day",
            calendar="lunar",
            display="ngày 30 tháng 2 âm lịch năm 1900",
        )
    )
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_established_month_and_day_control_ordering():
    january = _event(
        slug="vn-z-january",
        date=_date(
            start={"year": 1954, "month": 1, "day": 10},
            precision="day",
            display="ngày 10 tháng 1 năm 1954",
        ),
    )
    february = _event(
        slug="vn-a-february",
        date=_date(
            start={"year": 1954, "month": 2, "day": 2},
            precision="day",
            display="ngày 2 tháng 2 năm 1954",
        ),
    )
    ordered = build_bundle(_bundle([february, january]))["events"]
    assert [event["slug"] for event in ordered] == ["vn-z-january", "vn-a-february"]


def test_approximate_disputed_and_traditional_months_do_not_control_ordering():
    approximate = _event(
        slug="vn-z-approximate",
        date=_date(
            start={"year": 1954, "month": 1},
            precision="month",
            certainty="approximate",
            display="khoảng tháng 1 năm 1954",
        ),
    )
    disputed = _event(
        slug="vn-a-disputed",
        date=_date(
            start={"year": 1954, "month": 12},
            precision="month",
            certainty="disputed",
            display="tháng 12 năm 1954 (tranh luận)",
        ),
    )
    traditional = _event(
        slug="vn-m-traditional",
        date=_date(
            start={"year": 1954, "month": 6},
            precision="month",
            certainty="traditional",
            calendar="traditional",
            display="tháng 6 truyền thống năm 1954",
        ),
    )
    # None of the non-established components may create a chronological month
    # position; all three therefore tie deterministically by slug.
    keys = [_event_sort_key(event) for event in (approximate, disputed, traditional)]
    assert [key[2] for key in keys] == [0, 0, 0]
    assert [event["slug"] for event in build_bundle(_bundle([traditional, approximate, disputed]))["events"]] == [
        "vn-a-disputed",
        "vn-m-traditional",
        "vn-z-approximate",
    ]


def test_lunar_established_month_is_not_a_gregorian_ordering_month():
    lunar = _event(
        date=_date(
            start={"year": 1945, "month": 8},
            precision="month",
            calendar="lunar",
            display="tháng 8 âm lịch năm 1945",
        )
    )
    assert _event_sort_key(lunar)[2] == 0
    assert "month" not in _legacy_fields(lunar, {})


def test_established_range_start_components_can_order_but_approximate_range_cannot():
    exact_range = _event(
        slug="vn-exact-range",
        date=_date(
            start={"year": 1954, "month": 3, "day": 13},
            end={"year": 1954, "month": 5, "day": 7},
            precision="range",
            display="13 tháng 3 – 7 tháng 5 năm 1954",
        ),
    )
    approximate_range = _event(
        slug="vn-approximate-range",
        date=_date(
            start={"year": 1954, "month": 3, "day": 13},
            end={"year": 1954, "month": 5, "day": 7},
            precision="range",
            certainty="approximate",
            display="khoảng tháng 3 – 5 năm 1954",
        ),
    )
    assert _event_sort_key(exact_range)[:4] == (0, 1954, 3, 13)
    assert _event_sort_key(approximate_range)[:4] == (0, 1954, 0, 0)


def test_bce_and_same_position_ordering_are_deterministic():
    bce_late = _event(slug="vn-z-bce", date=_date(year=-100, start={"year": -100}, display="năm 100 TCN"))
    bce_early = _event(slug="vn-a-bce", date=_date(year=-500, start={"year": -500}, display="năm 500 TCN"))
    same_a = _event(slug="vn-a-same", date=_date(year=1945, start={"year": 1945}, display="năm 1945"))
    same_z = _event(slug="vn-z-same", date=_date(year=1945, start={"year": 1945}, display="năm 1945"))
    ordered = build_bundle(_bundle([same_z, bce_late, same_a, bce_early]))["events"]
    assert [event["slug"] for event in ordered] == [
        "vn-a-bce",
        "vn-z-bce",
        "vn-a-same",
        "vn-z-same",
    ]


def test_v3_legacy_month_is_exported_only_for_established_ordering_dates():
    registry = {SOURCE["id"]: SOURCE}
    exact = _event(
        date=_date(
            start={"year": 1973, "month": 1},
            precision="month",
            display="tháng 1 năm 1973",
        )
    )
    approximate = _event(
        date=_date(
            start={"year": 1973, "month": 1},
            precision="month",
            certainty="approximate",
            display="khoảng tháng 1 năm 1973",
        )
    )
    assert _legacy_fields(exact, registry)["month"] == 1
    assert "month" not in _legacy_fields(approximate, registry)


def test_legacy_v2_month_behaviour_is_preserved():
    event = {
        "slug": "vn-legacy",
        "title": "Sự kiện cũ",
        "year": 1900,
        "month": 5,
        "date_label": "tháng 5 năm 1900",
        "era": "test-era",
        "summary": "Mô tả đủ dài cho mô hình cũ.",
        "tags": ["culture"],
        "sources": ["https://example.com/source"],
        "wiki": "https://en.wikipedia.org/wiki/Test",
        "difficulty": 3,
    }
    assert _event_sort_key(event)[:3] == (0, 1900, 5)
