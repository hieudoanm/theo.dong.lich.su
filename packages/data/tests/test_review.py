"""Phase 4 review ledger tests — completeness, vocabulary, dataset integrity."""

import csv
from collections import Counter
from pathlib import Path

import pytest
import yaml

from theo_dong_lich_su_data.pipeline import DEFAULT_EVENTS_PATH, validate_bundle
from theo_dong_lich_su_data.review import (
    LEDGER_FIELDS,
    build_ledger,
    ledger_row,
    review_report,
)
from theo_dong_lich_su_data.reviews import load_reviews, review_map

DATA_DIR = Path(__file__).resolve().parents[1]
LEDGER_PATH = (
    DATA_DIR.parents[1] / "docs/data-quality/phase-4-review-ledger.csv"
)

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


@pytest.fixture(scope="module")
def bundle():
    return yaml.safe_load(DEFAULT_EVENTS_PATH.read_text(encoding="utf-8"))


@pytest.fixture(scope="module")
def ledger_rows(bundle):
    records = review_map(load_reviews())
    return build_ledger(bundle["events"], records)


def test_ledger_has_one_row_per_event(bundle, ledger_rows):
    slugs = [e["slug"] for e in bundle["events"]]
    assert len(ledger_rows) == len(slugs)
    assert len({r["slug"] for r in ledger_rows}) == len(slugs)
    assert set(r["slug"] for r in ledger_rows) == set(slugs)


def test_committed_ledger_csv_covers_every_slug(bundle):
    with LEDGER_PATH.open(newline="", encoding="utf-8") as file:
        rows = list(csv.DictReader(file))
    slugs = {e["slug"] for e in bundle["events"]}
    assert {r["slug"] for r in rows} == slugs
    assert len(rows) == len(slugs)


def test_ledger_vocabularies_are_controlled(bundle, ledger_rows):
    allowed = {
        "review_status": REVIEW_STATUSES,
        "identity_status": {"unassessed", "questionable", "verified"},
        "date_status": {
            "unassessed",
            "established_unverified",
            "approximate_unverified",
            "disputed",
            "traditional",
            "uncertain",
            "reviewed",
            "corrected",
            "precision_reduced",
        },
        "content_status": {
            "unreviewed",
            "confirmed",
            "rewritten",
            "thin",
            "truncated",
            "bio_intro",
            "geo_intro",
            "title_only",
            "flagged",
            "boilerplate",
            "unassessed",
        },
        "type_status": {"provisional", "reviewed", "ambiguous"},
        "source_status": {
            "missing",
            "referenced_only",
            "claim_attributed",
            "verified",
            "accessed",
            "gaps_documented",
        },
        "historical_status": {"established", "traditional", "disputed", "uncertain"},
    }
    for row in ledger_rows:
        for column, values in allowed.items():
            assert row[column] in values, f"{row['slug']}.{column}={row[column]!r}"
        for column in LEDGER_FIELDS:
            assert column in row


def test_disputed_event_is_flagged_in_ledger(ledger_rows):
    disputed = [r for r in ledger_rows if r["historical_status"] == "disputed"]
    assert len(disputed) >= 1
    assert all(r["review_status"] == "disputed" for r in disputed)


def test_tonkin_second_incident_is_disputed(ledger_rows):
    by_slug = {r["slug"]: r for r in ledger_rows}
    row = by_slug["vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964"]
    assert row["historical_status"] == "disputed"
    assert row["review_status"] == "disputed"


def test_corrected_events_marked_content_reviewed(bundle, ledger_rows):
    by_slug = {r["slug"]: r for r in ledger_rows}
    for slug in ("vn-au-lac-257", "vn-co-loa-citadel-257", "vn-ho-quy-ly-1400"):
        assert by_slug[slug]["review_status"] == "content_reviewed"
        assert by_slug[slug]["content_status"] == "rewritten"
        assert by_slug[slug]["type_status"] == "reviewed"
        assert by_slug[slug]["reviewed_by"]


def test_sports_events_have_dedicated_type(bundle):
    sports = [e for e in bundle["events"] if e.get("type") == "sports_event"]
    assert len(sports) >= 2
    assert all(e.get("type") != "other" for e in bundle["events"])


def test_no_duration_statistic_records(bundle):
    for event in bundle["events"]:
        title = event["title"]
        assert "kéo dài" not in title or "năm (" not in title, title


def test_review_report_shape(bundle, ledger_rows):
    report = review_report(bundle["events"], ledger_rows)
    assert report["total_events"] == len(bundle["events"])
    for key in ("review_status", "date_status", "event_types"):
        assert key in report
        assert sum(report[key].values()) >= 0


def test_ledger_row_flags_bio_intro():
    event = {
        "slug": "vn-test-bio",
        "title": "Vua Test lên ngôi",
        "summary": "Vua Test (chữ Hán: 某; 900 – 950) là một vị vua nổi tiếng.",
        "historical_status": "established",
        "date": {"certainty": "established"},
        "citations": [{"source": "src-x"}],
    }
    row = ledger_row(event)
    assert row["content_status"] == "bio_intro"
    assert row["identity_status"] == "questionable"
    assert row["review_status"] == "needs_source"




def test_explicit_content_assessments_are_not_replaced_by_heuristics():
    event = {
        "slug": "vn-test-content",
        "title": "Vua Test lên ngôi",
        "summary": "Vua Test (chữ Hán: 某; 900 – 950) là một vị vua nổi tiếng.",
        "historical_status": "established",
        "date": {"certainty": "established"},
        "citations": [{"source": "src-x"}],
    }
    expected = {
        "confirmed": "confirmed",
        "rewritten": "rewritten",
        "flagged": "flagged",
    }
    for assessment, status in expected.items():
        row = ledger_row(
            event,
            {
                "status": "content_reviewed",
                "reviewer": "test-reviewer",
                "reviewed_at": "2026-12-24",
                "assessments": {"content": assessment},
            },
        )
        assert row["content_status"] == status


def test_real_dataset_still_validates(bundle):
    result = validate_bundle(bundle)
    assert result.valid, result.errors


def test_overlapping_tonkin_records_have_distinct_evidence_roles(bundle):
    events = {e["slug"]: e for e in bundle["events"]}
    parent = events["vn-gulf-of-tonkin-1964"]
    second = events["vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964"]
    assert parent["historical_status"] == "disputed"
    assert second["historical_status"] == "disputed"
    assert second["title"].startswith("Báo cáo vụ tấn công thứ hai")
    parent_claims = {claim["id"]: claim for claim in parent.get("claims", [])}
    second_claims = {claim["id"]: claim for claim in second.get("claims", [])}
    assert parent_claims["august-second-engagement"]["assessments"][0]["status"] == "supports"
    assert parent_claims["august-fourth-occurrence"]["assessments"][0]["status"] == "cannot_assess"
    assert second_claims["occurrence-cannot-assess"]["assessments"][0]["status"] == "cannot_assess"


def test_review_report_includes_batch_specific_structured_evidence(bundle, ledger_rows):
    records = review_map(load_reviews())
    report = review_report(bundle["events"], ledger_rows, bundle.get("sources"), records)
    batch2 = report["research_batches"]["2"]
    assert batch2["events_count"] == 24
    evidence = batch2["evidence"]
    assert evidence["events_with_structured_claims_count"] == 24
    assert evidence["structured_claims_total"] > 0
    assert evidence["structured_claim_assessments_human"] == 0
    assert evidence["structured_claim_assessments_automated"] > 0


def test_passage_to_freedom_migration_range_is_not_overprecise(bundle):
    events = {e["slug"]: e for e in bundle["events"]}
    event = events["vn-thang-8-1954-den-thang-5-1955-cuoc-di-cu-viet-nam-1954-1954"]
    date = event["date"]
    assert date["certainty"] == "approximate"
    assert "day" not in date["start"]
    assert "day" not in date["end"]
    assert date["display"].startswith("khoảng")


def test_baie_dalong_is_joint_declaration_not_treaty(bundle):
    events = {e["slug"]: e for e in bundle["events"]}
    event = events["vn-hiep-dinh-vinh-ha-long-accords-de-la-baie-d-along-phap-1948"]
    assert event["title"] == "Tuyên bố chung Vịnh Hạ Long"
    assert event["type"] == "diplomatic_event"
    claims = {claim["id"]: claim for claim in event.get("claims", [])}
    assert "không rõ tư cách ký của Bảo Đại" in claims["participants"]["text"]
    assert claims["principles"]["assessments"][0]["source"] == "src-history-state-gov-061"


def test_batch2_temporal_outcomes_use_later_evidence(bundle):
    events = {e["slug"]: e for e in bundle["events"]}

    hanoi = events["vn-hanoi-liberated-1954"]
    hanoi_claims = {claim["id"]: claim for claim in hanoi.get("claims", [])}
    assert "quá trình tiếp quản bắt đầu trước" in hanoi_claims["chronology"]["text"]
    assert hanoi_claims["chronology"]["assessments"][0]["source"] == "src-baochinhphu-vn-062"

    coup = events["vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963"]
    assert "đêm 1–2" not in coup["summary"]
    coup_claims = {claim["id"]: claim for claim in coup.get("claims", [])}
    assert coup_claims["outcome"]["assessments"][0]["source"] == "src-history-state-gov-063"

    crisis = events["vn-thang-3-thang-6-khung-hoang-phat-giao-nam-viet-nam-1966-1966"]
    assert "day" not in crisis["date"]["end"]
    crisis_claims = {claim["id"]: claim for claim in crisis.get("claims", [])}
    assert crisis_claims["chronology-end"]["assessments"][0]["source"] == "src-history-state-gov-064"


def test_hue_1963_casualty_count_preserves_disagreement(bundle):
    events = {e["slug"]: e for e in bundle["events"]}
    event = events["vn-su-kien-phat-dan-tai-hue-1963"]
    claims = {claim["id"]: claim for claim in event.get("claims", [])}
    assert "9 người chết và 14 người bị thương" in claims["casualty-count"]["text"]
    assert "9 người chết và 14 người bị thương" in event["summary"]


def test_batch2_review_dimension_outcomes_match_actual_corrections():
    records = review_map(load_reviews())
    expectations = {
        "vn-thang-8-1954-den-thang-5-1955-cuoc-di-cu-viet-nam-1954-1954": {
            "date": "corrected",
            "type": "corrected",
        },
        "vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955": {
            "date": "corrected",
            "type": "confirmed",
        },
        "vn-phong-trao-dong-khoi-1959": {
            "date": "consistent",
            "type": "confirmed",
        },
        "vn-su-kien-phat-dan-tai-hue-1963": {
            "date": "corrected",
            "type": "corrected",
        },
        "vn-thang-3-thang-6-khung-hoang-phat-giao-nam-viet-nam-1966-1966": {
            "date": "corrected",
            "type": "corrected",
        },
    }
    for slug, dimensions in expectations.items():
        for dimension, expected in dimensions.items():
            assert records[slug]["assessments"][dimension] == expected
