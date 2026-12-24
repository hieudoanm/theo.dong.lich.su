# Phase 9 human-review protocol

## Principle

Automated graph assessments are editorial provenance, not independent human
expert review. Human review must be additive and must never overwrite the
original automated assessment.

## Data model

A relationship may contain optional `human_reviews` records:

```yaml
human_reviews:
- reviewer: reviewer-id
  reviewed_at: '2026-12-25'
  status: agrees
  evidence_index: 1
  note: Đã đối chiếu đoạn nguồn và phạm vi quan hệ.
```

`evidence_index` is 1-based. If omitted, the review applies to the relationship
as a whole.

Controlled statuses:

| Status | Meaning |
|---|---|
| `not_reviewed` | Explicit placeholder only; must not carry reviewer/date |
| `completed` | Human inspection completed without a narrower verdict |
| `agrees` | Reviewer agrees with the existing assessment |
| `proposes_correction` | Reviewer proposes a specific correction |
| `disagrees` | Reviewer disagrees with the existing assessment |
| `requests_research` | Reviewer cannot decide without more research |

## Required review report fields

For each reviewed relationship, the reviewer should record:

- relationship ID;
- source entity, relationship type, target entity;
- relationship wording and notes;
- canonical event slug;
- claim ID where present;
- source ID and locator;
- automated assessment and provenance;
- reviewer decision;
- reviewer note;
- remaining question or proposed correction.

## Validation rules

The graph validator now rejects:

- automated-looking reviewer identities in human review records;
- reviewer/date attached to a `not_reviewed` placeholder;
- unresolved `evidence_index` values;
- `proposes_correction` without a correction payload and explanatory note;
- `disagrees` or `requests_research` without a note or questions;
- invalid proposed assessment statuses.

A conflicting human review on a `supported` edge produces a warning rather
than silently changing either the edge status or the underlying automated
assessment. This preserves disagreement.

## Current review state

No human graph assessments have been performed. The production graph therefore
has **0 human reviews** and **73 relationships awaiting human review**.
