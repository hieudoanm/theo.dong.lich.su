# Phase 4 — Changelog

Systematic editorial pass over the full dataset (502 → 473 events).
Every change is recorded in `packages/data/reviews/vietnam.yaml` and
mirrored in `phase-4-review-ledger.csv`.

## Summary

- **29 records removed** (duplicates, non-events, non-Vietnamese
  dynastic entries) — documented below.
- **66 date corrections** — month/year fixes where the record's own
  text documented a different date, plus 9 precision reductions
  (month → year where the month was not defensible).
- **~85 summary rewrites** — biography/geography/title-only/truncated
  descriptions replaced with event-specific text; ~126 summaries also
  received terminal punctuation.
- **~24 type corrections** — misclassified events moved to the right
  taxonomy bucket.
- **2 historical-status corrections** — disputed flags added where the
  evidence is genuinely contested.
- **0 sources verified** — all 7 registry sources remain
  `verification: pending`; nothing was promoted without evidence.
- **0 citations claim-assessed** — `claim_status` awaits source access.

## Removed records (29)

Reason codes: `dup` = duplicate/near-duplicate of a canonical record;
`non-event` = statistic, document, or quote fragment, not an event;
`non-vn` = Chinese dynastic history outside the dataset's scope.

- `vn-1267-1269-1270-chiem-thanh-sang-cong-dai-viet-1262`
- `vn-29-thang-12-12-ngay-dem-cua-chien-dich-linebacker-ii-ne-1972`
- `vn-bach-dang-stakes-938`
- `vn-chien-tranh-tan-ngo-280`
- `vn-chinh-phu-vndcch-sau-do-da-phat-dong-tan-cong-cac-vi-tr-1946`
- `vn-dat-nuoc-met-moi-vi-chien-tranh-nay-da-tim-duoc-duong-t-1771`
- `vn-dinh-bo-linh-968`
- `vn-du-vay-vao-nam-618-duong-cao-to-da-lat-do-nha-tuy-va-la-618`
- `vn-hiep-dinh-geneve-ve-cham-dut-chien-tranh-o-dong-duong-d-1954`
- `vn-hiep-dinh-paris-my-rut-quan-khoi-viet-nam-1973`
- `vn-ho-chi-minh-va-dai-dien-chinh-phu-cong-hoa-phap-j-1946`
- `vn-hung-dao-1288`
- `vn-le-dynasty-1428`
- `vn-letondal-ngay-14-9-1791-giam-muc-ba-da-loc-viet-1791`
- `vn-luu-du-ep-tan-cung-de-nhuong-ngoi-lap-ra-nha-luu-tong-420`
- `vn-ly-uyen-ep-duong-huu-nhuong-ngoi-618`
- `vn-ly-uyen-tuyen-bo-thanh-lap-nha-duong-618`
- `vn-mongol-invasion-1258`
- `vn-mongol-invasion-1285`
- `vn-nguyen-dynasty-1802`
- `vn-nhung-co-kha-nang-thanh-nay-xay-tu-nha-duong-618-802-618`
- `vn-quoc-tu-giam-1076`
- `vn-tcn-ong-danh-bai-an-duong-vuong-va-sap-nhap-au-lac-vao-179`
- `vn-thanh-lap-cong-hoa-mien-nam-viet-nam-thu-do-tay-ninh-1969`
- `vn-tieu-dao-thanh-phe-luu-chuan-tu-lam-vua-thanh-lap-nha-n-479`
- `vn-ton-quyen-xung-de-lap-nuoc-dong-ngo-ly-khai-nha-han-229`
- `vn-trieu-da-207`
- `vn-us-combat-troops-1965`
- `vn-viec-gia-long-nho-vu-khi-nho-dai-bac-cua-phap-nho-chinh-1998`

## Date corrections (66)

Months were only set where the record's own summary documented the
month; no month was inferred from ordering. Precision was reduced
(month → year) where the finer claim was not defensible.

### Date corrections (66)

- `vn-luy-lau-192`
- `vn-hanoi-citadel-1882`
- `vn-nghe-tinh-soviets-1930`
- `vn-vietnam-war-1955`
- `vn-us-embargo-lifted-1994`
- `vn-van-hoa-soi-nhu-25000`
- `vn-van-hoa-cai-beo-7000`
- `vn-hoi-nghi-binh-than-trieu-hop-vuong-hau-tram-quan-1282`
- `vn-nguyen-ai-quoc-gui-yeu-sach-cua-nhan-dan-an-nam-toi-hoi-1919`
- `vn-bao-dai-thoai-vi-1945`
- `vn-phat-dong-phong-trao-binh-dan-hoc-vu-1945`
- `vn-tran-van-giau-keu-goi-nam-bo-khang-chien-1945`
- `vn-thanh-lap-de-quoc-viet-nam-phu-thuoc-de-quoc-nhat-ban-1945`
- `vn-khoi-nghia-ba-to-tai-quang-ngai-1945`
- `vn-viet-minh-to-chuc-bieu-tinh-va-gianh-chinh-quyen-tai-sa-1945`
- `vn-nan-doi-gay-ra-cai-chet-cua-2-trieu-nguoi-trong-dan-so-1945`
- `vn-chinh-phu-lien-hiep-lam-thoi-viet-nam-thanh-lap-tren-co-1946`
- `vn-hiep-dinh-vinh-ha-long-accords-de-la-baie-d-along-phap-1948`
- `vn-phap-lap-nen-quoc-gia-viet-nam-quoc-truong-bao-dai-thu-1949`
- `vn-hiep-uoc-elysee-phap-cong-nhan-chinh-phu-quoc-gia-viet-1949`
- `vn-hiep-dinh-chinh-thuc-co-hieu-luc-vao-ngay-14-thang-6-na-1949`
- `vn-chien-dich-bien-gioi-1950`
- `vn-my-bat-dau-can-thiep-quan-su-vao-viet-nam-1950`
- `vn-thang-1-trung-quoc-va-lien-xo-cong-nhan-viet-nam-dan-ch-1950`
- `vn-quan-phap-bat-dau-xay-dung-can-cu-tai-dien-bien-phu-1953`
- `vn-luat-cai-cach-ruong-dat-duoc-ho-chu-tich-phe-chuan-va-c-1953`
- `vn-ngo-dinh-diem-duoc-chon-lam-thu-tuong-quoc-gia-viet-nam-1954`
- `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`
- `vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955`
- `vn-quoc-gia-viet-nam-chinh-thuc-rut-lui-khoi-khoi-lien-hie-1955`
- `vn-bao-nhan-van-bi-dong-cua-1956`
- `vn-viet-nam-cong-hoa-tuyen-bo-thanh-lap-duoc-hoa-ky-va-cac-1956`
- `vn-thang-2-hoi-nghi-trung-uong-dang-lao-dong-viet-nam-lan-1956`
- `vn-phong-trao-dong-khoi-1959`
- `vn-phong-trao-dong-khoi-o-ben-tre-1960`
- `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963`
- `vn-su-kien-phat-dan-tai-hue-1963`
- `vn-tran-binh-gia-1964`
- `vn-nguyen-khanh-dao-chinh-lat-do-chinh-quyen-cua-duong-van-1964`
- `vn-quoc-hoi-my-thong-qua-nghi-quyet-vinh-bac-bo-cho-phep-t-1964`
- `vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964`
- `vn-10-thang-6-den-11-thang-7-tran-dong-xoai-1965`
- `vn-my-bat-dau-dua-quan-vao-tham-chien-tai-mien-nam-viet-na-1965`
- `vn-ke-hoach-viet-nam-hoa-chien-tranh-cua-my-1968`
- `vn-tong-thong-johnson-tuyen-bo-cham-dut-nem-bom-mien-bac-v-1968`
- `vn-chu-tich-ho-chi-minh-tu-tran-1969`
- `vn-chinh-phu-cach-mang-lam-thoi-cong-hoa-mien-nam-viet-nam-1969`
- `vn-24-thang-3-chien-dich-lam-son-719-tai-ha-lao-1971`
- `vn-chien-dich-dien-bien-phu-tren-khong-1972`
- `vn-sinh-vien-phan-chien-viet-nam-nguyen-thai-binh-bi-ban-c-1972`
- `vn-quoc-hoi-my-thong-qua-nghi-quyet-doi-tong-thong-phai-du-1973`
- `vn-chien-dich-ho-chi-minh-1975`
- `vn-qlvnch-bo-quang-duc-1975`
- `vn-tran-xuan-loc-bat-dau-1975`
- `vn-qlvnch-bo-tinh-lam-dong-1975`
- `vn-qgp-chiem-duoc-quang-tri-1975`
- `vn-qgp-tien-vao-hue-sau-3-ngay-ban-phao-1975`
- `vn-quan-doi-nhan-dan-viet-nam-tan-cong-ban-me-thuot-1975`
- `vn-nguyen-thanh-trung-lai-may-bay-f-5e-nem-bom-dinh-doc-la-1975`
- `vn-chien-dich-duong-14-phuoc-long-cua-quan-giai-phong-than-1975`
- `vn-xung-dot-truong-sa-trung-quoc-chien-duoc-da-gac-ma-viet-1988`
- `vn-binh-thuong-hoa-quan-he-voi-my-1995`
- `vn-gia-nhap-apec-1998`
- `vn-unesco-da-cong-nhan-thanh-nha-ho-o-tinh-thanh-hoa-la-di-2011`
- `vn-thong-qua-hien-phap-2013-hien-phap-hien-hanh-cua-viet-n-2013`
- `vn-vu-ha-gian-khoan-hai-duong-981-2014`


## Summary rewrites

### Summary rewrites (63)

- `vn-luy-lau-192`
- `vn-hoa-lu-capital-968`
- `vn-thang-long-1010`
- `vn-nguyen-trai-1427`
- `vn-gia-dinh-1698`
- `vn-quang-trung-1788`
- `vn-viet-nam-name-1804`
- `vn-cochinchina-1867`
- `vn-hanoi-citadel-1882`
- `vn-protectorate-1883`
- `vn-first-indochina-war-1946`
- `vn-us-embargo-lifted-1994`
- `vn-wto-2007`
- `vn-vinfast-2017`
- `vn-van-hoa-soi-nhu-25000`
- `vn-van-hoa-cai-beo-7000`
- `vn-chien-tranh-tan-viet-218`
- `vn-an-duong-vuong-thon-tinh-van-lang-thanh-lap-quoc-gia-au-207`
- `vn-chien-tranh-han-nam-viet-111`
- `vn-vua-ly-thai-to-sai-khai-thien-vuong-ly-phat-ma-va-dao-t-1020`
- `vn-chien-tranh-nguyen-mong-dai-viet-lan-1-1258`
- `vn-nam-1342-thien-ninh-cong-chua-con-minh-tong-lay-chinh-t-1342`
- `vn-chien-tranh-viet-xiem-1833`
- `vn-rut-quan-khoi-tran-tay-thanh-xiem-dat-ang-duong-len-ngo-1841`
- `vn-sap-nhap-lao-vao-lien-bang-dong-duong-1893`
- `vn-sap-nhap-quang-chau-loan-vao-lien-bang-dong-duong-1898`
- `vn-nguyen-ai-quoc-gui-yeu-sach-cua-nhan-dan-an-nam-toi-hoi-1919`
- `vn-viet-nam-tuyen-truyen-giai-phong-quan-duoc-thanh-lap-1944`
- `vn-tran-van-giau-keu-goi-nam-bo-khang-chien-1945`
- `vn-nan-doi-gay-ra-cai-chet-cua-2-trieu-nguoi-trong-dan-so-1945`
- `vn-ho-chi-minh-keu-goi-toan-quoc-khang-chien-1946`
- `vn-chinh-phu-lien-hiep-lam-thoi-viet-nam-thanh-lap-tren-co-1946`
- `vn-vu-an-on-nhu-hau-am-muu-cua-viet-nam-quoc-dan-dang-nham-1946`
- `vn-hiep-dinh-vinh-ha-long-accords-de-la-baie-d-along-phap-1948`
- `vn-phap-lap-nen-quoc-gia-viet-nam-quoc-truong-bao-dai-thu-1949`
- `vn-hiep-uoc-elysee-phap-cong-nhan-chinh-phu-quoc-gia-viet-1949`
- `vn-hiep-dinh-chinh-thuc-co-hieu-luc-vao-ngay-14-thang-6-na-1949`
- `vn-thang-1-trung-quoc-va-lien-xo-cong-nhan-viet-nam-dan-ch-1950`
- `vn-ngo-dinh-diem-duoc-chon-lam-thu-tuong-quoc-gia-viet-nam-1954`
- `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`
- `vn-my-bat-dau-vien-tro-truc-tiep-cho-viet-nam-cong-hoa-1955`
- `vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955`
- `vn-quoc-gia-viet-nam-chinh-thuc-rut-lui-khoi-khoi-lien-hie-1955`
- `vn-bao-nhan-van-bi-dong-cua-1956`
- `vn-chu-tich-ho-chi-minh-gui-thu-cho-dong-bao-va-can-bo-nhi-1956`
- `vn-viet-nam-cong-hoa-tuyen-bo-thanh-lap-duoc-hoa-ky-va-cac-1956`
- `vn-phong-trao-dong-khoi-o-ben-tre-1960`
- `vn-nguyen-khanh-dao-chinh-lat-do-chinh-quyen-cua-duong-van-1964`
- `vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964`
- `vn-14-thang-5-chien-dich-junction-city-tai-chien-khu-c-tay-1967`
- `vn-quoc-hoi-lap-hien-viet-nam-cong-hoa-thong-qua-hien-phap-1967`
- `vn-chinh-phu-cach-mang-lam-thoi-cong-hoa-mien-nam-viet-nam-1969`
- `vn-sinh-vien-phan-chien-viet-nam-nguyen-thai-binh-bi-ban-c-1972`
- `vn-qlvnch-bo-quang-duc-1975`
- `vn-qlvnch-bo-tinh-lam-dong-1975`
- `vn-qgp-chiem-duoc-quang-tri-1975`
- `vn-qgp-tien-vao-hue-sau-3-ngay-ban-phao-1975`
- `vn-xung-dot-truong-sa-trung-quoc-chien-duoc-da-gac-ma-viet-1988`
- `vn-binh-thuong-hoa-quan-he-voi-my-1995`
- `vn-unesco-da-cong-nhan-thanh-nha-ho-o-tinh-thanh-hoa-la-di-2011`
- `vn-thong-qua-hien-phap-2013-hien-phap-hien-hanh-cua-viet-n-2013`
- `vn-hue-thanh-thanh-pho-truc-thuoc-trung-uong-2025`
- `vn-dong-nai-thanh-thanh-pho-truc-thuoc-trung-uong-2026`


## Type corrections

### Type corrections (24)

- `vn-nguyen-trai-1427`
- `vn-treaty-saigon-1862`
- `vn-communist-party-1930`
- `vn-viet-minh-1941`
- `vn-internet-vietnam-1997`
- `vn-wto-2007`
- `vn-vinfast-2017`
- `vn-covid-vaccination-2021`
- `vn-che-mo-con-che-a-nan-nguoi-chiem-thanh-chay-sang-dai-vi-1352`
- `vn-rut-quan-khoi-tran-tay-thanh-xiem-dat-ang-duong-len-ngo-1841`
- `vn-nguyen-ai-quoc-gui-yeu-sach-cua-nhan-dan-an-nam-toi-hoi-1919`
- `vn-hiep-uoc-elysee-phap-cong-nhan-chinh-phu-quoc-gia-viet-1949`
- `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`
- `vn-ngo-dinh-diem-tu-choi-tham-gia-tong-tuyen-cu-thong-nhat-1955`
- `vn-viet-nam-cong-hoa-tuyen-bo-thanh-lap-duoc-hoa-ky-va-cac-1956`
- `vn-thang-3-thang-6-khung-hoang-phat-giao-nam-viet-nam-1966-1966`
- `vn-quoc-hoi-lap-hien-viet-nam-cong-hoa-thong-qua-hien-phap-1967`
- `vn-quoc-hoi-my-thong-qua-nghi-quyet-doi-tong-thong-phai-du-1973`
- `vn-thang-9-quoc-hoi-my-chi-chap-thuan-chi-700-trieu-usd-vi-1974`
- `vn-qgp-chiem-duoc-quang-tri-1975`
- `vn-qgp-tien-vao-hue-sau-3-ngay-ban-phao-1975`
- `vn-xung-dot-truong-sa-trung-quoc-chien-duoc-da-gac-ma-viet-1988`
- `vn-unesco-da-cong-nhan-thanh-nha-ho-o-tinh-thanh-hoa-la-di-2011`
- `vn-thong-qua-hien-phap-2013-hien-phap-hien-hanh-cua-viet-n-2013`


## Title corrections

### Title corrections (10)

- `vn-nam-1342-thien-ninh-cong-chua-con-minh-tong-lay-chinh-t-1342`
- `vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964`
- `vn-10-thang-6-den-11-thang-7-tran-dong-xoai-1965`
- `vn-thang-8-chien-dich-starlite-chien-dich-quan-su-tren-bo-1965`
- `vn-thang-9-bau-cu-quoc-hoi-lap-hien-viet-nam-cong-hoa-1966`
- `vn-24-thang-11-chien-dich-attleboro-tai-phia-tay-bac-dau-t-1966`
- `vn-6-thang-3-chien-dich-masher-white-wing-tai-bong-son-an-1966`
- `vn-26-thang-1-chien-dich-cedar-falls-tai-cu-chi-1967`
- `vn-14-thang-5-chien-dich-junction-city-tai-chien-khu-c-tay-1967`
- `vn-sinh-vien-phan-chien-viet-nam-nguyen-thai-binh-bi-ban-c-1972`


## Historical-status corrections

### Historical-status corrections (1)

- `vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964`


## Notable decisions

- `vn-va-4-thang-8-...-1964` marked `historical_status: disputed` —
  the second Gulf of Tonkin incident is widely considered fabricated;
  preserved as disputed rather than removed.
- `vn-nguyen-anh-xung-vuong-1780` kept `disputed` (1777 vs 1780
  accession year) — disagreement documented, not resolved.
- `vn-phong-trao-dong-khoi-1959` kept at year 1959 for the movement's
  buildup; the Bến Tre rising is the separate `...-ben-tre-1960` record.
- `vn-24-thang-3-chien-dich-lam-son-719-...` kept at year precision —
  the campaign spanned Feb–Mar 1971.
- `vn-dong-nai-...-2026` kept but flagged prospective in review
  questions.
- 9 Chinese-dynastic records removed as `non-vn` (Liu Song, Liu
  Song→Liang, Sui→Tang transitions, Eastern Wu, Jin–Wu war).
- `vn-letondal-...-1791` removed — a bishop's letter is a document,
  not a timeline event.
- `vn-1267-1269-1270-...-1262` removed — aggregate tribute list with
  no single defensible date.
