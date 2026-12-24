# Vietnamese historical knowledge graph

`vietnam.yaml` is the canonical, hand-integrated graph data layer introduced in Phase 8 and strengthened in Phase 9.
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
source whose registry verification is `content_accessed`. Evidence entries are explicitly either
`claim_linked` or `direct_source`. Claim-linked evidence must reconcile exactly
with the canonical structured claim assessment: source, assessment status,
locator, reviewer provenance, and assessment date. Direct-source evidence must
include a meaningful locator and an explanatory note and must not masquerade as
claim-level evidence.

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
- Record human review in optional `human_reviews`; never relabel automated
  assessments as human review.
- Generated `packages/landing/src/data/vietnam-knowledge-graph.json` must not
  be edited manually.
