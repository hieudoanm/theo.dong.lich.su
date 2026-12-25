# Vietnamese historical knowledge graph

`vietnam.yaml` is the canonical, hand-integrated graph data layer for Phase 8.
It is **not** a replacement for `packages/data/events/vietnam.yaml`, which
remains the canonical source for historical events.

## Scope

The initial graph is deliberately conservative: it contains only entities and
relationships that could be linked to existing canonical events and existing
source-registry records. It is incomplete by design. Absence of an entity or
relationship means "not yet integrated", not "historically absent".

## Evidence policy

Every relationship is a historical claim and carries evidence references to
existing event slugs and source-registry IDs. Positive support requires a
source whose registry verification is `content_accessed`. Where possible,
references also identify a structured claim in the event record.

Relationship statuses (`supported`, `partial`, `disputed`, `traditional`,
`unresolved`) describe the evidence-backed status of that specific edge. They
are not a general verification badge and must not be collapsed into one
"verified" category.

## Editing rules

- Use stable lowercase kebab-case IDs.
- Do not infer edges from co-occurrence or name similarity.
- Preserve traditional/disputed/partial states explicitly.
- Do not add new historical events merely to support the graph.
- Validate with `tdls-data graph-validate` before building frontend JSON.
- Generated `packages/landing/src/data/vietnam-knowledge-graph.json` must not
  be edited manually.
