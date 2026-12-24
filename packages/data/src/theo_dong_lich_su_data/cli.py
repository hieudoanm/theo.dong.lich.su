from __future__ import annotations

import argparse
from pathlib import Path

import yaml

from .graph import load_graph, validate_graph
from .graph_export import export_graph, build_graph_export
from .graph_models import DEFAULT_GRAPH_PATH
from .logger import get_logger
from .migration import migrate_bundle
from .review import build_ledger, review_report, write_ledger
from .reviews import (
    DEFAULT_REVIEWS_PATH,
    load_reviews,
    review_map,
    validate_reviews,
)
from .pipeline import (
    DEFAULT_EVENTS_PATH,
    build_bundle,
    build_events,
    export_bundle,
    export_csv,
    load_bundle,
    validate_bundle,
)

logger = get_logger("tdls-data")


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(prog="tdls-data")
    subparsers = parser.add_subparsers(dest="command", required=True)

    validate = subparsers.add_parser("validate", help="validate the authoritative YAML data")
    validate.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)

    build = subparsers.add_parser("build", help="validate and export frontend JSON")
    build.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    build.add_argument("--output", type=Path, required=True)

    export = subparsers.add_parser(
        "export",
        help="write <stem>.json and <stem>.csv next to the YAML source",
    )
    export.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)

    migrate = subparsers.add_parser(
        "migrate",
        help="convert a schema_version 2 YAML bundle to schema_version 3",
    )
    migrate.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    migrate.add_argument("--output", type=Path, required=True)
    migrate.add_argument("--report", type=Path)

    ledger = subparsers.add_parser(
        "review-ledger",
        help="write the Phase 4 review ledger CSV next to docs/data-quality",
    )
    ledger.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    ledger.add_argument("--reviews", type=Path, default=DEFAULT_REVIEWS_PATH)
    ledger.add_argument("--output", type=Path, default=None)

    report = subparsers.add_parser(
        "review-report",
        help="print the Phase 4 review status summary",
    )
    report.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    report.add_argument("--reviews", type=Path, default=DEFAULT_REVIEWS_PATH)

    check = subparsers.add_parser(
        "review-check",
        help="validate the editorial review-records file",
    )
    check.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    check.add_argument("--reviews", type=Path, default=DEFAULT_REVIEWS_PATH)

    graph_validate = subparsers.add_parser(
        "graph-validate",
        help="validate the knowledge graph against the canonical event bundle",
    )
    graph_validate.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    graph_validate.add_argument("--graph", type=Path, default=DEFAULT_GRAPH_PATH)

    graph_build = subparsers.add_parser(
        "graph-build",
        help="validate and export deterministic frontend knowledge-graph JSON",
    )
    graph_build.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    graph_build.add_argument("--graph", type=Path, default=DEFAULT_GRAPH_PATH)
    graph_build.add_argument("--output", type=Path, required=True)

    graph_report = subparsers.add_parser(
        "graph-report",
        help="print knowledge-graph validation and coverage counts",
    )
    graph_report.add_argument("--input", type=Path, default=DEFAULT_EVENTS_PATH)
    graph_report.add_argument("--graph", type=Path, default=DEFAULT_GRAPH_PATH)
    return parser


def main() -> int:
    args = build_parser().parse_args()
    bundle = load_bundle(args.input)

    if args.command == "migrate":
        migrated, report = migrate_bundle(bundle)
        result = validate_bundle(migrated)
        for warning in result.warnings or []:
            logger.warning("%s", warning)
        if not result.valid:
            for error in result.errors:
                logger.error("%s", error)
            return 1
        args.output.parent.mkdir(parents=True, exist_ok=True)
        args.output.write_text(
            yaml.safe_dump(migrated, allow_unicode=True, sort_keys=False),
            encoding="utf-8",
        )
        logger.info(
            "migrated %s events, %s sources -> %s",
            report["events"],
            report["sources"],
            args.output,
        )
        logger.info("type distribution: %s", report["type_counts"])
        if args.report:
            args.report.write_text(
                yaml.safe_dump(report, allow_unicode=True, sort_keys=False),
                encoding="utf-8",
            )
        return 0

    result = validate_bundle(bundle)
    for warning in result.warnings or []:
        logger.warning("%s", warning)
    if not result.valid:
        for error in result.errors:
            logger.error("%s", error)
        return 1

    if args.command in {"graph-validate", "graph-build", "graph-report"}:
        graph = load_graph(args.graph)
        graph_result = validate_graph(graph, bundle)
        for warning in graph_result.warnings or []:
            logger.warning("%s", warning)
        if not graph_result.valid:
            for error in graph_result.errors:
                logger.error("%s", error)
            return 1

        if args.command == "graph-validate":
            logger.info(
                "validated knowledge graph: %s entities, %s relationships",
                len(graph.get("entities") or []),
                len(graph.get("relationships") or []),
            )
            return 0

        if args.command == "graph-report":
            payload = build_graph_export(graph, bundle)
            stats = payload["stats"]
            for key in (
                "entities_by_type",
                "relationships_by_type",
                "relationships_by_status",
                "evidence_by_status",
                "evidence_by_mode",
                "evidence_by_reviewer_type",
                "evidence_by_source_verification",
                "human_reviews_by_status",
            ):
                logger.info("%s: %s", key, stats[key])
            logger.info("represented_events: %s", stats["represented_events"])
            logger.info("referenced_events: %s", stats["referenced_events"])
            logger.info(
                "events_referenced_only_as_evidence: %s",
                stats["events_referenced_only_as_evidence"],
            )
            logger.info(
                "entities_without_relationships: %s",
                stats["entities_without_relationships"],
            )
            logger.info(
                "relationships_with_claim_level_evidence: %s",
                stats["relationships_with_claim_level_evidence"],
            )
            logger.info(
                "relationships_with_direct_source_evidence: %s",
                stats["relationships_with_direct_source_evidence"],
            )
            logger.info(
                "relationships_with_only_direct_source_evidence: %s",
                stats["relationships_with_only_direct_source_evidence"],
            )
            logger.info(
                "relationships_without_supporting_evidence: %s",
                stats["relationships_without_supporting_evidence"],
            )
            logger.info(
                "relationships_with_human_review: %s",
                stats["relationships_with_human_review"],
            )
            logger.info(
                "relationships_awaiting_human_review: %s",
                stats["relationships_awaiting_human_review"],
            )
            logger.info(
                "relationships_with_conflicting_human_review: %s",
                stats["relationships_with_conflicting_human_review"],
            )
            logger.info("temporal_coverage: %s", stats["temporal_coverage"])
            return 0

        export_graph(graph, bundle, args.output)
        logger.info(
            "exported knowledge graph: %s entities, %s relationships -> %s",
            len(graph.get("entities") or []),
            len(graph.get("relationships") or []),
            args.output,
        )
        return 0

    if args.command == "validate":
        logger.info(
            "validated %s events in %s eras",
            len(bundle["events"]),
            len(bundle["eras"]),
        )
        return 0

    if args.command == "review-check":
        reviews_doc = load_reviews(args.reviews)
        slugs = {e["slug"] for e in bundle["events"] if isinstance(e, dict)}
        errors = validate_reviews(reviews_doc, slugs)
        for error in errors:
            logger.error("%s", error)
        if errors:
            return 1
        logger.info(
            "review records valid: %s records for %s events",
            len(reviews_doc.get("reviews") or []),
            len(slugs),
        )
        return 0

    if args.command == "review-ledger":
        events = build_events(bundle["events"])
        records = review_map(load_reviews(args.reviews))
        rows = build_ledger(events, records)
        output = args.output or (
            Path(__file__).resolve().parents[4]
            / "docs/data-quality/phase-4-review-ledger.csv"
        )
        write_ledger(rows, output)
        logger.info("wrote %s ledger rows -> %s", len(rows), output)
        return 0

    if args.command == "review-report":
        events = build_events(bundle["events"])
        records = review_map(load_reviews(args.reviews))
        rows = build_ledger(events, records)
        report = review_report(events, rows, bundle.get("sources"), records)
        for section, counts in report.items():
            if section == "total_events":
                continue
            logger.info("%s: %s", section, counts)
        logger.info("total events: %s", report["total_events"])
        return 0

    if args.command == "export":
        ordered = build_bundle(bundle)
        stem = args.input.with_suffix("")
        json_path = stem.with_suffix(".json")
        csv_path = stem.with_suffix(".csv")
        export_bundle(ordered, json_path)
        export_csv(build_events(ordered["events"]), csv_path)
        logger.info(
            "exported %s events -> %s, %s",
            len(ordered["events"]),
            json_path,
            csv_path,
        )
        return 0

    ordered = build_bundle(bundle)
    export_bundle(ordered, args.output)
    logger.info("exported %s events -> %s", len(ordered["events"]), args.output)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
