# Phase 3 — Verification Inventory

Snapshot of `packages/data/events/vietnam.yaml` at the start of Phase 3
(schema_version 3, 505 events) and after the first controlled batch.

Review statuses describe **editorial workflow progress, not historical
truth**. A `content_reviewed` event had its description rewritten by a
reviewer; it is not thereby historically verified. All 7 registry sources
remain `verification: pending`.

## Aggregate statistics (after batch 1)

| Metric | Count |
|---|---|
| Total events | 502 (3 non-event records removed) |
| `content_reviewed` | 26 |
| `needs_source` (bio-intro or title-only summaries) | 113 |
| `not_reviewed` | 362 |
| `disputed` | 1 (Nguyễn Ánh xưng vương, documented 1777/1780 conflict) |
| `fully_reviewed` | 0 |

### Date status

| Status | Count |
|---|---|
| established_unverified | 217 |
| approximate_unverified | 282 |
| traditional | 2 (Văn Lang, Âu Lạc) |
| disputed | 1 |

### Content status

| Status | Count |
|---|---|
| unreviewed | 249 |
| bio_intro (person/dynasty biography used as event summary) | 75 |
| truncated (no terminal punctuation) | 114 |
| thin (summary identical to title) | 38 |
| rewritten | 26 |

### Type status

| Status | Count |
|---|---|
| provisional (heuristic classifier, not independently reviewed) | 476 |
| reviewed | 26 |

### Source status

All 502 events: `referenced_only` — every citation references a registry
source but none yet carries claim-level `supports` attribution verified
against the source text.

### Event type distribution

political_change 190 · military_campaign 151 · cultural_event 36 ·
dynastic_transition 27 · administrative_change 23 · revolt 18 · battle 16 ·
social_movement 8 · treaty 8 · scientific_event 9 · economic_event 6 ·
law 3 · disaster 3 · diplomatic_event 2 · sports_event 2 · other 0

## Records corrected in batch 1

26 records received event-specific summaries; 10 also received type
corrections. Full list in `phase-3-review-ledger.csv` (rows with
`review_status=content_reviewed`).

Corrections included:

- Biography-style summaries replaced with event descriptions
  (`vn-dinh-bo-linh-968`, `vn-le-hoan-980`, `vn-ho-quy-ly-1400`,
  `vn-gia-long-unify-1802`, `vn-gia-long-code-1815`, …).
- Dynasty/geography introductions replaced (`vn-au-lac-257`,
  `vn-dai-co-viet-968`, `vn-tran-dynasty-1226`, `vn-ly-nam-de-544`).
- `type` corrections: `administrative_change`→`political_change` (7
  records), `military_campaign`→`political_change` (1),
  `scientific_event`→`cultural_event` (`vn-co-loa-citadel-257` — a
  construction, not a scientific discovery), `other`→`sports_event`
  (`vn-u23-asian-cup-2018`, `vn-seagames-31-2022`).
- `vn-tcn-ong-danh-bai-…-179`: title was a sentence fragment beginning
  "TCN, ông đánh bại…"; retitled and summary rewritten.
- `vn-duy-tan-hoi-1904`: summary described emperor Duy Tân, not the
  Duy Tân Hội society; rewritten.

## Records removed

Three records were dynasty-duration **statistics, not events**, with
incorrect year values (duration parsed as year). Canonical events for the
underlying history already exist:

- `vn-nha-tran-cham-dut-…-175` (year 175 CE — Trần ended 1400; covered by
  `vn-ho-quy-ly-1400`).
- `vn-nha-ly-keo-dai-…-216` (year 216 CE — Lý ended 1226; covered by
  `vn-tran-thai-tong-1225`/`vn-tran-dynasty-1226`).
- `vn-nhu-vay-nha-hau-tran-…-1407` (statistic about the Hậu Trần
  duration; covered by `vn-tran-ngoi-xung-gian-dinh-de-…-1407`).

## Known pattern classes requiring future batches

1. **Bio-intro summaries** (75 remaining): pattern `Name (chữ Hán: …;
   birth–death) là …` — biographies of the person, not the event.
2. **Truncated summaries** (114): copied text fragments ending mid-sentence.
3. **Title=summary duplicates** (38): no description beyond the title.
4. **Approximate dates** (282): mostly ordering-derived months from Phase 2
   migration; require source-level verification before promotion.
5. **Generic sources**: `src-vi-wikipedia-org-004` (master chronology) is
   attached to many unrelated events — flagged by validation warnings.

## Unresolved historical questions

- 282 `approximate` dates have no verified evidence; some months are
  likely correct but were never confirmed against a source.
- All 7 sources remain `verification: pending`; no source's bibliographic
  metadata has been verified.
- `historical_status: established` on 499 events reflects dataset
  convention, **not** individual verification — Phase 3 does not claim
  these events are historically verified.
