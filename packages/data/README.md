# @theo-dong-lich-su/data

Validated Vietnamese-history event data for Theo Dòng Lịch Sử — a Python +
uv pipeline that turns YAML event sources into the JSON consumed by
`packages/landing`.

## Structure

- `events/` — YAML event sources (the editable content), `schema_version: 3`.
- `src/theo_dong_lich_su_data/`
  - `cli.py` — `tdls-data` commands: `validate`, `build`, `export`, `migrate`,
    `review-ledger`, `review-report`,
    `graph-validate`, `graph-build`, `graph-report`.
  - `pipeline.py` — load → version dispatch → validate → emit JSON/CSV,
    including v2→v3 legacy field derivation for the frontend contract and
    Phase 6 structured factual-claim validation.
  - `migration.py` — deterministic v2 → v3 converter (`tdls-data migrate`).
  - `reviews.py` — Phase 4 explicit per-event review records
    (`reviews/vietnam.yaml`) + controlled vocabularies.
  - `review.py` — review-ledger classification, evidence reporting,
    conservative structured-claim rollups, and per-research-batch evidence
    statistics.
- `knowledge-graph/` — Phase 8 canonical evidence-linked graph YAML. This is
  an additional layer, not a replacement for canonical event YAML.
- `tests/` — pytest coverage; no network access required.

## Commands

```bash
cd packages/data
uv sync
uv run tdls-data validate
uv run tdls-data review-check
uv run tdls-data build --output ../landing/src/data/vietnam-events.json
uv run tdls-data graph-validate
uv run tdls-data graph-build --output ../landing/src/data/vietnam-knowledge-graph.json
uv run tdls-data graph-report
uv run tdls-data export            # writes events/vietnam.{json,csv}
uv run tdls-data migrate --input events/vietnam.yaml --output out.yaml
uv run tdls-data review-ledger     # writes docs/data-quality/phase-4-review-ledger.csv
uv run tdls-data review-report     # prints review status summary
uv run pytest
```

Workspace wrappers (repo root): `pnpm data:build`, `pnpm data:test`,
`pnpm data:validate`, `pnpm data:review-check`, `pnpm data:review-ledger`, `pnpm data:review-report`, `pnpm data:graph-validate`, `pnpm data:graph-build`, `pnpm data:graph-report`.

## Conventions

- Event sources are YAML under `events/`; edit those, never the generated
  JSON (`packages/landing/src/data/` is gitignored).
- `schema_version` is enforced: `2` (legacy flat `year`/`month`/`sources`)
  and `3` (structured `date`/`citations`/source registry) are supported;
  anything else is a fatal validation error.
- Never invent dates, months, source metadata, locators, reviewer identities,
  or verification timestamps — express uncertainty via `date.certainty`,
  `historical_status`, `verification: pending`, partial claim outcomes, or
  structured `cannot_assess` assessments.
- Validation rules live in `pipeline.py` — malformed events must fail the
  build, not the page. Errors are fatal; warnings are editorial.
- The dataset is Vietnam-only. Prefer Vietnamese institutional evidence;
  foreign sources may be used only as evidence for Vietnamese events when
  they are the strongest available primary or official evidence.
- Broad citations and structured claims are distinct: citations connect an
  event to sources; structured claims assess exact factual statements. Do not
  count `partial`, `contradicts`, or `cannot_assess` as positive support.
- `reviewer_type: human` requires a real human reviewer. `devin-cli` and
  similar identities are automated provenance.
- Runtime dependencies stay minimal (currently `pyyaml` only).

See `docs/05-data-model.md` for the schema,
`docs/data-quality/phase-2-design.md` for the v3 design rationale,
`docs/data-quality/phase-4-design.md` for the review-record model and
source-verification lifecycle, `docs/data-quality/phase-5-design.md` for
claim-level evidence verification and the first modern-history batch,
`docs/data-quality/phase-6-design.md` for structured factual claims and
Batch 2, `docs/knowledge-graph/phase-8-design.md` for the graph layer, and
`docs/data-quality/source-verification-guidelines.md` for review rules.
Review statuses in the ledger describe editorial progress, never
historical truth.
