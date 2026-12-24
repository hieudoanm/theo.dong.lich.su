# Phase 7 — Integration inventory

Generated: 2026-12-24. Companion to `phase-7-allocation.yaml` and the four
agent reports in `phase-7/`.

## Coverage

| Agent | Allocated | Researched | Integrated changes | Notes |
|---|---|---|---|---|
| A — ancient-vietnam | 21 | 21 | 21 | Full claim-level sections per slug |
| B — chinese-domination | 34 | 34 | 33 (+1 marginal retained) | `vn-tieu-dien-phe-truat-...-502` researched, no changes |
| C — early-independent | 25 | 25 | 25 | Full sections per slug |
| D — later-medieval | 36 | 30 dedicated + 6 coordinator spot-checks | 36 | Agent D skipped dedicated sections for 5 Nguyên–Mông war/diplomacy slugs + `vn-chien-tranh-dai-ngu-dai-minh-1406` (summary-table row only); coordinator applied conservative corrections |
| **Total** | **116** | **116** | **115 changed/verified + 1 verified-no-change** | |

## Outcome per event

- **Content corrected** (title/summary/type/date/status_note): ~108 events.
- **Date corrections**: ~60 events (year fixes, precision reductions
  month→year, calendar gregorian→lunar/traditional, ranges for cultures).
- **Historical-status changes**: 9 events → `traditional` (Bà Triệu,
  Âu Lạc pair resolved via `vn-au-lac-257`, Phùng Hưng, 12 sứ quân,
  Nam quốc sơn hà), → `uncertain` (3 corrupt "year 100" records, Ô Lý
  Khmer–Vijaya 1080, `vn-dat-nuoc-tro-lai-binh-yen-967`), → `established`
  (Nguyễn Ánh xưng vương 1780).
- **Duplicates merged** (6 records removed): see changelog.
- **Unresolved / flagged for later phases**: see report §limitations.

## Dataset after integration

- Events: **467** (was 473; −6 duplicate merges).
- `historical_status`: established 454, traditional 6, uncertain 5, disputed 2.
- Review records: 467, all valid (`review-check` clean); Phase-7 records
  carry `batch: 7`, `reviewer: devin-cli`, notes prefixed `phase-7
  agent-<x>` or `phase-7 coordinator spot-check`.
- New sources registered: `src-dvsktt-bk1-034` … `src-dvsktt-bk3-036`,
  `src-cmcb-chinhbien4-037`, `src-hhs-nahf-038`,
  `src-quangninh-nssc-039`, `src-baotanglichsutphcm-040` — all
  `verification: content_accessed` where the agent opened the content.
