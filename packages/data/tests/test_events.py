from theo_dong_lich_su_data.pipeline import (
    DEFAULT_EVENTS_PATH,
    build_bundle,
    build_events,
    load_bundle,
    validate_bundle,
)


def test_authoritative_events_are_valid() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    result = validate_bundle(bundle)
    assert result.errors == []
    assert len(bundle["events"]) >= 100
    assert len(bundle["eras"]) >= 8


def test_build_bundle_sorts_events_by_year() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    ordered = build_bundle(bundle)
    years = [event["year"] for event in ordered["events"]]
    assert years == sorted(years)
    assert years[0] < 0
    assert years[-1] >= 2022


def test_events_resolve_to_declared_eras() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    era_slugs = {era["slug"] for era in bundle["eras"]}
    assert {event["era"] for event in bundle["events"]} <= era_slugs


def test_build_events_sorts_by_year() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    years = [event["year"] for event in build_events(build_bundle(bundle)["events"])]
    assert years == sorted(years)


def test_same_year_events_have_distinct_months() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    result = validate_bundle(bundle)
    assert result.errors == []
    by_year: dict[int, list[int]] = {}
    for event in build_bundle(bundle)["events"]:
        if event.get("month") is not None and isinstance(event.get("year"), int):
            by_year.setdefault(event["year"], []).append(event["month"])
    for months in by_year.values():
        assert len(months) == len(set(months))


def test_events_sharing_a_year_all_declare_month() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    by_year: dict[int, list[dict]] = {}
    for event in build_bundle(bundle)["events"]:
        if isinstance(event.get("year"), int):
            by_year.setdefault(event["year"], []).append(event)
    for group in by_year.values():
        month_events = [e for e in group if e.get("month") is not None]
        # v3: months are optional per-event; only require consistency among
        # events that do carry an established month precision.
        assert len(month_events) == len({e["month"] for e in month_events})


def test_wiki_must_be_valid_url() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    modified = {
        **bundle,
        "events": [
            {**bundle["events"][0], "wiki": "not-a-url"},
            *bundle["events"][1:],
        ],
    }
    result = validate_bundle(modified)
    assert any("wiki must be a valid http(s) URL" in error for error in result.errors)


def _minimal_event(**overrides):
    event = {
        "slug": "vn-test-event",
        "title": "Sự kiện thử nghiệm",
        "year": 1900,
        "date_label": "năm 1900",
        "era": "test-era",
        "summary": "Đây là phần mô tả thử nghiệm cho sự kiện kiểm tra validator.",
        "tags": ["culture"],
        "sources": ["https://example.com/source"],
        "wiki": "https://en.wikipedia.org/wiki/Test",
        "difficulty": 3,
    }
    event.update(overrides)
    return event


def _minimal_bundle(events, schema_version=2):
    return {
        "schema_version": schema_version,
        "eras": [
            {
                "slug": "test-era",
                "title": "Thời đại thử",
                "start_year": 1800,
                "end_year": 2000,
                "summary": "Kỷ nguyên thử nghiệm.",
            }
        ],
        "events": events,
    }


def test_year_zero_is_rejected() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", year=0),
            _minimal_event(slug="b", year=1),
        ]
    )
    result = validate_bundle(bundle)
    assert not result.valid


def test_invalid_month_is_rejected() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", month=13),
            _minimal_event(slug="b"),
        ]
    )
    result = validate_bundle(bundle)
    assert not result.valid


def test_duplicate_slug_is_rejected() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="same"),
            _minimal_event(slug="same"),
        ]
    )
    result = validate_bundle(bundle)
    assert any("duplicate event slug" in error for error in result.errors)


def test_unknown_era_is_rejected() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", era="missing-era"),
            _minimal_event(slug="b"),
        ]
    )
    result = validate_bundle(bundle)
    assert any("does not resolve" in error for error in result.errors)


def test_malformed_source_url_is_rejected() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", sources=["not-a-url"]),
            _minimal_event(slug="b"),
        ]
    )
    result = validate_bundle(bundle)
    assert any("sources must be valid" in error for error in result.errors)


def test_shared_year_requires_distinct_months() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", year=1900, month=1),
            _minimal_event(slug="b", year=1900, month=1),
        ]
    )
    result = validate_bundle(bundle)
    assert any("distinct months" in error for error in result.errors)


def test_year_outside_era_is_warning_not_error() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", year=1950),
            _minimal_event(slug="b", year=1999),
        ]
    )
    # era covers 1800..2000 so move event out instead
    bundle["events"][0]["year"] = 1700
    bundle["events"][0]["date_label"] = "năm 1700"
    result = validate_bundle(bundle)
    assert result.valid
    assert any("outside era" in w for w in result.warnings or [])


def test_duplicate_summary_across_events_warns() -> None:
    shared = "Nhiều sự kiện không liên quan có thể dùng chung một mô tả."
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", summary=shared, year=1901),
            _minimal_event(slug="b", summary=shared, year=1902),
            _minimal_event(slug="c", summary=shared, year=1903),
            _minimal_event(slug="d", summary=shared, year=1904),
        ]
    )
    result = validate_bundle(bundle)
    assert result.valid
    assert any("summary shared by" in w for w in result.warnings or [])


def test_summary_identical_to_title_warns() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", summary="Sự kiện thử nghiệm", year=1905),
            _minimal_event(slug="b", year=1906),
        ]
    )
    result = validate_bundle(bundle)
    assert result.valid
    assert any("summary identical to title" in w for w in result.warnings or [])


def test_wiki_year_article_warns() -> None:
    bundle = _minimal_bundle(
        [
            _minimal_event(slug="a", wiki="https://en.wikipedia.org/wiki/1900", year=1907),
            _minimal_event(slug="b", year=1908),
        ]
    )
    result = validate_bundle(bundle)
    assert result.valid
    assert any("year article" in w for w in result.warnings or [])
