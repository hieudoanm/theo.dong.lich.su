"""Schema v3 validation tests — dates, provenance, citations, versioning."""

from theo_dong_lich_su_data.pipeline import validate_bundle

ERA = {
    "slug": "test-era",
    "title": "Thời đại thử",
    "start_year": -3000,
    "end_year": 2100,
    "summary": "Kỷ nguyên thử nghiệm.",
}

SOURCE = {
    "id": "src-test-001",
    "url": "https://example.com/source",
    "title": "Nguồn thử nghiệm",
    "publisher": "Cơ quan thử nghiệm",
    "source_type": "secondary",
    "language": "vi",
    "verification": "content_accessed",
}


def _date(**overrides):
    date = {
        "start": {"year": 1900},
        "end": None,
        "precision": "year",
        "certainty": "established",
        "calendar": "gregorian",
        "display": "năm 1900",
    }
    date.update(overrides)
    return date


def _event(**overrides):
    event = {
        "slug": "vn-test-event",
        "title": "Sự kiện thử nghiệm",
        "era": "test-era",
        "type": "political_change",
        "historical_status": "established",
        "date": _date(),
        "summary": "Đây là phần mô tả thử nghiệm cho sự kiện kiểm tra validator.",
        "tags": ["culture"],
        "citations": [
            {
                "source": "src-test-001",
                "supports": ["summary"],
                "claim_status": "supports",
                "reviewer": "automated-test",
                "verified_at": "2026-12-24",
            }
        ],
        "wiki": "https://en.wikipedia.org/wiki/Test",
        "difficulty": 3,
    }
    event.update(overrides)
    return event


def _bundle(events, sources=None):
    return {
        "schema_version": 3,
        "sources": [SOURCE] if sources is None else sources,
        "eras": [ERA],
        "events": events,
    }


def test_valid_exact_date():
    event = _event(
        date=_date(
            start={"year": 938, "month": 4, "day": 28},
            precision="day",
            display="ngày 28 tháng 4 năm 938",
        )
    )
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_valid_year_only_date():
    result = validate_bundle(_bundle([_event(), _event(slug="vn-b")]))
    assert result.errors == []


def test_valid_approximate_and_traditional_dates():
    approx = _event(date=_date(certainty="approximate"))
    trad = _event(
        slug="vn-c",
        historical_status="traditional",
        status_note="Niên đại truyền thuyết.",
        date=_date(certainty="traditional", start={"year": -2879}, display="năm 2879 TCN"),
    )
    result = validate_bundle(_bundle([approx, trad]))
    assert result.errors == []


def test_valid_bce_date():
    event = _event(
        date=_date(start={"year": -207}, display="năm 207 TCN"),
        era="test-era",
    )
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_valid_date_range():
    event = _event(
        date=_date(
            start={"year": 1527},
            end={"year": 1592},
            precision="range",
            display="1527–1592",
        )
    )
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_year_zero_rejected():
    event = _event(date=_date(start={"year": 0}))
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("year 0" in e for e in result.errors)


def test_month_without_precision_rejected():
    event = _event(date=_date(start={"year": 1900, "month": 5}))
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("cannot carry month/day" in e for e in result.errors)


def test_day_requires_month_and_precision():
    bad = _event(date=_date(start={"year": 1900, "day": 5}, precision="day"))
    result = validate_bundle(_bundle([bad, _event(slug="vn-b")]))
    assert any("day requires a month" in e for e in result.errors)


def test_range_requires_end_and_ordering():
    missing_end = _event(date=_date(precision="range", display="khoảng"))
    reversed_range = _event(
        slug="vn-r",
        date=_date(
            start={"year": 1600},
            end={"year": 1500},
            precision="range",
            display="1500–1600",
        ),
    )
    result = validate_bundle(_bundle([missing_end, reversed_range]))
    assert any("requires date.end" in e for e in result.errors)
    assert "vn-r: date.end precedes date.start" in result.errors


def test_unknown_schema_version_rejected():
    bundle = _bundle([_event(), _event(slug="vn-b")])
    bundle["schema_version"] = 99
    result = validate_bundle(bundle)
    assert any("unsupported schema_version" in e for e in result.errors)


def test_missing_schema_version_rejected():
    bundle = _bundle([_event(), _event(slug="vn-b")])
    del bundle["schema_version"]
    result = validate_bundle(bundle)
    assert any("unsupported schema_version" in e for e in result.errors)


def test_invalid_event_type_and_status_rejected():
    bad_type = _event(type="battle_x")
    bad_status = _event(slug="vn-s", historical_status="maybe")
    result = validate_bundle(_bundle([bad_type, bad_status]))
    assert any("unsupported type" in e for e in result.errors)
    assert any("unsupported historical_status" in e for e in result.errors)


def test_citation_unknown_source_rejected():
    event = _event(citations=[{"source": "src-missing-999"}])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("unknown source" in e for e in result.errors)


def test_duplicate_source_id_rejected():
    sources = [SOURCE, {**SOURCE}]
    result = validate_bundle(_bundle([_event(), _event(slug="vn-b")], sources=sources))
    assert any("duplicate source id" in e for e in result.errors)


def test_citation_without_supports_warns_not_errors():
    event = _event(citations=[{"source": "src-test-001"}])
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.valid
    assert any("lacks supports" in w for w in result.warnings or [])


def test_uncertain_date_warns():
    event = _event(date=_date(certainty="uncertain"))
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.valid
    assert any("certainty" in w for w in result.warnings or [])


def test_same_year_events_need_no_months():
    a = _event(date=_date(start={"year": 1945}, display="năm 1945"))
    b = _event(slug="vn-b", date=_date(start={"year": 1945}, display="năm 1945"))
    result = validate_bundle(_bundle([a, b]))
    assert result.errors == []


def test_context_fields_validated():
    good = _event(context={"background": "Bối cảnh.", "outcome": "Kết quả."})
    bad = _event(slug="vn-bad", context={"summary": "không thuộc context"})
    result = validate_bundle(_bundle([good, bad]))
    assert any("context unknown fields" in e for e in result.errors)

def test_valid_location_previous_and_now():
    event = _event(location={"previous": "Thăng Long", "now": "Hà Nội"})
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_valid_country_wide_location():
    event = _event(location={"previous": "country-wide", "now": "country-wide"})
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []


def test_location_missing_and_unknown_fields_rejected():
    event = _event(location={"previous": "Thăng Long", "note": "extra"})
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("location missing fields" in e for e in result.errors)
    assert any("location unknown fields" in e for e in result.errors)


def test_location_empty_and_whitespace_values_rejected():
    empty = _event(location={"previous": "", "now": "Hà Nội"})
    whitespace = _event(slug="vn-b", location={"previous": " Thăng Long ", "now": "Hà Nội"})
    result = validate_bundle(_bundle([empty, whitespace]))
    assert any("location.previous must be a non-empty string" in e for e in result.errors)
    assert any("location.previous must not have surrounding whitespace" in e for e in result.errors)


def test_mixed_country_wide_location_rejected():
    event = _event(location={"previous": "country-wide", "now": "Hà Nội"})
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert any("must both be 'country-wide' or neither" in e for e in result.errors)

def test_citation_may_support_location_claim():
    event = _event(
        location={"previous": "Hoa Lư", "now": "Ninh Bình"},
        citations=[
            {
                "source": "src-test-001",
                "supports": ["location"],
                "claim_status": "supports",
                "reviewer": "automated-test",
                "verified_at": "2026-12-24",
            }
        ],
    )
    result = validate_bundle(_bundle([event, _event(slug="vn-b")]))
    assert result.errors == []

