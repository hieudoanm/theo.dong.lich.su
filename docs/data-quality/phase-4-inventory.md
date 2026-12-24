# Phase 4 — Dataset Inventory (post-correction)

Snapshot after the Phase 4 editorial pass. Regenerate with
`pnpm data:review-report` / `tdls-data review-ledger`.

## Totals

- **473 events** (was 502; 29 records removed — see changelog)
- **13 eras**, schema v3

## Review status (`phase-4-review-ledger.csv`)

| Status | Count |
|---|---|
| `content_reviewed` | 216 |
| `date_reviewed` | 32 |
| `disputed` | 2 |
| `needs_source` | 82 |
| `not_reviewed` | 141 |
| `fully_reviewed` | 0 |

`fully_reviewed` is honestly zero: no event has per-claim evidence
assessment because all sources remain `verification: pending`.

## Date quality

| `date_status` | Count |
|---|---|
| `corrected` | 57 |
| `precision_reduced` | 9 |
| `established_unverified` | 203 |
| `approximate_unverified` | 201 |
| `traditional` | 2 |
| `disputed` | 1 |

## Content quality

| `content_status` | Count |
| Notes |
|---|---|---|
| `rewritten` | 85 | event-specific summaries written |
| `unreviewed` | 302 | no flag raised |
| `bio_intro` | 67 | biography/dynasty intro instead of event |
| `geo_intro` | 15 | generic geography intro |
| `title_only` | 2 | summary identical to title |
| `truncated` | 2 | missing terminal punctuation |

## Event classification

- `type_status`: `reviewed` 48, `provisional` 425.
- Distribution: political_change 185, military_campaign 140,
  cultural_event 35, dynastic_transition 25, revolt 18,
  administrative_change 14, battle 14, economic_event 8,
  social_movement 8, law 5, treaty 8, scientific_event 6,
  diplomatic_event 2, disaster 3, sports_event 2.

## Evidence quality

- Sources: 7 registry entries, **all `verification: pending`**.
- Citations: every event has ≥1 citation; **0** carry `claim_status`
  or `supports` claim lists — all are `referenced_only`.
- Events without citations: none.

## Batches

| Batch | Events |
|---|---|
| 1 (modern) | 163 |
| 2 (medieval) | 259 |
| 3 (ancient) | 34 |
| 4 (prehistory/traditional) | 17 |

## Remaining work (from `review-report`)

- **82 `needs_source`** events — bio/geo/title-only summaries
  awaiting evidence-backed rewrites.
- **141 `not_reviewed`** events — automated checks pass but no
  editorial assessment recorded.
- **201 `approximate_unverified` + 203 `established_unverified`**
  dates — need per-event source verification before promotion.
- **425 provisional types** — reviewed only where a correction was
  made; the rest await classification review.
- **All sources pending** — metadata verification is the next
  bottleneck; nothing downstream (claim support) can proceed until
  sources are accessed.
