"""Deterministic knowledge-graph export tests."""

import copy
import json
import sys

import yaml

from theo_dong_lich_su_data.cli import main
from theo_dong_lich_su_data.graph_export import build_graph_export, export_graph

from test_graph_fixtures import bundle_copy, graph_copy


def test_export_preserves_entities_and_relationships_in_stable_order():
    payload = build_graph_export(graph_copy(), bundle_copy())
    assert [entity["id"] for entity in payload["entities"]] == sorted(
        entity["id"] for entity in payload["entities"]
    )
    assert [relationship["id"] for relationship in payload["relationships"]] == sorted(
        relationship["id"] for relationship in payload["relationships"]
    )
    assert payload["entities"][0]["name"]
    assert payload["relationships"][0]["evidence"]


def test_event_index_contains_frontend_event_summary():
    payload = build_graph_export(graph_copy(), bundle_copy())
    event = payload["event_index"]["vn-test-event"]
    assert event["slug"] == "vn-test-event"
    assert event["title"] == "Chiến dịch thử nghiệm"
    assert event["year"] == 1968
    assert event["month"] == 1
    assert event["date_label"] == "21 tháng 1 – 8 tháng 4 năm 1968"
    assert event["era"] == "test-era"
    assert event["type"] == "battle"
    assert event["historical_status"] == "established"


def test_source_index_contains_registry_metadata():
    payload = build_graph_export(graph_copy(), bundle_copy())
    source = payload["source_index"]["src-accessed"]
    assert source == {
        "id": "src-accessed",
        "url": "https://example.com/accessed",
        "title": "Nguồn đã truy cập",
        "publisher": "Viện thử nghiệm",
        "year": 2024,
        "source_type": "academic",
        "language": "vi",
        "verification": "content_accessed",
    }
    assert "src-pending" not in payload["source_index"]


def test_stats_counts_are_exact():
    payload = build_graph_export(graph_copy(), bundle_copy())
    assert payload["stats"] == {
        "entities_by_type": {"event": 1, "organization": 1, "person": 1, "place": 1},
        "relationships_by_type": {"commanded": 1, "occurred_at": 1, "participated_in": 1},
        "relationships_by_status": {
            "disputed": 0,
            "partial": 0,
            "supported": 3,
            "traditional": 0,
            "unresolved": 0,
        },
        "evidence_by_status": {
            "cannot_assess": 0,
            "contradicts": 0,
            "partial": 0,
            "supports": 3,
        },
        "evidence_by_mode": {"claim_linked": 3, "direct_source": 0},
        "evidence_by_reviewer_type": {"automated": 3},
        "evidence_by_source_verification": {"content_accessed": 3},
        "human_reviews_by_status": {
            "agrees": 0,
            "completed": 0,
            "disagrees": 0,
            "not_reviewed": 0,
            "proposes_correction": 0,
            "requests_research": 0,
        },
        "represented_events": 1,
        "referenced_events": 1,
        "events_referenced_only_as_evidence": 0,
        "entities_without_relationships": 0,
        "relationships_with_claim_level_evidence": 3,
        "relationships_with_direct_source_evidence": 0,
        "relationships_with_only_direct_source_evidence": 0,
        "relationships_without_supporting_evidence": 0,
        "relationships_with_human_review": 0,
        "relationships_awaiting_human_review": 3,
        "relationships_with_conflicting_human_review": 0,
        "temporal_coverage": {
            "relationships_with_valid_time": 1,
            "relationships_without_valid_time": 2,
            "relationships_with_explicit_end": 1,
            "relationships_without_explicit_end": 0,
            "min_start_year": 1968,
            "max_explicit_end_year": 1968,
            "precision": {"day": 1},
            "certainty": {"established": 1},
        },
    }


def test_export_is_byte_for_byte_deterministic(tmp_path):
    graph = graph_copy()
    bundle = bundle_copy()
    first = tmp_path / "first.json"
    second = tmp_path / "second.json"
    export_graph(graph, bundle, first)
    export_graph(graph, bundle, second)
    assert first.read_bytes() == second.read_bytes()


def test_export_uses_utf8_without_ascii_escapes_and_trailing_newline(tmp_path):
    output = tmp_path / "graph.json"
    export_graph(graph_copy(), bundle_copy(), output)
    text = output.read_text(encoding="utf-8")
    assert "Chiến dịch thử nghiệm" in text
    assert "Chi\\u1ebfn" not in text
    assert text.endswith("\n")
    assert json.loads(text)["graph_id"] == "test-graph"


def test_export_does_not_mutate_canonical_bundle_or_graph(tmp_path):
    graph = graph_copy()
    bundle = bundle_copy()
    bundle_before = copy.deepcopy(bundle)
    graph_before = copy.deepcopy(graph)
    export_graph(graph, bundle, tmp_path / "graph.json")
    assert bundle == bundle_before
    assert graph == graph_before


def test_represented_events_combines_event_entities_and_evidence():
    graph = graph_copy()
    bundle = bundle_copy()
    second = copy.deepcopy(bundle["events"][0])
    second["slug"] = "vn-second-event"
    bundle["events"].append(second)
    graph["relationships"][0]["evidence"].append(
        {
            "event_slug": "vn-second-event",
            "source_id": "src-accessed",
            "assessment_status": "partial",
        }
    )
    payload = build_graph_export(graph, bundle)
    assert set(payload["event_index"]) == {"vn-test-event", "vn-second-event"}
    assert payload["stats"]["represented_events"] == 1
    assert payload["stats"]["referenced_events"] == 2
    assert payload["stats"]["evidence_by_status"] == {
        "cannot_assess": 0,
        "contradicts": 0,
        "partial": 1,
        "supports": 3,
    }


def test_entities_without_relationships_counted_in_stats():
    graph = graph_copy()
    graph["entities"].append(
        {
            "id": "concept-unconnected",
            "type": "concept",
            "name": "Khái niệm chưa nối",
            "identity_status": "approved",
        }
    )
    payload = build_graph_export(graph, bundle_copy())
    assert payload["stats"]["entities_without_relationships"] == 1


def _write_cli_inputs(tmp_path):
    bundle = bundle_copy()
    second = copy.deepcopy(bundle["events"][0])
    second["slug"] = "vn-second-event"
    bundle["events"].append(second)
    events_path = tmp_path / "events.yaml"
    graph_path = tmp_path / "graph.yaml"
    events_path.write_text(yaml.safe_dump(bundle, allow_unicode=True), encoding="utf-8")
    graph_path.write_text(yaml.safe_dump(graph_copy(), allow_unicode=True), encoding="utf-8")
    return events_path, graph_path


def test_cli_graph_validate_build_and_report(tmp_path, monkeypatch):
    events_path, graph_path = _write_cli_inputs(tmp_path)
    output = tmp_path / "graph.json"

    monkeypatch.setattr(
        sys,
        "argv",
        ["tdls-data", "graph-validate", "--input", str(events_path), "--graph", str(graph_path)],
    )
    assert main() == 0

    monkeypatch.setattr(
        sys,
        "argv",
        [
            "tdls-data",
            "graph-build",
            "--input",
            str(events_path),
            "--graph",
            str(graph_path),
            "--output",
            str(output),
        ],
    )
    assert main() == 0
    assert json.loads(output.read_text(encoding="utf-8"))["graph_id"] == "test-graph"

    monkeypatch.setattr(
        sys,
        "argv",
        ["tdls-data", "graph-report", "--input", str(events_path), "--graph", str(graph_path)],
    )
    assert main() == 0


def test_cli_graph_build_refuses_invalid_graph(tmp_path, monkeypatch):
    events_path, graph_path = _write_cli_inputs(tmp_path)
    graph = graph_copy()
    graph["relationships"][0]["evidence"] = []
    graph_path.write_text(yaml.safe_dump(graph, allow_unicode=True), encoding="utf-8")
    output = tmp_path / "refused.json"

    monkeypatch.setattr(
        sys,
        "argv",
        [
            "tdls-data",
            "graph-build",
            "--input",
            str(events_path),
            "--graph",
            str(graph_path),
            "--output",
            str(output),
        ],
    )
    assert main() == 1
    assert not output.exists()
