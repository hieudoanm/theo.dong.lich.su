# Phase 8 changelog — Vietnamese historical knowledge graph

Date: 2026-12-24/25.

## Added

- `docs/knowledge-graph/phase-8-readiness.md` — measured readiness audit of the
  canonical event dataset, evidence coverage, review coverage, unresolved
  conflicts, and graph inclusion criteria.
- `docs/knowledge-graph/phase-8-design.md` — graph architecture, schema,
  temporal model, evidence model, validation/export flow, and frontend
  integration boundaries.
- `docs/knowledge-graph/relationship-taxonomy.md` — controlled entity types,
  relationship types, endpoint compatibility, direction, temporal and evidence
  requirements.
- `docs/knowledge-graph/evidence-linking-guidelines.md` — evidence policy for
  graph edges as distinct historical claims.
- `docs/knowledge-graph/entity-inventory.md` — measured inventory of the
  initial 51 graph entities and their canonical-event associations.
- `docs/knowledge-graph/entity-resolution-decisions.md` — identity and alias
  reconciliation decisions, deferred entities, and known modeling limits.
- `docs/knowledge-graph/phase-8-report.md` — final measured implementation
  report.
- `packages/data/knowledge-graph/vietnam.yaml` — initial conservative
  evidence-linked graph layer with 51 entities and 50 relationships.
- `packages/data/knowledge-graph/README.md` — canonical graph scope and editing
  rules.
- `graph_models.py`, `graph.py`, and `graph_export.py` — schema constants,
  graph validation, deterministic export, event/source indexes, evidence and
  temporal statistics.
- `tdls-data graph-validate`, `tdls-data graph-build`, and
  `tdls-data graph-report`, with root `pnpm data:graph-*` wrappers.
- Python graph regression tests covering schema constants, validation,
  temporal semantics, evidence/provenance rules, production integrity, and
  deterministic export.
- `/graph` frontend explorer with overview-first entity browsing, search,
  entity/relationship/status/period filters, immediate-neighborhood SVG,
  keyboard-operable nodes and edges, zoom/pan/reset controls, canonical-event
  links, evidence details, provenance, and status-specific labels/icons/dash
  styles.
- Frontend graph tests and fixtures covering all five relationship statuses,
  including disputed/traditional visual distinctions and the absence of false
  verification badges.
- Header navigation, localized metadata/copy, and sitemap integration for
  `/graph`.
- CI steps for canonical validation, review validation, graph validation,
  Python tests, reproducible event/graph data generation, frontend checks, and
  static build.

## Coordinator integration decisions

- The canonical event dataset remains authoritative for events. Graph event
  entities are references to existing event slugs, not new event records.
- Thăng Long/Đại La and Hà Nội are represented as one place entity
  (`place-ha-noi`) with historical name variants, avoiding duplicate place
  identity solely because of historical versus modern names.
- Đại Cồ Việt/Đại Việt continuity is represented by one provisional polity
  entity (`polity-dai-viet`) pending a fuller polity-continuity model.
- The Quảng Ngãi/generic modern place namespace was not expanded; only places
  directly evidenced in selected relationships are included.
- The 1963 coup edge uses a provisional organization entity for the coup
  generals rather than pretending the abstract event itself was a historical
  actor. The edge does not assign responsibility for the killing of Diệm and
  Nhu.
- The partial Long Biên control inference was removed and replaced by the
  narrower, directly evidenced Đông Hán control of Giao Chỉ after 43.
- `vn-ly-thanh-tong-1054` is excluded pending correction of its internally
  suspect succession sentence.
- Positive edge evidence must reference `content_accessed` sources and carry
  explicit automated/human reviewer provenance.
- Generated `vietnam-knowledge-graph.json` remains gitignored, reproducible,
  and excluded from Prettier checks just like the generated event JSON.
