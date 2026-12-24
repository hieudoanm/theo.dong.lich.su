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
    events = load_bundle(DEFAULT_EVENTS_PATH)["events"]
    years = [event["year"] for event in build_events(events)]
    assert years == sorted(years)


def test_same_year_events_have_distinct_months() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    result = validate_bundle(bundle)
    assert result.errors == []
    by_year: dict[int, list[int]] = {}
    for event in bundle["events"]:
        if "month" in event:
            by_year.setdefault(event["year"], []).append(event["month"])
    for months in by_year.values():
        assert len(months) == len(set(months))


def test_events_sharing_a_year_all_declare_month() -> None:
    bundle = load_bundle(DEFAULT_EVENTS_PATH)
    by_year: dict[int, list[dict]] = {}
    for event in bundle["events"]:
        by_year.setdefault(event["year"], []).append(event)
    for group in by_year.values():
        if len(group) > 1:
            assert all("month" in event for event in group)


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
