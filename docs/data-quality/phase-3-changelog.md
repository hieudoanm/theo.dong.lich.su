# Phase 3 Changelog

## Schema changes

- `VALID_EVENT_TYPES` gained `sports_event` (2 events). Taxonomy remains
  16 values; no `other` events remain in the dataset.
- Citations gained optional `claim_status`
  (`referenced`/`supports`/`partial`/`contradicts`), validated against
  `V3_CLAIM_STATUSES`. No dataset citations carry it yet — structure
  added ahead of claim-level attribution work.
- New `review.py` module + `tdls-data review-ledger` / `review-report`
  commands; ledger written to
  `docs/data-quality/phase-3-review-ledger.csv` (one row per event).
- `package.json` gained `data:review-report` script.

No frontend changes: exports are unchanged in shape; `sports_event` flows
through the existing `type` string field.

## Dataset changes

- **3 records removed** (dynasty-duration statistics, not events; wrong
  year values): `vn-nha-tran-cham-dut-keo-dai-175-nam-voi-12-doi-hoang-de-175`,
  `vn-nha-ly-keo-dai-216-nam-voi-9-doi-vua-216`,
  `vn-nhu-vay-nha-hau-tran-gom-2-vua-keo-dai-duoc-7-nam-1407-1407`.
- **26 records corrected**: event-specific Vietnamese summaries
  replacing biography/dynasty/geography introductions, truncated text, or
  mismatched content; 11 type corrections; 1 title fix
  (`vn-tcn-ong-danh-bai-…-179`).
- Event count: 505 → 502. No slugs renamed; the 26 corrected slugs are
  preserved.

## Before/after examples

**`vn-dinh-bo-linh-968`**

Before: "Đinh Bộ Lĩnh (chữ Hán: 丁部領; 924 – 979), tên húy là Hoàn, là
người sáng lập nhà Đinh…" — a biography intro.

After: "Năm 968, Đinh Bộ Lĩnh dẹp loạn 12 sứ quân, thống nhất đất nước,
xưng đế hiệu Đinh Tiên Hoàng, đặt quốc hiệu Đại Cồ Việt và chọn Hoa Lư
làm kinh đô."

**`vn-au-lac-257`**

Before: a general description of the Âu Lạc state and its geography.

After: "Khoảng năm 257 TCN, Thục Phán (An Dương Vương) đánh bại vua Hùng
cuối cùng, hợp nhất các bộ lạc Việt và dựng nước Âu Lạc, đóng đô ở Phong
Khê." — plus `type: administrative_change` → `political_change`.

**`vn-co-loa-citadel-257`**

Before: run-on text mixing Âu Lạc founding and Ngô Quyền's later use of
the citadel; `type: scientific_event`.

After: event-specific description of the citadel's construction under
An Dương Vương; `type: cultural_event`.

## Honest limitations

- **No event is marked historically verified.** `content_reviewed` means
  the description was rewritten by a reviewer against general historical
  knowledge — sources were not individually re-checked for these claims.
- All 7 registry sources remain `verification: pending`; 0 citations
  carry claim-level `supports`/`claim_status`.
- 282 dates remain `approximate_unverified`; none were promoted or
  demoted in this batch.
- 476 event types remain `provisional` (heuristic assignments not yet
  independently reviewed); 26 marked `reviewed`.
- 113 events still carry biography-style or title-only summaries
  (`needs_source`); 362 events are entirely `not_reviewed`.
- The single `disputed` event (Nguyễn Ánh xưng vương) retains its
  documented date conflict — disagreement preserved, not resolved.

## Verification performed

- `uv run pytest` — 59 tests pass (10 new Phase 3 tests: ledger
  completeness, vocabulary control, corrected-slug flags, sports type,
  no duration-statistic records, report shape, real-dataset validation).
- `uv run tdls-data validate` — 502 events, errors 0 (warnings remain
  for pending sources, approximate dates, unattributed citations).
- `tdls-data export` / `build` regenerated `vietnam.{json,csv}` and the
  landing JSON.
