# Phase 4 — Historical Evidence Verification and Editorial Completion: Design

Phase 4 turns the Phase 3 editorial framework into a reproducible
verification workflow and applies a systematic editorial pass over the
dataset. The governing principle: **editorial completion is not
historical certainty**. A record can be fully reviewed while its date
stays disputed or its sources stay pending — provided the uncertainty
is explicit.

## 1. Review-record model

Explicit editorial records live in `packages/data/reviews/vietnam.yaml`
(`reviews.py`), one record per event:

| Field | Meaning |
|---|---|
| `slug` | event slug (must exist in `events/vietnam.yaml`) |
| `status` | overall review status (vocabulary below) |
| `reviewer` / `reviewed_at` | supplied only by an actual review operation; left empty otherwise — never fabricated |
| `batch` | Phase 4 batch 1–4 derived from the event's era |
| `assessments` | per-dimension judgements |
| `notes` / `questions` | reviewer notes and open questions |

### Review statuses

| Status | Qualifies when |
|---|---|
| `not_reviewed` | no editorial assessment recorded |
| `needs_source` | identity/description cannot stand without evidence (bio-intro, title-only, geo-intro summaries) |
| `source_found` | a promising source was located but not yet assessed |
| `date_reviewed` | chronology assessed; content untouched |
| `content_reviewed` | description/type/identity assessed and corrected or confirmed |
| `fully_reviewed` | all dimensions assessed **and** evidence gaps documented or resolved |
| `disputed` | a historical disagreement is preserved on purpose |
| `unverifiable` | assessed and found unverifiable with available evidence |

### Per-dimension assessments

`identity`, `date`, `content`, `type`, `sources`,
`historical_status` — each uses a controlled vocabulary
(`ASSESSMENT_VOCABULARY` in `reviews.py`). `unassessed` means the
dimension was never looked at; anything else is a recorded judgement.

## 2. Three distinct operations

The model deliberately separates:

1. **Automated checks** — `pipeline._content_warnings` and the heuristic
   fallback in `review.py` flag candidates (bio-intro summaries,
   truncated text, missing citations, approximate dates). They never
   mark anything reviewed.
2. **Editorial review** — a reviewer assesses identity, chronology,
   description, classification and evidence, and writes a review record.
3. **Evidence verification** — per-source `verification` lifecycle and
   per-citation `claim_status` record how far the *evidence* was
   checked.

A well-formed summary is not evidence of review; a source URL is not
evidence of support.

## 3. Source verification lifecycle (Workstream B)

`verification` on a registry source expresses how far *the source
itself* has been checked:

`pending` → `discovered` → `metadata_verified` → `content_accessed`,
plus terminal `unverifiable`.

- `pending` — registered, nothing checked.
- `discovered` — located/identified, metadata not yet confirmed.
- `metadata_verified` — title/author/publisher/date established.
- `content_accessed` — relevant content actually opened and located.
- `unverifiable` — assessed and found unverifiable or inaccessible.

Claim support is **not** a source state — it lives on each citation as
`claim_status` (`referenced` / `supports` / `partial` / `contradicts`)
plus the `supports` claim list. A source with verified metadata but
inaccessible content must never be treated as supporting an event.

## 4. Claim-level evidence (Workstream C)

Each citation may carry `supports` (claim keys: `date`, `title`,
`summary`, `context`, `type`, `historical_status`), `locator` (only if
actually known), `note`, `claim_status`, `verified_at`, `verified_by`.
Validation warns — never fails the build — when citations lack claim
attribution or claim support without a matching evidence assessment.

## 5. Review workflow and batches

Batches map eras to review passes:

- **Batch 1** — `thuoc-dia`, `khang-chien`, `thong-nhat-doi-moi`
  (1858 → present: colonial, wars, contemporary).
- **Batch 2** — `ngo-dinh-le`, `nha-ly`, `nha-tran`, `ho-thuoc-minh`,
  `nha-le-so`, `phan-tranh`, `nha-nguyen-doc-lap` (medieval dynasties).
- **Batch 3** — `bac-thuoc` (Chinese domination, early states,
  Âu Lạc, uprisings, Đại Việt–Champa).
- **Batch 4** — `tien-su`, `van-lang-au-lac` (archaeological cultures,
  traditional chronology).

Phase 4 executed a first systematic pass across all batches:
identity/title/summary/type assessment on every record, month-level
date corrections where the record's own text documented a different
month, duplicate/near-duplicate consolidation, and explicit review
records for every event.

**Batch completion criteria**: every record has an explicit review
record; every dimension is assessed or explicitly `unassessed`; every
correction is documented in the changelog; unresolved questions are
recorded; validation and tests pass.

## 6. What Phase 4 deliberately did not do

- No new events added.
- No source promoted to verified; all 7 registry sources remain
  `verification: pending` — documented, not faked.
- No citation promoted to `supports`; `claim_status` remains unset
  pending per-source verification.
- No month inferred from event ordering; months were only set where
  the record's own summary documented the month.
- Lunar/traditional dates preserved (`certainty: traditional`);
  disputed chronologies kept (`vn-nguyen-anh-xung-vuong-1780`,
  `vn-va-4-thang-8-...`).
