# Phase 9 report — evidence integrity, historical coverage and human review

Date: 2026-12-25

## Executive summary

Phase 9 prioritised historical defensibility over graph size. The production
graph expanded moderately, but more importantly its evidence model is now
stricter:

- every claim-linked graph evidence entry reconciles exactly with the
  canonical event claim assessment;
- direct-source evidence is explicit rather than pretending to be claim-level
  evidence;
- positive support cannot rely on a pending source;
- automated provenance cannot be relabelled as human review;
- relationship statuses are constrained by linked evidence outcomes;
- valid time preserves precision/certainty and is not promoted to exact dates;
- the frontend exposes evidence mode, provenance, verification state, human
  review state, temporal qualifiers, and inherited event-time approximations.

The known Phase 8 evidence defects have been corrected. In particular, the
1963 coup relationship now references the correct canonical source assessment
rather than the source for the separate death/outcome claim.

## Baseline versus final counts

| Metric | Phase 8 baseline | Phase 9 final |
|---|---:|---:|
| Canonical events | 467 | 467 |
| Source registry entries | 70 | 70 |
| Review records | 467 | 467 |
| Graph entities | 51 | 72 |
| Approved entities | 48 | 59 |
| Provisional entities | 3 | 13 |
| Graph relationships | 50 | 75 |
| Graph evidence entries | 53 | 78 |
| Relationships with any structured claim evidence | 22 | 42 |
| Relationships using any direct-source evidence | 28 | 34 |
| Relationships using direct-source evidence only | 28 | 33 |
| Canonical events with structured claims | 27 | 34 |
| Structured canonical claims | 123 | 147 |
| Canonical claim assessments | 125 | 150 |
| Events represented as graph event entities | 16 | 25 |
| Canonical events referenced in graph evidence/index | 19 | 28 |
| Human graph reviews | 0 | 0 |
| Relationships awaiting human review | 50 | 75 |

The increase in provisional entities is deliberate: Phase 9 integrated
traditional and incompletely reviewed identities without upgrading them to
approved status.

## Final graph distributions

### Entity types

| Type | Count |
|---|---:|
| event | 25 |
| person | 17 |
| place | 10 |
| polity | 10 |
| organization | 6 |
| dynasty | 2 |
| institution | 2 |

### Relationship statuses

| Status | Count | Meaning in this graph |
|---|---:|---|
| supported | 65 | complete relationship wording supported by linked evidence |
| partial | 5 | only part of the wording/scope is supported or the base event is under-reviewed |
| traditional | 5 | traditional attribution represented as tradition, not modern certainty |
| disputed | 0 | no production edge currently carries a formal disputed status |
| unresolved | 0 | no production edge currently carries a formal unresolved status |

The zero disputed/unresolved count is not a claim that Vietnamese history is
undisputed. It means this iteration did not force such examples into the
production graph without suitable evidence modelling.

### Evidence assessments

| Evidence dimension | Count |
|---|---:|
| `supports` | 73 |
| `partial` | 5 |
| `contradicts` | 0 |
| `cannot_assess` | 0 |
| claim-linked entries | 44 |
| direct-source entries | 34 |
| automated entries | 78 |
| human entries | 0 |
| entries using content-accessed sources | 73 |
| entries using pending sources | 5 |
| positive entries using pending sources | 0 |

The five pending-source entries are non-positive partial evidence for traditional
edges. Pending sources can still appear in non-positive or explanatory evidence
where the schema permits it; they cannot provide positive support.

### Temporal coverage

- Relationships with explicit valid time: 40.
- Relationships without explicit valid time: 35.
- Precision among explicit valid times: 24 year, 15 day, 1 month.
- Certainty among explicit valid times: 31 established, 4 approximate, 5
  traditional.
- Entities without relationships: 0.

## Evidence reconciliation corrections

### 1963 coup

`rel-coup-overthrew-ngo-dinh-diem` previously cited claim `event-identity`
with `src-history-state-gov-063`, while the canonical assessment for that
claim was attached to `src-history-state-gov-044`. The graph now references
`src-history-state-gov-044` for the overthrow/identity evidence. The other
source remains scoped to the separate outcome claim concerning the killing of
Diệm and Nhu.

### Đống Đa

The registered museum source `src-baotanglichsutphcm-040` is now present in
the canonical `vn-dong-da-1789` citation list with scoped notes. The graph no
longer relies on a source that materially supports the event but is absent
from the canonical event's citations.

### Mê Linh

The positive Mê Linh evidence now carries a passage-level Hậu Hán thư locator
and explanatory note. It no longer relies only on the event summary.

### Canonical wiring audit

Final automated audit results:

- exact claim/source mismatches: 0;
- graph evidence source missing from corresponding canonical event citation
  list: 0;
- positive graph support relying on a pending source: 0.

## Validator and schema changes

`packages/data/src/theo_dong_lich_su_data/graph.py` now validates exact
claim-linked reconciliation:

1. canonical event exists;
2. claim exists;
3. source exists;
4. the claim has an assessment for that exact source;
5. assessment status matches exactly;
6. locator matches the canonical claim locator;
7. reviewer, reviewer type, and assessment date match;
8. positive support requires `content_accessed` source verification.

Evidence mode is explicit. Direct-source evidence must be marked
`evidence_mode: direct_source`, must not carry a claim ID, and must include
both locator and explanatory note.

Relationship statuses are no longer allowed to be strengthened merely because
no contradictory evidence was found. In particular, `supported` requires
positive support and rejects unresolved partial or contradictory evidence;
`traditional` cannot be supported by positive non-traditional evidence alone.

Temporal validation rejects impossible ordering, missing starts/ends in forms
that imply false precision, and invalid combinations of precision/certainty.
Errors now state when an end definitely precedes a start rather than treating
all approximate dates as exact.

Human review is represented as additive relationship-level `human_reviews`
records. It does not overwrite evidence assessments.

## Pre-modern evidence work

Seven candidate events were responsibly upgraded:

| Event | Claims added/improved |
|---|---:|
| `vn-hai-ba-trung-40` | 4 |
| `vn-ma-vien-43` | 3 |
| `vn-dai-co-viet-968` | 3 |
| `vn-hoa-lu-capital-968` | 3 |
| `vn-ly-cong-uan-1009` | 3 |
| `vn-thang-long-1010` | 3 |
| `vn-dong-da-1789` | 5 |
| **Total** | **24** |

This added 25 claim assessments because `vn-ly-cong-uan-1009` has two source
assessments for event identity.

Four candidates were deferred because no registered content-accessed source
covered them adequately: `vn-bach-dang-1288`, `vn-lam-son-1418`,
`vn-chi-lang-1427`, and `vn-binh-ngo-dai-cao-1428`.

No new source registry entries were added. Existing registered sources were
reused. No traditional claim was promoted into modern established certainty.

Detailed reports are in:

- `docs/knowledge-graph/phase-9/premodern-selection.md`
- `docs/knowledge-graph/phase-9/premodern-evidence-report.md`
- `docs/knowledge-graph/phase-9/unresolved-historical-claims.md`

## Human review provenance

The graph now has a validated human-review protocol and schema. No human
reviews were fabricated. Consequently:

- human graph assessments: 0;
- relationships with human review: 0;
- relationships awaiting human review: 75;
- conflicting human/automated review pairs: 0.

Automated assessments remain `reviewer: devin-cli` and
`reviewer_type: automated`. Human review, when it occurs, must be represented
separately in `human_reviews` and can agree, disagree, propose corrections,
or request research without erasing the original assessment.

See `docs/knowledge-graph/phase-9/human-review-protocol.md`.

## Graph expansion

The graph grew by 21 entities and 25 relationships. Expansion was selective
and concentrated around evidence that was already registered and accessible.

Major additions include:

- Lý Thường Kiệt;
- Lý Nhân Tông;
- Lý Thánh Tông;
- Lê Hoàn;
- Tôn Sĩ Nghị;
- provisional Phùng Hưng;
- provisional Bà Triệu;
- Quốc Tử Giám;
- provisional Văn Miếu;
- nhà Tống, nhà Đường, and nhà Đông Ngô as Vietnamese-history belligerents;
- event-reference entities for the Tống–Việt war, Ung Châu, Như Nguyệt,
  Quốc Tử Giám, Văn Miếu, Phùng Hưng, Bà Triệu, twelve sứ quân, and Lê Hoàn's
  accession.

Traditional relationships are represented for Phùng Hưng, Bà Triệu, and the
twelve sứ quân tradition. They are `traditional`, not `supported`.

Deferred high-value cases include Trần Hưng Đạo, Lê Lợi, Nguyễn Trãi, Gia
Long, and the strongest Lam Sơn/Bình Ngô edges because the necessary sources
are not yet registered and content-accessed.

Detailed records:

- `docs/knowledge-graph/phase-9/entity-expansion.md`
- `docs/knowledge-graph/phase-9/relationship-expansion.md`
- `docs/knowledge-graph/phase-9/rejected-relationship-proposals.md`

## Temporal correctness and frontend changes

The frontend now separates:

- the relationship's own valid time;
- the associated canonical event period;
- inherited event-date approximations used only for coarse filtering.

`resolveRelationshipPeriod()` reports whether a period is explicit, inherited
from an event endpoint, inherited from evidence context, or unknown. Period
filtering uses range-overlap semantics rather than treating a start year as an
exact point of truth. Relationships with no temporal information do not match
an active period filter.

The evidence inspector displays:

- relationship status;
- evidence assessment;
- claim-linked versus direct-source evidence mode;
- automated/human reviewer type;
- human review status;
- source verification state;
- valid-time precision, certainty, and calendar;
- warning when automated evidence has no human review.

Both English and Vietnamese labels were updated. No label claims “expert
verified” or “historically verified” merely because an automated assessment
exists.

Accessibility patterns were retained: textual badges supplement color,
controls remain keyboard accessible, and both languages are tested.

## Reporting and metrics

`tdls-data graph-report` now reports separate dimensions rather than one
misleading positive percentage:

- entity and relationship type/status distributions;
- evidence assessment status;
- evidence mode;
- reviewer type;
- source verification state;
- human review status;
- relationships with/without human review;
- conflicting human review counts;
- represented and evidence-only event coverage;
- claim-level/direct-source coverage;
- relationships without supporting evidence;
- temporal valid-time coverage, precision, certainty, and year bounds.

## Test and verification results

Final local verification:

| Check | Result |
|---|---|
| `pnpm data:validate` | passed — 467 events, 13 eras |
| `pnpm data:review-check` | passed — 467/467 review records |
| `pnpm data:graph-validate` | passed — 72 entities, 75 relationships |
| `pnpm data:test` | passed — **185 passed** |
| `pnpm data:build` | passed — graph JSON exported |
| `pnpm typecheck` | passed |
| `pnpm lint` | passed |
| `pnpm test` | passed — **41 files, 174 tests** |
| `pnpm format:check` | passed |
| `pnpm build` | passed — **489 static pages** |

One intermediate Python test failure occurred because a hard-coded expected
relationship count still said 73 after two final integration edges were added;
the fixture expectation was corrected to 75 and the final suite passes.

## CI integration

The existing CI sequence already has the required ordering:

1. canonical data validation;
2. review validation;
3. graph validation;
4. Python tests;
5. data and graph build;
6. typecheck;
7. lint;
8. frontend tests;
9. static production build.

Because exact evidence reconciliation is now part of `graph-validate`, the
existing `pnpm data:graph-validate` CI step enforces it. No redundant workflow
was added.

## Remaining historical uncertainties

- Trần-era and Lam Sơn expansion remains blocked on source registration.
- The Mã Viện actions claim is intentionally partial.
- Như Nguyệt has no outcome/winner edge.
- Văn Miếu remains provisional/partial because the underlying canonical event
  is under-reviewed.
- Phùng Hưng, Bà Triệu, and the twelve sứ quân are represented as tradition.
- Văn Lang, Âu Lạc, Cổ Loa attribution, and Trịnh–Nguyễn responsibility are
  deferred rather than forced into supported relationships.
- There is still no actual human expert review; the workflow exists but has
  not been executed.

## Recommended Phase 10

1. Register and access primary or scholarly sources for Bạch Đằng 1288,
   Lam Sơn 1418, Chi Lăng 1427, and Bình Ngô đại cáo.
2. Conduct real human review using the Phase 9 protocol, starting with
   relationships whose evidence is partial or traditional.
3. Expand Trần/Lê/Nguyễn coverage only after those sources are available.
4. Model disputed interpretations explicitly rather than merely omitting them.
5. Improve source metadata warnings without weakening verification rules.
6. Consider a human-review submission interface only after the data workflow
   has been exercised manually.
