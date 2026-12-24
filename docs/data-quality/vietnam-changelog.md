# Vietnam dataset changelog — Phase 1 audit

Records every record-level change in `packages/data/events/vietnam.yaml`
(512 → 505 events). For full audit rationale see `vietnam-audit.md`.

## Records removed (7)

| Slug | Reason |
|---|---|
| `vn-le-van-sieu-2004-…` | Bibliographic citation mistaken for an event (book title/edition detail). |
| `vn-khoi-nghia-ba-trieu-246` | Duplicate of Bà Triệu revolt; canonical year 248 kept (`vn-khoi-nghia-ba-trieu-248`). |
| `vn-nguyen-anh-xung-vuong-1777` | Conflicting duplicate of `vn-nguyen-anh-xung-vuong-1780`; 1780 retained (tháng 1/1780 is better sourced). |
| `vn-tinh-trang-phan-liet-…-200` | Vague fragment; "hơn 200 năm" duration was misparsed as year 200. |
| `vn-nam-gianh-duoc-quyen-tu-chu-…-500` | Unverifiable fragment; bogus year 500. |
| `vn-the-loai-khoi-dau-nam-980-…` | Template metadata ("Thể loại: …") stored as title/summary. |
| `vn-hien-o-viet-nam-co-khoang-tren-500-di-tich-…-500` | "trên 500 di tích" is a count, not a year; fragment deleted. |

## Era changes

- `thong-nhat-doi-moi.end_year`: **2022 → 2026** — three events dated
  2025/2026 fell outside the era boundary. This was the only era-boundary
  change; boundaries remain otherwise unchanged pending Phase 2 review.

## Date corrections

Month removed where precision was invented (unique-year events): Văn Lang
legends, Đông Sơn, Khúc Thừa Dụ, Trần Thái Tông, Tiền Lê, Lê Thánh Tông,
Hồng Đức legal code, Nguyễn chúa, Trịnh–Nguyễn war, Tây Sơn Phú Xuân.

Month/date_label corrected where title-documented months disagreed:

- `vn-tan-cong-tay-…-1965` (Starlite) → tháng 8
- `vn-bau-cu-quoc-hoi-…-1966` → tháng 9
- `vn-khung-hoang-phat-giao-…-1966` → tháng 6
- `vn-nguoi-viet-nam-dinh-cu-…-1954` → tháng 8
- `vn-hoi-nghi-trung-uong-…-1956` → per document
- `vn-le-thanh-khoi-…-1981` → tháng 6 (ordering-only, shared year)
- `vn-nguyen-anh-xung-vuong-1780` → tháng 1 (sourced "Tháng 1 năm 1780")

Shared-year month collisions resolved: 1954 (10 events), 1966 (4 events).

## Title corrections (~25)

- Stripped `* ` bullet prefixes and "Thể loại:"/template residue.
- Removed leading date clauses ("Năm 972,", "Sang năm…", "Tháng 8,") —
  dates belong in `year`/`month`/`date_label`, not titles.
- Rebuilt `vn-thanh-nha-mac-…-1594` (was a truncated `* ` fragment).
- Completed truncated `vn-le-thanh-khoi-…-1981` title.
- Restored summaries on `vn-khoi-nghia-ly-truong-nhan-468` and
  `vn-khoi-nghia-tran-tuan-1511` (were overwritten with Lam Sơn text).

## Summary rewrites (~135)

Deficient summaries (title==summary, <12 words, missing terminal
punctuation, or boilerplate shared by many records) rewritten, primarily
from Vietnamese Wikipedia first-paragraph extracts with a token-overlap
relevance guard. ~20 auto-matches were rejected and hand-written
(see audit doc). Person/dynasty intro blurbs retained where topically
adjacent — flagged for Phase 2.

## Mojibake

33 events with corrupted UTF-8 Vietnamese/Chinese characters repaired
(e.g. `Ô` → `Ông`).

## Not changed

- Schema (unchanged; `ValidationResult` gained non-fatal `warnings`).
- No new events added; no sources replaced; no fabricated URLs/dates.
- No identifiers (slugs) changed — removals only, no renames, so no
  migration mapping is required.
