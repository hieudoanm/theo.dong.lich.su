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
