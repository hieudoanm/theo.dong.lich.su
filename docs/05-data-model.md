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
| `location`          | object     | optional `{previous, now}`; both are non-empty strings. Use `country-wide` for both values when the event is national rather than provincial. Ancient or colonial names go in `previous`; the current province/city or present-day place goes in `now`. |
| `tags`              | string[]   | topic labels, orthogonal to `type`                                                                                                                                                                                                                               |
| `citations`         | Citation[] | optional broad provenance links                                                                                                                                                                                                                            |
| `claims`            | Claim[]    | optional structured factual-claim evidence (Phase 6)                                                                                                                                                                                                                                        |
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

### `location`

```yaml
location:
  previous: Thăng Long # historical/contemporary name at the event time
  now: Hà Nội # present-day province/city or present-day place
```

For country-wide events, both fields are `country-wide`. For events tied to
an ancient polity, former province, colonial administrative unit, or renamed
place, `previous` preserves the historical name and `now` records the modern
counterpart. Modern provincial names follow the post-2025 administrative
map. The pair is editorial geography for reader orientation; it is not a
substitute for claim-level evidence about exact battlefields or archaeological
sites.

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

### `claims[]`

Structured claims are the precise Phase 6 evidence layer. A claim is a single
independently assessable factual statement, not a knowledge-graph node.

```yaml
claims:
  - id: chronology
    category: date
    text: 'Chiến dịch diễn ra từ 16 tháng 9 đến 14 tháng 10 năm 1950.'
    assessments:
      - source: src-qdnd-vn-038
        locator: 'đoạn mở đầu về chiến dịch'
        status: supports # supports|partial|contradicts|cannot_assess
        reviewer: devin-cli
        reviewer_type: automated # automated|human
        assessed_at: '2026-12-24'
        note: 'Nguồn xác nhận khoảng thời gian chiến dịch.'
```

Claim categories are `event_identity`, `date`, `location`, `participants`,
`actions`, `outcome`, `historical_interpretation`, and `terminology`. Claim
ids are lowercase kebab-case and unique within the event. Every assessment
must reference a `content_accessed` source and carry non-empty reviewer
provenance. `reviewer_type: human` requires an actual human reviewer;
automated identities such as `devin-cli` cannot be relabelled as human.

A broad citation says how a source relates to the event as a whole. A
structured claim says what exact factual statement that source supports,
partially supports, contradicts, or cannot assess. Both may coexist; there is
no mass migration requirement.

## Review records (Phase 4–6)

`packages/data/reviews/vietnam.yaml` holds one explicit editorial record
per event (`slug`, `status`, per-dimension `assessments`, `notes`,
`questions`, optional `reviewer`/`reviewed_at`, and optional
`research_batch`). Review statuses:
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
`pnpm data:review-report`. Phase 5–6 evidence reporting additionally counts
broad citation outcomes, structured factual-claim outcomes, unresolved
evidence gaps, reviewer provenance, and per-research-batch statistics; see
`docs/data-quality/phase-5-design.md` and
`docs/data-quality/phase-6-design.md`.


## Knowledge graph layer (Phases 8–9)

`packages/data/knowledge-graph/vietnam.yaml` is an additional, separately
versioned graph layer (`schema_version: knowledge-graph/v1`). It does **not**
replace the canonical event records above. Graph event entities point to
existing canonical event slugs; they are reference nodes for exploration and
evidence inspection.

Graph entities have controlled types (`person`, `polity`, `dynasty`, `place`,
`organization`, `event`, `institution`, `concept`), stable lowercase
kebab-case IDs, display names, name variants, descriptions, and identity
statuses (`approved`, `provisional`, `ambiguous`, `rejected`). Name variants
are used for transliterations, regnal names, personal names, historical place
names, and writing-system variants. Uncertain identities must not be merged
merely because names are similar.

Graph relationships are directional historical claims. They use the controlled
relationship taxonomy in `docs/knowledge-graph/relationship-taxonomy.md` and
carry explicit statuses: `supported`, `partial`, `disputed`, `traditional`,
or `unresolved`. A relationship's `valid_time` describes when the relationship
was historically true; it is distinct from the evidence publication date and
from the date of the supporting event.

Every relationship must reference existing evidence through canonical event
slugs and source-registry IDs. Evidence entries are explicitly either
`claim_linked` or `direct_source`. Claim-linked evidence must reconcile exactly
with the structured claim assessment in the canonical event: source, assessment
status, locator, reviewer provenance, and assessment date. Direct-source
evidence must carry a meaningful locator and explanatory note. Positive support
requires a `content_accessed` source. Automated provenance is never relabelled
as human review; optional relationship-level `human_reviews` are additive and
do not overwrite the underlying assessment.

Structural validation and deterministic export are implemented by the
`graph*.py` modules and the `tdls-data graph-*` commands. See
`docs/knowledge-graph/phase-8-design.md` for the original architecture and
`docs/knowledge-graph/phase-9-report.md` for the current evidence-integrity
semantics.

## Generated JSON contract

`vietnam-events.json` keeps **all v2 fields** (`year`, `month?`,
`date_label`, `sources: string[]`) derived from the v3 model, plus the new
fields (`date`, `type`, `historical_status`, `context`, `citations`, optional
`claims`) and a top-level `sources` registry + `schema_version`. Landing treats the new
fields as optional — the game UI is unchanged.

`vietnam-knowledge-graph.json` is generated separately by `tdls-data
graph-build`. It contains the graph schema version, sorted entities and
relationships, evidence references, temporal qualifiers, canonical-event and
source indexes, and graph statistics. It is derived output and is not manually
edited.

CSV export keeps the v2 columns and appends `type`,
`historical_status`, `date_precision`, `date_certainty`, `citations`.

## Validation

`tdls-data validate` dispatches on `schema_version`:

- **Errors (fatal)**: bad YAML, unsupported version, duplicate
  slugs/source ids, missing fields, invalid enums, year 0, component/
  precision mismatches, `end < start`, citations to unknown sources,
  invalid URLs, impossible Gregorian calendar dates, unresolved era refs,
  malformed structured claims or assessments, structured-assessment sources
  not marked `content_accessed`, invalid reviewer provenance, bad tags.
- **Warnings (non-fatal)**: citations without `supports`, `pending`
  or `discovered` sources, non-`established` certainty/status,
  `type: other`, `summary == title`, bio/geography-intro summaries,
  shared boilerplate summaries, year-outside-era, wiki→year-article,
  generic chronology sources.
