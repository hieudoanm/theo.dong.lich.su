# Phase 9 Baseline — Evidence Integrity Audit

Date: 2026-12-25

This baseline was produced by reading the canonical YAML files directly rather
than trusting the Phase 8 report.

## Actual repository counts

| Metric | Actual count |
|---|---:|
| Canonical events | 467 |
| Source registry entries | 70 |
| Review records | 467 |
| Graph entities | 51 |
| Approved graph entities | 48 |
| Provisional graph entities | 3 |
| Graph relationships | 50 |
| Graph evidence entries | 53 |
| Relationships with any structured claim reference | 22 |
| Relationships using direct-source evidence only | 28 |
| Events with structured claims | 27 |
| Structured claims in canonical events | 123 |
| Canonical claim assessments | 125 |
| Events represented as graph event entities | 16 |
| Events referenced through graph evidence or event entities | 19 |

## Distribution details

### Graph entities

| Type | Count |
|---|---:|
| event | 16 |
| person | 10 |
| place | 10 |
| polity | 7 |
| organization | 6 |
| dynasty | 2 |

### Graph relationships

| Type | Count |
|---|---:|
| participated_in | 15 |
| occurred_at | 10 |
| fought_against | 6 |
| resulted_in | 5 |
| ruled | 4 |
| led_by | 2 |
| founded | 2 |
| controlled | 1 |
| capital_of | 1 |
| moved_capital_to | 1 |
| commanded | 1 |
| contributed_to | 1 |
| overthrew | 1 |

All 50 production relationships are currently `supported`. No production
relationship is marked `partial`, `disputed`, `traditional`, or `unresolved`.

### Evidence and provenance

- Graph evidence assessments: 53 `supports`.
- Graph evidence reviewer type: 53 `automated`; reviewer `devin-cli`.
- Human graph evidence assessments: 0.
- Canonical claim assessments: 121 `supports`, 2 `cannot_assess`, 1 `partial`,
  1 `contradicts`.
- Canonical claim reviewer type: all 125 are automated.
- Source registry verification: 63 `content_accessed`, 7 `pending`.
- All 53 graph-referenced sources are `content_accessed`.

### Canonical review statuses

| Status | Count |
|---|---:|
| content_reviewed | 266 |
| needs_source | 63 |
| not_reviewed | 61 |
| fully_reviewed | 41 |
| date_reviewed | 21 |
| partially_reviewed | 11 |
| disputed | 4 |

## Confirmed evidence mismatches

1. `rel-coup-overthrew-ngo-dinh-diem` references claim `event-identity` on
   `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963` with source
   `src-history-state-gov-063`. The canonical `event-identity` assessment is
   instead for `src-history-state-gov-044`; `src-history-state-gov-063`
   supports the separate `outcome` claim.
2. Four Đống Đa graph evidence entries use `src-baotanglichsutphcm-040`, but
   that source is not present in the canonical event citation list for
   `vn-dong-da-1789`:
   - `rel-dong-da-led-by-nguyen-hue`
   - `rel-dong-da-occurred-dong-da`
   - `rel-nguyen-hue-commanded-tay-son-army`
   - `rel-tay-son-fought-quan-thanh-1789`

## Existing validation status before Phase 9 edits

The legacy validation commands pass:

- `pnpm data:validate`: exit 0, 467 events in 13 eras.
- `pnpm data:review-check`: exit 0, 467/467 review records valid.
- `pnpm data:graph-validate`: exit 0, 51 entities and 50 relationships.

The current graph validator passes despite the confirmed claim/source mismatch,
because it checks that `claim_id` exists but does not reconcile the referenced
source and assessment with the canonical claim assessment.

## Phase 8 report comparison

The central Phase 8 counts match the actual YAML data: 51 entities, 50
relationships, 53 evidence entries, 22 relationships with structured claim
references, 28 direct-source-only relationships, zero human evidence
assessments, 16 represented event entities, and 19 referenced events. The
readiness-derived eligibility counts (34 initially eligible, 18 eligible but
not represented as event entities) were not independently recalculated here;
they remain documented planning metrics rather than validator outputs.

## Existing ambiguities and limitations

- Pre-modern graph evidence is mostly direct-source evidence rather than
  structured claim-level evidence.
- Automated provenance is correctly recorded but can be mistaken for broader
  historical verification unless the interface distinguishes it clearly.
- The graph has no production examples of uncertainty statuses even though
  the underlying canonical dataset contains traditional, disputed, uncertain,
  approximate, and partially assessed material.
- 26 relationships lack a separate `valid_time`; event dates may be used only
  as contextual proxies, not as proof of relationship validity.
- Three entities remain provisional and are documented in the Phase 8 entity
  resolution decisions.
