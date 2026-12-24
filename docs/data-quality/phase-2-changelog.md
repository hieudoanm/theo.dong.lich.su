# Phase 2 changelog — Historical Data Model v3

## Schema

- `schema_version: 2` → `3` for `events/vietnam.yaml` (505 events,
  all slugs preserved).
- New top-level `sources` registry (7 entries, all
  `verification: pending` — no metadata fabricated).
- Events gained: `type`, `historical_status`, `status_note?`, `date`
  (structured), `context?`, `citations`. Removed: flat `year`, `month`,
  `date_label`, `sources` (URL list) — all still emitted in generated
  JSON as derived legacy fields.

## Notable per-event changes

- `vn-van-lang-2879`, `vn-au-lac-257` → `historical_status:
  traditional` + note (legendary chronology).
- `vn-nguyen-anh-xung-vuong-1780` → `historical_status: disputed` +
  note documenting the 1777-vs-1780 source conflict.
- 283 events → `date.certainty: approximate` (ordering-derived months
  on shared years + archaeological estimates); 10 documented months
  explicitly kept `established` via allowlist.
- 2 events remain `type: other` pending taxonomy decision (sports).

## Pipeline / tooling

- `pipeline.py`: schema-version dispatch; v3 validators for dates,
  citations, source registry; warnings for uncertainty/pending
  provenance; legacy-field derivation + new sort key in `build_bundle`;
  CSV gains v3 columns.
- `migration.py` (new): deterministic v2→v3 converter.
- `cli.py`: new `tdls-data migrate` command.
- `tests/`: +18 schema-v3 tests, +10 migration tests (49 total pass).

## Frontend

- `types.ts`: optional v3 fields (`EventDate`, `SourceRef`, `Citation`,
  `EventType`, statuses); `year` widened to `number | null`.
- `engine.ts`: null-safe sorting/bounds; `formatYear(null)` → `'????'`.
- `BrowseSpread`/`page.tsx`: null-year guards.
- `/events/[slug]`: shows `status_note` or a certainty disclaimer for
  non-established dates — uncertainty surfaced without UI noise.
- Game mechanics unchanged; same-year events remain interchangeable
  placement ranges (no invented months needed for ordering).

## Generated artifacts

- `events/vietnam.{json,csv}` regenerated (v3 + legacy fields).
- `packages/landing/src/data/vietnam-events.json` regenerated.
