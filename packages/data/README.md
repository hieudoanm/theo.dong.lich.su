# @theo-dong-lich-su/data

Validated Vietnamese-history event data for Theo Dòng Lịch Sử — a Python +
uv pipeline that turns YAML event sources into the JSON consumed by
`packages/landing`.

## Structure

- `events/` — YAML event sources (the editable content), `schema_version: 3`.
- `src/theo_dong_lich_su_data/`
  - `cli.py` — `tdls-data` commands: `validate`, `build`, `export`, `migrate`,
    `review-ledger`, `review-report`.
  - `pipeline.py` — load → version dispatch → validate → emit JSON/CSV,
    including v2→v3 legacy field derivation for the frontend contract.
  - `migration.py` — deterministic v2 → v3 converter (`tdls-data migrate`).
  - `reviews.py` — Phase 4 explicit per-event review records
    (`reviews/vietnam.yaml`) + controlled vocabularies.
  - `review.py` — review-ledger classification: merges explicit review
    records with heuristic checks for events lacking one.
- `tests/` — pytest coverage; no network access required.

## Commands

```bash
cd packages/data
uv sync
uv run tdls-data validate
uv run tdls-data review-check
uv run tdls-data build --output ../landing/src/data/vietnam-events.json
uv run tdls-data export            # writes events/vietnam.{json,csv}
uv run tdls-data migrate --input events/vietnam.yaml --output out.yaml
uv run tdls-data review-ledger     # writes docs/data-quality/phase-4-review-ledger.csv
uv run tdls-data review-report     # prints review status summary
uv run pytest
```

Workspace wrappers (repo root): `pnpm data:build`, `pnpm data:test`,
`pnpm data:validate`, `pnpm data:review-check`, `pnpm data:review-ledger`, `pnpm data:review-report`.

## Conventions

- Event sources are YAML under `events/`; edit those, never the generated
  JSON (`packages/landing/src/data/` is gitignored).
- `schema_version` is enforced: `2` (legacy flat `year`/`month`/`sources`)
  and `3` (structured `date`/`citations`/source registry) are supported;
  anything else is a fatal validation error.
- Never invent dates, months, or source metadata — express uncertainty via
  `date.certainty`, `historical_status`, and `verification: pending`.
- Validation rules live in `pipeline.py` — malformed events must fail the
  build, not the page. Errors are fatal; warnings are editorial.
- Runtime dependencies stay minimal (currently `pyyaml` only).

See `docs/05-data-model.md` for the schema,
`docs/data-quality/phase-2-design.md` for the v3 design rationale,
`docs/data-quality/phase-4-design.md` for the review-record model and
source-verification lifecycle, and
`docs/data-quality/source-verification-guidelines.md` for review rules.
Review statuses in the ledger describe editorial progress, never
historical truth.
