# Vietnam dataset audit — Phase 1

Date: 2025-12-24 · Scope: `packages/data/events/vietnam.yaml` · Result: **512 → 505 events**

## Coverage statement (read first)

This audit combined **programmatic scanning of every record** (structural,
date, title/summary heuristics) with **targeted editorial fixes** on the
records the scan flagged, plus vi.wikipedia enrichment for deficient
summaries. It is **not** a scholarly verification of all 505 events:

- **Structurally validated**: all 505 events (schema, slugs, eras, tags,
  dates, shared-year months) via `tdls-data validate` + 21 pytest tests.
- **Editorially reviewed**: every record was scanned; ~180 received
  title/date/summary corrections; ~120 summaries were rewritten from
  Vietnamese Wikipedia extracts.
- **Historically source-verified**: only the records touched by manual
  review (listed below). The remaining ancient/medieval chronology-derived
  entries are plausible but **not individually source-verified** — they
  carry `sources: Niên biểu lịch sử Việt Nam` and should be treated as
  chronology-extracted, pending Phase 2 review.
- **Disputed/unresolved**: see "Open questions".

## Numbers

| Metric | Count |
|---|---|
| Events reviewed | 512 |
| Events removed | 7 |
| Duplicate records merged/removed | 3 |
| Dates corrected (year/month/date_label) | ~30 |
| Titles rewritten | ~25 |
| Summaries rewritten | ~135 |
| Era boundary fixed | 1 (`thong-nhat-doi-moi` end 2022→2026) |
| Sources verified | 0 replaced (no fabricated URLs); generic-source warnings remain |

## What was fixed

### Removed records (7)

- `vn-le-van-sieu-2004-…` — bibliographic citation (book reference), not an event.
- `vn-khoi-nghia-ba-trieu-246` — duplicate of the Bà Triệu revolt with wrong year (canonical 248).
- `vn-nguyen-anh-xung-vuong-1777` — duplicate/conflicting; canonical "xưng vương" = tháng 1/1780.
- `vn-tinh-trang-phan-liet-…-200` — vague fragment; bogus year 200 (a duration "hơn 200 năm" was parsed as a year).
- `vn-nam-gianh-duoc-quyen-tu-chu-…-500` — unverifiable chronology fragment; bogus year 500.
- `vn-the-loai-khoi-dau-nam-980-…` — template metadata ("Thể loại:…") as title/summary.
- `vn-hien-o-viet-nam-co-khoang-tren-500-di-tich-…-500` — "trên 500 di tích" is a count, not a year.

### Date corrections

- `thong-nhat-doi-moi` era `end_year` 2022→2026 (three 2025/2026 events were outside their era).
- `month` removed from 11 unique-year events where the month was invented ordering precision (Văn Lang, Đông Sơn, Khúc Thừa Dụ, Trần Thái Tông, Tiền Lê, Lê Thánh Tông, Hồng Đức code, chúa Nguyễn, Trịnh–Nguyễn war, Tây Sơn Phú Xuân…).
- `month`/`date_label` corrected where title-documented months disagreed with fields: Starlite 1965 (→8), National Assembly election 1966 (→9), Buddhist crisis 1966 (→6), Việt Nam di cư 1954 (→8), Hội nghị TW9 1956, Lê Thành Khôi 1981 (→6, shared year), Nguyễn Ánh xưng vương 1780 (→1, documented "Tháng 1 năm 1780").
- Shared-year month collisions resolved in 1954 (10 events) and 1966 (4 events).

### Title fixes

- Removed `* ` bullet prefixes, "Thể loại:" template residue, literal `(...)`, truncated sentences, and leading date clauses ("Năm 972,", "Tháng 8,", "Sang năm…") from ~25 titles.
- `vn-thanh-nha-mac-…-1594` — rebuilt title/summary (was a `* ` fragment truncated mid-sentence).
- `vn-le-thanh-khoi-…-1981` — completed truncated title/summary.
- `vn-khoi-nghia-ly-truong-nhan-468` / `vn-khoi-nghia-tran-tuan-1511` — summaries had been overwritten with Lam Sơn text; restored event-specific summaries.

### Summary enrichment

- ~135 deficient summaries (title==summary, <12 words, missing terminal
  punctuation, or generic geography/war/person boilerplate shared by
  dozens of records) were rewritten.
- Primary source: Vietnamese Wikipedia plaintext extracts resolved per
  event (full-text search → first-paragraph intro, trimmed at sentence
  boundaries), accepted only when token-overlap with the title passed a
  relevance guard; ~20 mismatches were rejected and hand-written instead
  (Việt Minh 1941, Starlite 1965, Quảng Đức 1975, Ban Mê Thuột 1975,
  Lý–Chiêm 1069, Nhật đảo chính 1945, Nhân Văn 1956, etc.).
- Person/dynasty intro summaries were kept where topically adjacent but
  are flagged as biographical-context, not event-specific — Phase 2 target.

## Remaining known issues (warnings, non-fatal)

- ~38 records still have `summary == title` (mostly obscure ancient
  chronology fragments with no vi.wiki coverage).
- ~150 summaries lack terminal punctuation (truncated extracts).
- ~124 titles are full sentences rather than concise noun phrases
  (chronology-extraction style) — readable but verbose.
- ~20 records share person/dynasty boilerplate summaries.
- ~250 records cite only the generic `Niên biểu lịch sử Việt Nam` source.
- ~12 records have `wiki` links to year articles (e.g. `/wiki/1981`).

## Open historical questions

- `vn-nguyen-anh-xung-vuong-1780`: sources differ (niên biểu says 1777;
  Pigneau/Vua của Việt Nam say tháng 1/1780). Kept 1780 — flagged disputed.
- `vn-hue-…-2025`, `vn-sap-nhap-…-2025`, `vn-dong-nai-…-2026`: recent
  administrative changes; months are ordering approximations.
- `vn-le-thanh-khoi-…-1981`: month 6 is ordering-only (shared year 1981).
- Legendary dates (Văn Lang −2879, Âu Lạc −257) are conventional
  chronology, not established fact — month precision was removed.
- Several Trần–Chiêm and Tây Sơn entries remain chronology-derived and
  unverified.

## Validation tooling

`tdls-data validate` now emits **warnings** (non-fatal) for: duplicate
titles, summary==title, short summaries, missing terminal punctuation,
long/template titles, year-outside-era, month-on-unique-year, wiki
links to year articles, generic sources, shared boilerplate summaries,
and over-used sources. Errors (schema, slugs, dates, shared-year months,
year 0) remain fatal. CI runs `pnpm data:validate` on every PR.
