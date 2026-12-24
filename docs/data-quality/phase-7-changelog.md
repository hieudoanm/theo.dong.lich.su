# Phase 7 — Changelog

All changes integrated 2026-12-24 by the coordinator from the four agent
reports in `docs/data-quality/phase-7/`. Slugs are stable; six duplicate
records were removed (see §Duplicates).

## Duplicates removed (same historical occurrence)

| Removed slug | Canonical record kept | Rationale |
|---|---|---|
| `vn-han-conquest-111` | `vn-chien-tranh-han-nam-viet-111` | Same 111 BC Han conquest of Nanyue/Jiaozhi; kept the record with the fuller title/summary. |
| `vn-an-duong-vuong-thon-tinh-van-lang-thanh-lap-quoc-gia-au-207` | `vn-au-lac-257` | Same Âu Lạc founding; kept the record in the correct `van-lang-au-lac` era. |
| `vn-ly-bon-emperor-544` | `vn-ly-nam-de-544` | Same 544 Vạn Xuân founding/Lý Bí accession. |
| `vn-su-kien-noi-bat-nhat-dien-ra-tren-dat-quang-tay-vao-cuo-1075` | `vn-sang-dau-nam-1076-quan-ly-ha-thanh-ung-chau-1076` | Same fall of Ung Châu; kept the record carrying the Song-side lunar dating. |
| `vn-quan-tong-nhan-co-hoi-dem-quan-sang-muon-cuop-nuoc-981` | `vn-chien-tranh-tong-viet-981` | Same 981 Tống–Việt war; kept the canonical war record. |
| `vn-dai-viet-bi-phan-liet-1527` | `vn-mac-dynasty-1527` | Same 1527 Mạc Đăng Dung usurpation; kept the dynastic-founding record (retyped `dynastic_transition`). |

Related-but-distinct pairs **retained** (documented, not merged):
`vn-tay-son-phu-xuan-1776` (city capture) vs `vn-nho-viet-nam-1786`
(campaign); `vn-bach-dang-1288` (battle) vs `vn-chien-tranh-nguyen-mong-
dai-viet-lan-3-1287` (campaign); `vn-tran-thai-tong-1225` (accession) vs
`vn-tran-dynasty-1226` (dynasty founding); `vn-nguyen-trai-1427`
(Bình Ngô sách 1426) vs `vn-binh-ngo-dai-cao-1428`; `vn-khoi-nghia-
mai-hac-de-713` (uprising) vs `vn-duong-tu-huc-...-722` (suppression);
`vn-khoi-nghia-phung-hung-776` (uprising) vs `vn-quan-duong-tai-chiem-791`
(Đường reconquest); `vn-chien-tranh-tong-viet-1075` (war) vs
`vn-sang-dau-nam-1076` (Ung Châu fall, Song-side dating).

## Major corrections

### Anachronisms / wrong events
- `vn-chien-tranh-tan-viet-218`: was a fabricated "Triệu Đà war 218 BC";
  rewritten as the Qin conquest of Âu Việt ~214 BC under Ren Xiao;
  retitled.
- `vn-nguyen-trai-1427`: misdated Bình Ngô đại cáo; re-identified as the
  1426 Bình Ngô sách offering (Option A of agent D); certainty
  `approximate` (rests on later compilations).
- `vn-tay-son-phu-xuan-1776`: 1776 impossible (Phú Xuân Trịnh-held 1775,
  Tây Sơn 1786); re-dated to lunar month 5/1786, retitled, slug kept.
- `vn-gia-long-unify-1802`: removed erroneous Rạch Gầm–Xoài Mút
  attribution (that was a 1785 Tây Sơn victory); clarified 1802
  consolidation vs 1806 emperorship.
- `vn-quang-trung-1788`: fixed inverted sequence (accession 22/12/1788
  *before* the Đống Đa campaign).
- `vn-ho-quy-ly-1400`: month corrected to lunar month 2/1400.
- Three corrupt "year 100" records (`vn-to-ruong-moi-mau-...-100`,
  `vn-ky-binh-...-100`, `vn-tuong-nha-tong-...-100`): bogus Bắc thuộc
  dates; reassigned — Trần (~1242) and Đinh (~968) respectively — with
  `historical_status: uncertain` pending verification.

### Date corrections (selected)
- `vn-van-hoa-quynh-van-8000`: −8000 → range −4000/−1500 (~6,000–3,500 BP).
- `vn-van-hoa-hoa-binh-12000`: → range ~16000–5500 BCE (18,000–7,500 BP).
- `vn-van-hoa-da-but-6000`, `vn-van-hoa-cai-beo-7000`,
  `vn-dong-son-culture-700`, `vn-van-hoa-oc-eo-630`: range dates.
- `vn-chien-tranh-tan-viet-218`: −218 → −214.
- `vn-khoi-nghia-chu-dat-156` → 157; `vn-khoi-nghia-mai-hac-de-713` → 722
  (slug retains 713, flagged); `vn-duong-tu-huc-...-723` → 722;
  `vn-khoi-nghia-phung-hung-776` → 791; `vn-duong-thanh-danh-...-820` → 819.
- `vn-chien-tranh-dai-viet-lan-xang-1478` → 1479 (Kỷ Hợi).
- ~30 medieval/Tây Sơn events: `calendar: gregorian` → `lunar` with
  attested lunar dates (Trần accessions, Hồ/Ming, Mạc, Tây Sơn, Gia Long).
- Precision reductions where only the year is attested (Đinh/Lý foundings,
  `vn-lady-trieu-248`, `vn-ly-nam-de-544`, etc.).

### Status changes
- → `traditional`: `vn-lady-trieu-248` (protagonist only in later
  tradition), `vn-khoi-nghia-phung-hung-776`, `vn-loan-12-su-quan-944`,
  `vn-nam-quoc-son-ha-1077`.
- → `uncertain`: 3 corrupt records above, `vn-ho-tan-cong-vijaya-1080`
  (Champa–Khmer event, indirect VN relevance), `vn-dat-nuoc-tro-lai-
  binh-yen-967`.
- → `established`: `vn-nguyen-anh-xung-vuong-1780` (Đại Nam thực lục
  supports lunar 1/1 Canh Tý 1780; alternative readings documented).

### Type changes
`vn-thu-su-giao-chau-436` → military_campaign; `vn-duong-kien-...-605` →
military_campaign; `vn-an-nam-...-866` → political_change;
`vn-duong-tu-huc-...-722` → military_campaign; `vn-mac-dynasty-1527` →
dynastic_transition; `vn-chi-lang-1427` → military_campaign;
`vn-le-hoan-980`, `vn-le-long-dinh-...-1006` → dynastic_transition;
`vn-nha-dinh-...-968` retitled as dynasty-span record.

## Sources added

`src-dvsktt-bk1-034`, `src-dvsktt-bk2-035`, `src-dvsktt-bk3-036`
(Đại Việt sử ký toàn thư, Viện Sử học 1993, lib.dangnho.com full text),
`src-cmcb-chinhbien4-037` (Khâm định Việt sử Thông giám cương mục),
`src-hhs-nahf-038` (Hậu Hán thư via National Assembly Library of Korea),
`src-quangninh-nssc-039`, `src-baotanglichsutphcm-040`. All
`content_accessed` per agent reports; ĐVSKTT citations attached to the
agent-C events that rely on them.

## Known limitations

- Citation-level `claim_status` wiring was **not** done per-claim for
  Phase-7 events; claim assessments live in the agent reports and review
  notes. Sources are `content_accessed` at registry level.
- Agent D did not produce dedicated sections for 6 slugs (5 Nguyên–Mông
  war/diplomacy + Đại Ngu–Đại Minh); coordinator applied conservative
  corrections only — these deserve a targeted follow-up.
- Lunar dates are stored as `calendar: lunar` without Gregorian
  conversion, matching schema convention.
- `REVIEW_BATCHES` extended with `7` (`reviews.py`).
