# Canonical event and graph consistency — Phase 9

## Corrections completed

1. **1963 coup evidence mismatch fixed.** `rel-coup-overthrew-ngo-dinh-diem`
   now references `src-history-state-gov-044`, the source attached to the
   canonical `event-identity` assessment. `src-history-state-gov-063` remains
   appropriate only for the separate outcome claim concerning the killing of
   Diệm and Nhu.
2. **Đống Đa museum source wired back.** `src-baotanglichsutphcm-040` is now
   in the canonical citation list for `vn-dong-da-1789` with scoped support
   metadata.
3. **Mê Linh locator fixed.** The graph evidence now has a passage-level
   Hậu Hán thư locator and explanatory note instead of relying only on the
   event summary.
4. **Như Nguyệt and Văn Miếu canonical wiring.** `src-dvsktt-bk3-036` is now
   cited by `vn-nhu-nguyet-1077` and `vn-temple-of-literature-1070` because
   graph evidence relies on that registered source.
5. **Exact claim-linked inheritance.** Every claim-linked graph evidence entry
   now copies the exact canonical claim assessment status, reviewer,
   reviewer type, assessment date, and locator.

## Validator-enforced consistency rules

`tdls-data graph-validate` now rejects claim-linked evidence when:

- the event or claim does not exist;
- the specified source has no assessment for that claim;
- the graph assessment status differs from the canonical assessment;
- reviewer provenance differs from the canonical assessment;
- the locator differs from the canonical claim locator;
- positive support relies on a source not marked `content_accessed`.

Direct-source evidence is valid only when it is explicitly marked
`evidence_mode: direct_source`, has no `claim_id`, and carries both a locator
and an explanatory note.

## Current consistency result

Automated audit after integration found:

- exact claim/source mismatches: **0**;
- graph evidence sources missing from the corresponding canonical event
  citation list: **0**;
- positive support from pending sources: **0**.

This does not mean every citation is exhaustive. It means the references used
by the graph are now structurally wired back into the canonical event records.
