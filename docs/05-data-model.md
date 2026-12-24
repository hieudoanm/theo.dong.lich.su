# 05 — Data Model

Event content lives in `packages/data/events/*.yaml` (**schema_version 3**),
validated by `packages/data/src/theo_dong_lich_su_data/pipeline.py` and
compiled to `packages/landing/src/data/vietnam-events.json`.

The pipeline also accepts `schema_version: 2` bundles (legacy flat model)
for backward compatibility; `tdls-data migrate` converts v2 → v3
deterministically (see `docs/data-quality/phase-2-design.md`).

## Top-level bundle

| Field            | Type     | Notes                                      |
| ---------------- | -------- | ------------------------------------------ |
| `schema_version` | int      | `2` or `3`; anything else is a fatal error |
| `sources`        | Source[] | v3 only — shared provenance registry       |
| `eras`           | Era[]    | period groupings                           |
| `events`         | Event[]  | the timeline                               |

## Source (v3 registry)

| Field                            | Type   | Notes                                                                                                                                                         |
| -------------------------------- | ------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`                             | string | kebab-case, unique (`src-<host>-<nnn>`)                                                                                                                       |
| `url`                            | string | required, valid http(s)                                                                                                                                       |
| `title` / `author` / `publisher` | string | optional — never fabricated                                                                                                                                   |
| `year`                           | int    | optional publication year                                                                                                                                     |
| `source_type`                    | enum   | `primary`, `secondary`, `reference`, `archival`, `academic`, `other`                                                                                          |
| `language`                       | string | optional ISO-639-1                                                                                                                                            |
| `verification`                   | enum   | source-level lifecycle: `pending`, `discovered`, `metadata_verified`, `content_accessed`, `unverifiable` (Phase 4; see `docs/data-quality/phase-4-design.md`) |

## Event (v3)

| Field               | Type       | Notes                                                                                                                                                                                                                                                            |
| ------------------- | ---------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `slug`              | string     | kebab-case, unique, stable across migrations                                                                                                                                                                                                                     |
| `title`             | string     | Vietnamese display title                                                                                                                                                                                                                                         |
| `era`               | string     | era slug                                                                                                                                                                                                                                                         |
| `type`              | enum       | `battle`, `military_campaign`, `political_change`, `dynastic_transition`, `revolt`, `diplomatic_event`, `treaty`, `law`, `cultural_event`, `scientific_event`, `economic_event`, `social_movement`, `administrative_change`, `disaster`, `sports_event`, `other` |
| `historical_status` | enum       | `established`, `disputed`, `traditional`, `uncertain` — qualifies the _event_                                                                                                                                                                                    |
| `status_note`       | string     | optional explanation of dispute/tradition                                                                                                                                                                                                                        |
| `date`              | object     | structured chronology (below)                                                                                                                                                                                                                                    |
| `summary`           | string     | describes the event itself                                                                                                                                                                                                                                       |
| `context`           | object     | optional `{background, outcome, significance}`                                                                                                                                                                                                                   |
| `tags`              | string[]   | topic labels, orthogonal to `type`                                                                                                                                                                                                                               |
| `citations`         | Citation[] | optional provenance links                                                                                                                                                                                                                                        |
| `wiki`              | string     | Wikipedia discovery link (not a citation)                                                                                                                                                                                                                        |
| `difficulty`        | int        | 1–5                                                                                                                                                                                                                                                              |

### `date`

```yaml
date:
  start: { year: 938, month: 4 } # year required unless precision: unknown
  end: null # {year, month?, day?} → precision: range
  precision: month # day|month|year|decade|century|range|unknown
  certainty: established # established|approximate|disputed|traditional|uncertain
  calendar: gregorian # gregorian|lunar|traditional
  display: 'tháng 4 năm 938' # human label
```

- Negative `year` = BCE; **year 0 is invalid** (astronomical numbering is
  not used — `-1` is 1 BCE).
- `month`/`day` components are only allowed when `precision` permits them;
  unknown precision must be expressed via `certainty`/`precision`, never by
  inventing components.
- `certainty` qualifies _how the date is known_; `historical_status`
  qualifies _the event itself_ — an established event may have a disputed
  date.
- Ordering is computed at export. Established Gregorian precision may
  contribute month/day ordering components; approximate, disputed,
  traditional, and uncertain components are not promoted into authoritative
  chronology. Equal positions use a deterministic slug tie-breaker. No YAML
  field exists solely for ordering; same-year events no longer require
  distinct months.

### `citations[]`

```yaml
citations:
  - source: src-vi-wikipedia-org-004 # must reference a registry id
    supports: [date, summary] # optional claim list
    locator: 'mục năm 938' # optional
    note: … # optional
    claim_status: referenced # optional: referenced|accessed|supports|partial|contradicts|cannot_assess
    reviewer: … # optional
    verified_at: '2026-01-01' # optional ISO date; required for supports/partial/contradicts
```

A citation without `supports` is legal but warns — it means "referenced,
support unverified". `claim_status` records a per-claim assessment
(`referenced` → `accessed` → `supports`/`partial`/`contradicts`/
`cannot_assess`); `supports`/`partial`/`contradicts` require both a
`supports` claim list and a real calendar `verified_at`. Source `verification` describes
how far the _source itself_ was checked — never claim support; see
`docs/data-quality/source-verification-guidelines.md`.

## Review records (Phase 4–5)

`packages/data/reviews/vietnam.yaml` holds one explicit editorial record
per event (`slug`, `status`, per-dimension `assessments`, `notes`,
`questions`, optional `reviewer`/`reviewed_at`). Review statuses:
`not_reviewed`, `needs_source`, `source_found`, `date_reviewed`,
`content_reviewed`, `fully_reviewed`, `disputed`, `unverifiable`.
Records are validated by `reviews.py` — every event must have exactly
one record; reviewer metadata is only recorded when supplied by an
actual review. Automated identities such as `devin-cli` denote automated
review operations, not human historical expertise.

## Review ledger

`docs/data-quality/phase-4-review-ledger.csv` holds one row per event
with editorial workflow statuses (`review_status`, `content_status`,
`date_status`, `type_status`, `source_status`, `batch`, …). Statuses
describe review progress, **not** historical truth. Regenerate with
`pnpm data:review-ledger` / `tdls-data review-ledger`; summarize with
`pnpm data:review-report`. Phase 5 evidence reporting additionally counts
claim-level outcomes and unresolved evidence gaps; see
`docs/data-quality/phase-5-design.md`.

## Generated JSON contract

`vietnam-events.json` keeps **all v2 fields** (`year`, `month?`,
`date_label`, `sources: string[]`) derived from the v3 model, plus the new
fields (`date`, `type`, `historical_status`, `context`, `citations`) and a
top-level `sources` registry + `schema_version`. Landing treats the new
fields as optional — the game UI is unchanged.

CSV export keeps the v2 columns and appends `type`,
`historical_status`, `date_precision`, `date_certainty`, `citations`.

## Validation

`tdls-data validate` dispatches on `schema_version`:

- **Errors (fatal)**: bad YAML, unsupported version, duplicate
  slugs/source ids, missing fields, invalid enums, year 0, component/
  precision mismatches, `end < start`, citations to unknown sources,
  invalid URLs, impossible Gregorian calendar dates, unresolved era refs, bad tags.
- **Warnings (non-fatal)**: citations without `supports`, `pending`
  or `discovered` sources, non-`established` certainty/status,
  `type: other`, `summary == title`, bio/geography-intro summaries,
  shared boilerplate summaries, year-outside-era, wiki→year-article,
  generic chronology sources.
