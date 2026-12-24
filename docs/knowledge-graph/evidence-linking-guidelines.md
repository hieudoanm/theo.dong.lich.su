# Evidence-linking guidelines for the knowledge graph

1. A graph edge is a distinct historical claim. It must cite evidence that
   supports the edge itself, not merely evidence that the two endpoints exist.
2. Prefer, in order: canonical event slug + structured claim ID + source ID;
   canonical event slug + assessed citation + source ID; then canonical event
   slug + content-accessed source ID with an explicit locator and note.
3. Do not duplicate bibliographic metadata in graph YAML. Reference source IDs
   from the existing registry.
4. A pending or merely registered source cannot provide positive support. It
   can appear only in explanatory notes or unresolved work, not as a `supports`
   assessment.
5. If a source supports only part of an edge, use `partial` evidence and edge
   status `partial` or narrow the edge. Do not broaden the claim to fit the
   desired graph shape.
6. If credible evidence conflicts, keep the conflicting assessments visible and
   use `disputed` or `unresolved`. Do not create duplicate edges to hide the
   disagreement.
7. For traditional/legendary relationships, use edge status `traditional` and
   formulate the note as an account transmitted by tradition, not as a settled
   modern fact.
8. Temporal qualifiers describe when the relationship was historically true.
   They are independent of the publication date of modern evidence.
9. Approximate, lunar, traditional, disputed, and uncertain dates retain their
   precision/certainty. Export code must not promote them.
10. Co-occurrence in the same event is never sufficient evidence for a typed
    relationship.

Edge-level assessments must carry transparent provenance (`reviewer`,
`reviewer_type`, and `assessed_at`). `devin-cli` or similar identities are
automated editorial provenance, never human expert peer review.

## Phase 9 evidence modes

Every evidence entry must explicitly declare one of two modes:

- `claim_linked`: the entry inherits a specific structured claim assessment
  from the canonical event. The event, claim, source, assessment status,
  locator, reviewer provenance, and assessment date must reconcile exactly.
- `direct_source`: the entry uses a passage-level source reference without a
  structured claim. It must not carry `claim_id`, and it must include both a
  meaningful locator and a note explaining how the passage supports the edge.

Direct-source evidence is not claim-level evidence and must not be displayed
as such in metrics or the frontend. Human review is additive provenance stored
in `human_reviews`; it never overwrites the original automated assessment.
