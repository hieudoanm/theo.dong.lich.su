# Phase 8 report — Vietnamese historical knowledge graph

Date: 2026-12-25.

## Implementation summary

Phase 8 adds a small, conservative, evidence-linked knowledge-graph layer for
Vietnamese history. The existing canonical event dataset remains the authority
for events; the graph is an additional navigation and evidence-transparency
layer. It does not introduce a graph database, an external graph service, new
canonical historical events, or automatic relationship generation.

Implemented pieces:

1. Canonical graph YAML at `packages/data/knowledge-graph/vietnam.yaml`.
2. Controlled entity and relationship schema (`knowledge-graph/v1`).
3. Python loading, structural validation, endpoint-type validation, temporal
   validation, evidence/provenance validation, deterministic export, report
   statistics, and CLI commands.
4. Generated frontend JSON at
   `packages/landing/src/data/vietnam-knowledge-graph.json` (gitignored and
   reproducible).
5. Read-only `/graph` explorer with search, filters, focused neighborhood
   visualization, entity details, relationship details, evidence details,
   provenance, canonical-event links, and keyboard-accessible controls.
6. CI integration for canonical validation, review validation, graph
   validation, reproducible data builds, Python tests, frontend lint/typecheck,
   frontend tests, and static production build.
7. Documentation for readiness, architecture, entity inventory/resolution,
   relationship taxonomy, evidence-linking rules, and changelog.

## Final measured counts

### Entity counts

| Metric | Count |
|---|---:|
| Total entities | **51** |
| `person` | 10 |
| `polity` | 7 |
| `dynasty` | 2 |
| `place` | 10 |
| `organization` | 6 |
| `event` | 16 |
| `institution` | 0 |
| `concept` | 0 |
| Approved entities | **48** |
| Provisional entities | **3** |
| Ambiguous entities | **0** |
| Rejected entities present in production graph | **0** |
| Entities without relationships | **0** |

The three provisional entities are the deliberately unresolved modeling cases
recorded in `entity-resolution-decisions.md`: the continuous Đại Cồ
Việt/Đại Việt polity node, the campaign-scoped Qing force, and the role-scoped
1963 coup-generals group.

### Relationship counts

| Relationship type | Count |
|---|---:|
| `participated_in` | 15 |
| `occurred_at` | 10 |
| `fought_against` | 6 |
| `resulted_in` | 5 |
| `ruled` | 4 |
| `led_by` | 2 |
| `founded` | 2 |
| `capital_of` | 1 |
| `commanded` | 1 |
| `contributed_to` | 1 |
| `controlled` | 1 |
| `moved_capital_to` | 1 |
| `overthrew` | 1 |
| **Total relationships** | **50** |

### Relationship evidence status counts

| Edge status | Count |
|---|---:|
| `supported` | **50** |
| `partial` | **0** |
| `disputed` | **0** |
| `traditional` | **0** |
| `unresolved` | **0** |

This zero distribution is deliberate but limited: the first production graph
integrates only narrowly scoped positive edges. It does **not** mean Vietnamese
history has no disputed, traditional, partial, or unresolved relationships.
The schema, validator, fixtures, filters, visual encoding, and frontend tests
all implement those states; future graph expansion must use them rather than
normalizing uncertainty to `supported`.

### Evidence coverage

| Metric | Count |
|---|---:|
| Evidence entries on relationships | **53** |
| Evidence entries with `supports` assessment | 53 |
| Evidence entries with `partial` assessment | 0 |
| Evidence entries with `contradicts` assessment | 0 |
| Evidence entries with `cannot_assess` assessment | 0 |
| Distinct source-registry IDs cited | **15** |
| Relationships with at least one structured claim reference | **22** |
| Relationships without claim-level evidence | 28 |
| Relationships without positive supporting evidence | **0** |
| Evidence entries missing reviewer provenance | **0** |
| Human evidence assessments | **0** |
| Automated evidence assessments | **53** |

“Supported” means traceable support under the current automated editorial
evidence model. It is not human expert verification. Claim-level coverage is
still uneven because most pre-modern canonical events do not yet have structured
per-claim assessments; those edges use explicit locators/notes against
content-accessed chronicle or registry sources instead.

### Event coverage

| Metric | Count |
|---|---:|
| Canonical events in dataset | 467 |
| Events represented as graph `event` entities | **16** |
| Canonical events referenced anywhere in graph evidence/index | **19** |
| Initially eligible events documented in readiness report | **34** |
| Eligible but not represented as graph `event` entities | **18** |
| Eligible but not referenced even in evidence/index | 15 |

The strict headline metric uses event-reference nodes. The 19-event evidence
index additionally includes `vn-thang-long-1010`, `vn-hoa-lu-capital-968`, and
`vn-dinh-bo-linh-cung-con-trai-bi-sat-hai-979`, which provide evidence or
temporal endpoints but are not themselves graph event nodes.

### Temporal coverage

| Metric | Count / value |
|---|---:|
| Relationships with explicit `valid_time` | **24** |
| Relationships without separate `valid_time` | **26** |
| Earliest explicit valid-time start year | 40 |
| Latest explicit valid-time end/start fallback year | 1972 |
| Explicit day precision | 13 |
| Explicit month precision | 1 |
| Explicit year precision | 10 |
| Explicit `established` certainty | 24 |

A null `valid_time` is not promoted to an exact date. The frontend either shows
that no separate temporal qualification is recorded or uses canonical-event
context only for filtering; precision and certainty are not rewritten.

## Architectural decisions

1. **Canonical events remain canonical.** Graph event entities are reference
   nodes keyed by existing `event_slug` values. They do not duplicate event
   titles, dates, summaries, citations, or claims as a parallel event database.
2. **Edges are claims, not co-occurrence.** Validation requires endpoint
   references, controlled types, explicit evidence, provenance, and consistency
   between evidence status and edge status.
3. **Positive evidence requires accessed content.** A `supports` evidence entry
   cannot cite a merely pending or registered source.
4. **Temporal qualifiers are relationship-time.** `valid_time` is independent
   of source publication dates and canonical event dates. Approximate or
   uncertain chronology must not be promoted.
5. **Coverage is subordinate to defensibility.** Important people, dynasties,
   institutions, and concepts remain absent when the current evidence cannot
   support a precise typed edge.
6. **No graph dependency was added.** The frontend uses React and inline SVG,
   focused on a selected entity's first-degree neighborhood instead of a dense
   full-network rendering.
7. **Generated graph JSON is disposable.** `pnpm data:build` reproducibly
   generates both the existing event JSON and the graph JSON. Neither generated
   artifact is committed.
8. **No graph database or service was introduced.** The static-export frontend
   consumes deterministic JSON.

## Historical ambiguities and unresolved identity issues

Preserved or deferred issues include:

- Đại Cồ Việt/Đại Việt continuity is a provisional graph-modeling node rather
  than a claim that the renaming/continuity problem is settled.
- Thăng Long/Đại La/Hà Nội is one geographical place node with temporal name
  variants; this is a pragmatic resolution, not a claim that the administrative
  names were interchangeable in every period.
- Quốc gia Việt Nam and Việt Nam Cộng hòa are distinct polities.
- The 1789 Qing force is campaign-scoped and provisional, not a normalized
  permanent “Qing army” authority record.
- The 1963 coup-generals entity is collective and provisional; individual
  participants, command structure, and responsibility for the killing of Diệm
  and Nhu remain unmodeled.
- Trần Hưng Đạo, Lê Lợi, Nguyễn Trãi, Nguyễn Phúc Ánh/Gia Long, Lý Thường
  Kiệt, Văn Miếu/Quốc Tử Giám, Bà Triệu, Phùng Hưng, and broader concepts are
  deferred for the reasons documented in `entity-resolution-decisions.md`.
- The corrupt “year 100” records, unresolved Gulf of Tonkin claims, B-52 loss
  discrepancies, and the internally suspect `vn-ly-thanh-tong-1054` succession
  sentence remain exclusions or limitations rather than graph edges.
- No human expert has reviewed the graph. All current edge evidence provenance
  is automated editorial assessment.

## Frontend implementation and performance

The `/graph` route is statically exported. The first view is an overview and
entity browser rather than the entire graph at maximum detail. Selecting an
entity shows only its filtered first-degree neighborhood. This avoids an
unreadable dense network and keeps rendering cost predictable.

Implemented interactions:

- entity search across names, variants, and descriptions;
- entity-type filter;
- relationship-type filter;
- evidence-status filter;
- minimum/maximum start-year filter;
- reset filters;
- selectable entities and relationships;
- directional arrows;
- zoom in/out, directional panning, and reset view;
- keyboard activation of SVG entities and edges;
- empty graph, no-results, and no-visible-relationship states;
- canonical-event links;
- evidence locator, note, claim, source, assessment, and provenance display.

Relationship states are distinguished by text, icons, badges, and SVG dash
patterns rather than color alone. Since the production graph currently has only
`supported` edges, the non-supported render states are exercised through the
frontend fixture suite rather than production examples.

Observed static-output sizes after the final graph export were approximately:

- generated graph JSON: **79.8 KB**;
- generated canonical event JSON: **729 KB** (pre-existing dataset scale);
- static `/graph/index.html`: approximately **47 KB** in the final static build.

The graph page did not add a large visualization dependency and did not change
the timeline data model or gameplay behavior.

## CI and reproducibility

`.github/workflows/ci-landing.yaml` now performs, in order:

1. install pinned dependencies;
2. canonical data validation;
3. review-record validation;
4. graph validation;
5. Python data tests;
6. event and graph data builds;
7. TypeScript typecheck;
8. ESLint;
9. frontend tests;
10. static production build.

The generated JSON files are not committed, so artifact drift is avoided by
regeneration rather than by comparing committed generated files.

## Verification results

Final local verification:

| Command | Result |
|---|---|
| `pnpm data:validate` | Passed — 467 events in 13 eras |
| `pnpm data:review-check` | Passed — 467/467 review records valid |
| `pnpm data:graph-validate` | Passed — 51 entities, 50 relationships, 0 graph errors |
| `pnpm data:graph-report` | Passed — counts/statistics reported above |
| `pnpm data:test` | **164 passed** |
| `pnpm data:build` | Passed — event JSON and graph JSON regenerated |
| `pnpm typecheck` | Passed |
| `pnpm lint` | Passed |
| `pnpm test` | **40 test files passed; 146 tests passed** |
| `pnpm format:check` | Passed |
| `pnpm build` | Passed — **489 static pages generated**, including `/graph` |

The existing data validation still emits non-fatal source-metadata warnings
for missing authors/years. Those are pre-existing upstream data-quality
warnings, not graph integrity errors.

## Acceptance-criteria assessment

- Versioned graph schema: **met** (`knowledge-graph/v1`).
- Controlled entity and relationship types: **met**.
- Stable lowercase kebab-case IDs: **met**.
- Explicit direction, temporal qualifiers, and evidence references: **met**.
- Dangling event/entity/source/claim references rejected: **met**.
- Supported/partial/disputed/traditional/unresolved states distinguishable:
  **met in schema, validation, fixtures, filters, and rendering**; production
  data currently uses only `supported`.
- No production relationship marked supported solely because of co-occurrence:
  **met by policy and validator design**; edges were hand-narrowed and require
  positive evidence, though ongoing human review is still needed.
- Competing interpretations remain visible: **partially met**. The mechanisms
  are implemented, but the initial conservative graph contains no production
  disputed edges. Broader unresolved canonical issues are documented and
  excluded rather than silently normalized.
- Existing timeline remains functional: **met**; all frontend tests and the
  production build pass.
- No significant dependency/infrastructure expansion: **met**.

## Known limitations

1. The graph is very small relative to the 467-event dataset.
2. Only 16 canonical events have graph event nodes; 19 canonical events are
   referenced in evidence/indexes.
3. 28 of 50 relationships lack structured claim-level references even though
   they do have content-accessed source support and explicit notes/locators.
4. 26 relationships have no separate `valid_time`; temporal filtering uses
   canonical event context cautiously instead of inventing precision.
5. All graph evidence assessments are automated. There is no human expert
   review.
6. Production data has no examples of `partial`, `disputed`, `traditional`, or
   `unresolved` edges, so those important historical states are currently only
   schema/UI/test capabilities.
7. The visual explorer is intentionally neighborhood-focused; it is not a
   full-graph layout, graph analytics system, or editing interface.
8. Source metadata warnings remain in the canonical dataset and are not hidden
   by graph validation.
9. One claim-reference mismatch remains visible in the 1963 coup data:
   `rel-coup-overthrew-ngo-dinh-diem` cites claim `event-identity` with
   `src-history-state-gov-063`, while the canonical structured assessment for
   that claim is attached to `src-history-state-gov-044` (source 063 supports
   the later death/outcome evidence instead). Current validation checks claim
   existence but does not yet enforce exact source/status reconciliation.
10. The 1789 graph edges cite the content-accessed museum source
    `src-baotanglichsutphcm-040`, while the canonical `vn-dong-da-1789` event
    still carries only the broader Britannica citation in its source list. This
    is canonical-wiring debt, not a graph validation failure.
11. The Mê Linh `occurred_at` edge has one positive evidence entry without an
    explicit passage locator; it relies on a note about the reviewed canonical
    Hậu Hán thư summary. The other 52 evidence entries have locators.
12. The `/graph` page shows counts and cautious copy but does not yet display
    an explicit “16 of 467 canonical events” limited-coverage warning.

## Recommended next phase

Recommended Phase 9 priorities:

1. Add structured claim-level evidence for the pre-modern anchor events before
   expanding ancient/medieval graph coverage.
2. Integrate the remaining eligible events only where a specific typed edge is
   directly supported; do not optimize for node/edge counts.
3. Add carefully qualified `traditional` and `disputed` edges for records such
   as Bà Triệu, Phùng Hưng, Văn Lang/Âu Lạc, Ung Châu, or Như Nguyệt only when
   the edge wording preserves the actual uncertainty.
4. Reconcile high-value deferred identities: Trần Hưng Đạo/Trần Quốc Tuấn,
   Lê Lợi/Lê Thái Tổ, Nguyễn Phúc Ánh/Gia Long, Nguyễn Trãi, and Văn Miếu/Quốc
   Tử Giám.
5. Improve canonical event-to-citation and claim wiring where graph evidence
   currently uses a registry source more precise than the canonical event's
   broad citation list, including the 1789 museum-source and 1963
   `event-identity` cases.
6. Add human expert review as a separate provenance class; do not relabel
   automated assessments.
7. Consider richer multi-hop exploration only after the first-degree data model
   has broader evidence-backed coverage.
