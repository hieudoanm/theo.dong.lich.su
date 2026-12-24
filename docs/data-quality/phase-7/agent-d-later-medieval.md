# Phase 7 — Agent D report: later-medieval (36 events)

Scope: later Trần (Thái Tông, three Nguyên–Mông wars, Bạch Đằng, Bình Than,
Diên Hồng), Hồ dynasty and Đại Ngu–Đại Minh war, Ming occupation, Hậu Trần,
Lam Sơn, Lê sơ (Thánh Tông, Hồng Đức code, Lệ Chi viên, Thiên Hưng, Chăm and
Lan Xang wars), Mạc dynasty, Lê–Mạc war, Trịnh–Nguyễn war, Tây Sơn, Gia Long.

Method note: "accessed" below means the source content was returned in full
or near-full text via web search results during this session; "discovered"
means only a URL/title was seen. Primary near-contemporary material cited by
secondary sources (Đại Việt sử ký toàn thư, Khâm định Việt sử Thông giám cương
mục, Minh thực lục, Đại Nam thực lục / Đại Nam liệt truyện for the 18th–19th
century) is flagged where it underpins a date. Vietnamese institutional
sources (baotanglichsu.vn, baotanglichsuquocgia.vn, archives.org.vn, scov.gov.vn,
nssc.gov.vn, dsvh.gov.vn) were preferred; vi.wikipedia was used for discovery
and cross-checking only.

## 1. vn-tran-thai-tong-1225 — Trần Thái Tông lên ngôi

Original: title `Trần Thái Tông lên ngôi`; type `dynastic_transition`;
`historical_status: established`; date `{start: {year: 1225}, precision: year,
certainty: established, calendar: gregorian, display: năm 1225}`; summary:
`Năm 1225, Trần Cảnh lên ngôi hoàng đế, lấy hiệu Trần Thái Tông, mở đầu triều
đại nhà Trần sau khi nhà Lý suy tàn.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Tr%E1%BA%A7n_Th%C3%A1i_T%C3%B4ng (accessed —
  encyclopaedia, quotes ĐVSKTT dates)
- https://scov.gov.vn/dat-nuoc-con-nguoi/tom-tat-bien-nien-su-vn/xiv.-nha-tran-175-nam-1225-1400-quoc-hieu-dai-viet-kinh-do-thang-long-phan-1-.html
  (accessed — Vietnamese government history portal)
- https://nguoikechuyenkinhbac.com/tran-thai-tong-tran-canh-len-ngoi-ngay-nao-bid578.html
  (accessed — notes ĐVSKTT vs ĐVSK tiền biên day-of-month discrepancy 11 vs 12)

Assessments:
- A. Identity: confirmed. Trần Cảnh (later Trần Thái Tông), son of Trần Thừa,
  enthroned after Lý Chiêu Hoàng abdicated; end of 216-year Lý dynasty.
- B. Chronology: accession is recorded in the lunar calendar: abdication
  decree 21/10/Ất Dậu (22/11/1225 Gregorian); formal enthronement at điện
  Thiên An on lunar 12/12/Ất Dậu = **10–11 January 1226 Gregorian**. The
  event year 1225 is the lunar year; storing it as `calendar: gregorian`
  is defensible only as "1225–26". Overlaps `vn-tran-dynasty-1226` (dynasty
  founding, same transition).
- C. Summary: accurate but omits that abdication (10/1225 lunar) and
  enthronement (12/1225 lunar) were two steps.
- D. Context: succession engineered by Trần Thủ Độ; Lý Chiêu Hoàng made
  empress (Chiêu Thánh).
- E. Type: `dynastic_transition` appropriate.
- F. Status: `established`.

Proposed changes:
- date: `{start: {year: 1225, month: 12, day: 12}, precision: day, certainty:
  established, calendar: lunar, display: ngày 12 tháng 12 năm Ất Dậu (1225)
  — tương đương 10–11/1/1226 dương lịch}` or keep year precision with
  `calendar: lunar` and display `tháng 12 năm Ất Dậu (1225)`.
- summary → `Ngày 12 tháng 12 năm Ất Dậu (1225, tức đầu năm 1226 dương lịch),
  Trần Cảnh chính thức lên ngôi tại điện Thiên An sau khi Lý Chiêu Hoàng
  truyền ngôi, lấy niên hiệu Kiến Trung — mở đầu triều đại nhà Trần (1225–1400)
  thay thế nhà Lý.`
- Note overlap with vn-tran-dynasty-1226; do not delete either.
Confidence: high.

## 2. vn-bach-dang-1288 — Trận Bạch Đằng

Original: title `Trận Bạch Đằng`; type `battle`; `established`; date
`{year: 1288, month: 4, precision: month, certainty: approximate,
calendar: gregorian, display: tháng 4 năm 1288}`; summary:
`Trần Hưng Đạo tiêu diệt hạm đội của quân Nguyên-Mông trên sông Bạch Đằng.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Tr%E1%BA%ADn_B%E1%BA%A1ch_%C4%90%E1%BA%B1ng_(1288)
  (accessed)
- https://dsvh.gov.vn/di-tich-lich-su-bach-dang-2960 (accessed — Department of
  Culture and Sports heritage portal; battle dated 8/3 lunar = 9/4/1288)
- https://baoquangninh.vn/tran-thuy-chien-lon-nhat-lich-su-viet-nam-post3231888.html
  (accessed — provincial press, same lunar/Gregorian conversion)

Assessments:
- A. Identity: confirmed — decisive naval engagement of the third
  Nguyên–Mông war, commanded by Trần Quốc Tuấn (Hưng Đạo đại vương).
- B. Chronology: battle fought on **lunar 8/3/Mậu Tý = 9 April 1288
  Gregorian**. The stored Gregorian month 4 is correct; certainty could be
  raised from `approximate` to `established` for the day, but month precision
  is fine. Note lunar-vs-Gregorian convention used elsewhere in the dataset.
- C. Summary: accurate; could note it ended the third invasion.
- D. Context: stake-driven ambush following Ngô Quyền's 938 tactic; Yuan
  fleet destroyed during ebb tide.
- E. Type: `battle` appropriate (though it was the culminating engagement of
  a campaign — overlaps vn-chien-tranh-nguyen-mong-dai-viet-lan-3-1287).
- F. Status: `established`.

Proposed changes: none required. Optionally summary → `Trận thủy chiến trên
sông Bạch Đằng (mùng 8 tháng 3 âm lịch năm Mậu Tý, tức 9/4/1288) do Trần Hưng
Đạo chỉ huy, tiêu diệt gần như toàn bộ hạm đội rút lui của quân Nguyên Mông —
chấm dứt cuộc xâm lược lần thứ ba.`
Confidence: high.

## 3. vn-ho-quy-ly-1400 — Nhà Hồ được thành lập

Original: title `Nhà Hồ được thành lập`; type `political_change`;
`established`; date `{year: 1400, month: 9, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 9 năm 1400}`; summary:
`Năm 1400, Hồ Quý Ly phế truất vua Trần Thiếu Đế, lập nhà Hồ, đổi quốc hiệu
thành Đại Ngu — chấm dứt triều đại nhà Trần kéo dài 175 năm.`

Sources consulted:
- https://vi.wikipedia.org/wiki/H%E1%BB%93_Qu%C3%BD_Ly (accessed — quotes
  ĐVSKTT: "tháng 2 năm Canh Thìn 1400")
- https://scov.gov.vn/dat-nuoc-con-nguoi/con-nguoi-viet-nam/ho-quy-ly.html
  (accessed — "tháng 2 năm Canh Thìn (1400)")
- https://vietnamtourism.vn/index.php/about/items/1960 (accessed — same)

Assessments:
- A. Identity: confirmed. Hồ Quý Ly (then 64) forced abdication of child
  emperor Trần Thiếu Đế, took throne, era Thánh Nguyên, quốc hiệu Đại Ngu.
- B. Chronology: **lunar 2/1400 (Canh Thìn) ≈ March–April 1400 Gregorian**
  (vi.wiki gives reign start 22/3/1400). Stored `month: 9` with
  `calendar: gregorian` is **wrong** — likely a lunar/Gregorian mix-up.
  Hồ Quý Ly abdicated to son Hồ Hán Thương before lunar 12/1400
  (Jan 1401).
- C. Summary: accurate; "175 năm" is the conventional Trần span (1225–1400).
- D. Context: Trần court already hollowed out; Hồ Quý Ly held real power
  since 1394 (Phụ chính Thái sư); Trần Thiếu Đế was ~3 years old.
- E. Type: `political_change` fine (dynastic_transition also arguable).
- F. Status: `established`.

Proposed changes:
- date → `{start: {year: 1400, month: 2}, precision: month, certainty:
  established, calendar: lunar, display: tháng 2 năm Canh Thìn (1400) —
  tương đương tháng 3–4/1400 dương lịch}`.
- summary → `Tháng 2 năm Canh Thìn (1400), Hồ Quý Ly phế truất vua Trần Thiếu
  Đế mới lên ngôi, tự lập làm vua, đổi quốc hiệu thành Đại Ngu, mở đầu nhà Hồ
  (1400–1407) và chấm dứt triều đại nhà Trần.`
Confidence: high.

## 4. vn-ming-occupation-1407 — Thời kỳ thuộc Minh bắt đầu

Original: title `Thời kỳ thuộc Minh bắt đầu`; type `military_campaign`;
`established`; date `{year: 1407, month: 7, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 7 năm 1407}`; summary:
`Quân Minh chiếm Đại Việt và chấm dứt triều đại nhà Hồ.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Nh%C3%A0_Minh_x%C3%A2m_l%C6%B0%E1%BB%A3c_%C4%90%E1%BA%A1i_Ngu
  (accessed — war lunar 4/1406 to lunar 6/1407; capture of Hồ Quý Ly/Hán Thương
  lunar 6/1407)
- https://zaidap.com/1406-binh-tuat-nam-minh-xam-luoc-dai-viet-d393953.htm
  (accessed — lunar-month chronology: main invasion lunar 9/1406)

Assessments:
- A. Identity: confirmed — end of Hồ dynasty and start of ~20-year Ming
  rule (Giao Chỉ, capital Đông Quan).
- B. Chronology: final defeat and capture of the Hồ rulers occurred lunar
  6/1407 (≈ July 1407); Ming formally organised Giao Chỉ administration
  around lunar 7/1407. Stored month 7 Gregorian is approximately right if
  read as lunar; recommend `calendar: lunar` and month 6–7 range or single
  month 7 lunar for the administrative takeover. The *war* ended lunar
  6/1407; occupation proper began then.
- C. Summary: accurate.
- D. Context: Ming punitive expedition under Thành Tổ (Yongle); overlapped
  with Hồ court collapse and Hậu Trần resistance (see §13–14).
- E. Type: `military_campaign` acceptable; could also be
  `political_change`/`administrative_change` since the record marks the start
  of occupation. Keep.
- F. Status: `established`.

Proposed changes: date → `calendar: lunar`, `{start: {year: 1407, month: 7},
display: tháng 7 năm Đinh Hợi (1407) — Minh thiết lập đô hộ Giao Chỉ`};
optionally end-of-war note in summary. Summary → `Quân Minh đánh bại hoàn toàn
nhà Hồ vào tháng 6 năm Đinh Hợi (1407), bắt sống cha con Hồ Quý Ly, Hồ Hán
Thương; tháng sau Minh thiết lập chính quyền đô hộ Giao Chỉ với trung tâm
Đông Quan.`
Confidence: high.

## 5. vn-lam-son-1418 — Khởi nghĩa Lam Sơn bắt đầu

Original: title `Khởi nghĩa Lam Sơn bắt đầu`; type `revolt`; `established`;
date `{year: 1418, precision: year, certainty: established, calendar:
gregorian, display: năm 1418}`; summary: `Lê Lợi phát động khởi nghĩa Lam Sơn
chống lại ách thống trị của nhà Minh.`

Sources consulted:
- https://baotang.thanhhoa.gov.vn/.../Mot-so-hinh-anh-ve-Anh-hung-dan-toc-Le-Loi-va-Khoi-nghia-Lam-Son (accessed — "Ngày mùng 2 tháng giêng năm Mậu Tuất 1418, Lê Lợi dựng cờ khởi nghĩa ở Lam Sơn")
- https://tholoc.thoxuan.thanhhoa.gov.vn/.../khoi-nghia-lam-son.html (accessed — "Mùa xuân, tháng giêng, ngày Canh Thân, năm 1418")
- https://vi.wikipedia.org/wiki/Kh%E1%BB%9Fi_ngh%C4%A9a_Lam_S%C6%A1n (accessed — notes sources differ: Lũng Nhai oath early 1416, banner raised 1418)
- https://thanhhoa.gov.vn/portal/pages/print.aspx?p=16856 (accessed)

Assessments:
- A. Identity: confirmed — Lê Lợi raised the Lam Sơn banner, xưng Bình Định
  vương, at Lam Sơn (Lương Giang, Thanh Hóa).
- B. Chronology: lunar spring 1418 (Mậu Tuất), sources give lunar 1–2/1418;
  ≈ Feb–Mar 1418 Gregorian. Year precision is safe; day varies between
  accounts (2/1 vs Canh Thân day in lunar month 1). Prior oath at Lũng Nhai
  (1416) is a precursor, not the rising.
- C. Summary: accurate.
- D. Context: post-Hậu Trần vacuum; Ming harsh rule; preceded by failed
  Hậu Trần resistance.
- E. Type: `revolt` fine.
- F. Status: `established`.

Proposed changes: date → optionally `{start: {year: 1418, month: 1},
calendar: lunar, display: tháng giêng năm Mậu Tuất (1418)`}; summary →
`Mùa xuân năm Mậu Tuất (1418), Lê Lợi dựng cờ khởi nghĩa tại Lam Sơn (huyện
Lương Giang, Thanh Hóa), xưng Bình Định vương, kêu gọi nhân dân chống ách
đô hộ nhà Minh.`
Confidence: high.

## 6. vn-nguyen-trai-1427 — Nguyễn Trãi cố vấn cho Lê Lợi

Original: title `Nguyễn Trãi cố vấn cho Lê Lợi`; type `political_change`;
`established`; date `{year: 1427, month: 6, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 6 năm 1427}`; summary:
`Năm 1427, Nguyễn Trãi — một trong những nhân vật then chốt của cuộc kháng
chiến chống Minh — hoàn thành 'Bình Ngô đại cáo' tuyên bố nền độc lập và được
Lê Lợi trọng dụng.`

Sources consulted:
- https://vi.wikipedia.org/wiki/B%C3%ACnh_Ng%C3%B4_%C4%91%E1%BA%A1i_c%C3%A1o
  (accessed)
- https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Tr%C3%A3i (accessed — quotes
  Sơn Nam lịch triều đăng khoa khảo / Lịch triều đăng khoa bi khảo: Nguyễn
  Trãi presented Bình Ngô sách at Lỗi Giang autumn Bính Ngọ = 1426; Bình Ngô
  đại cáo composed late 1427/early 1428)
- https://vietnamnet.vn/binh-ngo-dai-cao-ban-tuyen-ngon-doc-lap-thu-2-787106.html
  (accessed — "cuối năm 1427 đầu năm 1428")
- https://suckhoedoisong.vn/binh-ngo-dai-cao-ban-tuyen-ngon-doc-lap-cua-the-ky-15-16953362.htm
  (accessed — argues explicitly the proclamation is 1428, not 1427)

Assessments:
- A. Identity: the *person* is right, but the event conflates two things:
  Nguyễn Trãi's advisory role began earlier (dâng Bình Ngô sách at Lỗi Giang,
  autumn 1426 / lunar Bính Ngọ), and the Bình Ngô đại cáo itself is dated
  1428 (see vn-binh-ngo-dai-cao-1428). Dating the proclamation to lunar
  month 6/1427 is unsupported — drafting likely began late 1427; public
  proclamation was after Lê Lợi's accession in 1428.
- B. Chronology: **wrong as stored** — no source supports "tháng 6 năm
  1427" for completion of the proclamation. Nguyễn Trãi did join the Lỗi
  Giang council in autumn 1426.
- C. Summary: factually wrong on the date embedded in it.
- D. Context: this slug largely duplicates vn-binh-ngo-dai-cao-1428; the
  distinct defensible event is "Nguyễn Trãi dâng Bình Ngô sách / trở thành
  cố vấn của Lê Lợi" (autumn 1426).
- E. Type: `political_change` acceptable for an advisory appointment, but
  content currently reads as a cultural/literary event.
- F. Status: `established` for the person/role; the specific date claim is
  wrong.

Proposed changes (choose one, coordinator decision):
- Option A (re-purpose): title → `Nguyễn Trãi dâng Bình Ngô sách cho Lê
  Lợi`; type → `political_change`; date → `{start: {year: 1426, month: 9},
  calendar: lunar, precision: month, certainty: approximate, display: mùa
  thu năm Bính Ngọ (1426) — theo ghi chép trong Sơn Nam lịch triều đăng khoa
  khảo}`; summary → `Mùa thu năm Bính Ngọ (1426), Nguyễn Trãi dâng "Bình Ngô
  sách" (ba kế sách đánh Minh) tại dinh Lỗi Giang cho Lê Lợi, được trọng
  dụng làm mưu sĩ — nền tảng cho chiến thắng và bản tuyên ngôn Bình Ngô đại
  cáo sau này.`
- Option B: mark this slug `uncertain`/defer pending coordinator ruling on
  overlap with vn-binh-ngo-dai-cao-1428.
Confidence: high that current date/summary are wrong; medium on Option A
wording (the 1426 Lỗi Giang episode rests on later biographical compilations
quoted via vi.wiki — mark certainty `approximate`, and note ĐVSKTT/Lam Sơn
thực lục do not record the first meeting).

## 7. vn-chi-lang-1427 — Trận Chi Lăng

Original: title `Trận Chi Lăng`; type `battle`; `established`; date
`{year: 1427, month: 10, precision: month, certainty: approximate,
calendar: gregorian, display: tháng 10 năm 1427}`; summary: `Chiến dịch
Chi Lăng – Xương Giang là một loạt trận đánh diễn ra từ ngày 18 tháng 9 năm
1427 đến cuối tháng 10 năm 1427 giữa nghĩa quân Lam Sơn ... 15 vạn quân viện
binh nhà Minh do Liễu Thăng và Mộc Thạnh chỉ huy.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Tr%E1%BA%ADn_Chi_L%C4%83ng_%E2%80%93_X%C6%B0%C6%A1ng_Giang (accessed)
- https://langson.nssc.gov.vn/chien-thang-chi-lang-1427/ (accessed — NSSC
  Lạng Sơn: "từ ngày 18 tháng 9 đến ngày 10 tháng 10 năm Đinh Mùi (tức ngày 8
  tháng 10 năm 1427 dương lịch)")
- https://baotanglichsu.vn/vi/Articles/3097/15231/chien-thang-chi-lang-xuong-giang-8-10-djen-3-11-1427.html (accessed)

Assessments:
- A. Identity: confirmed — the Chi Lăng–Xương Giang campaign destroyed the
  Ming relief armies; title should ideally read `Trận Chi Lăng – Xương
  Giang` to reflect that it was a campaign, not a single battle.
- B. Chronology: lunar 9–10/1427 (Đinh Mùi) ≈ 8 Oct–3 Nov 1427 Gregorian.
  Stored month 10 Gregorian is fine. Lunar dates are attested in ĐVSKTT
  tradition via the quoted sources.
- C. Summary: serviceable but lifted from Wikipedia; "15 vạn" follows
  ĐVSKTT (Liễu Thăng 10 vạn + Mộc Thạnh 5 vạn) while Minh thực lục gives
  ~7 vạn for Liễu Thăng's column — a documented source disagreement worth a
  parenthetical.
- D. Context: Vương Thông besieged in Đông Quan; campaign forced Ming
  negotiations.
- E. Type: `battle` acceptable; `military_campaign` more accurate.
- F. Status: `established`.

Proposed changes: title → `Trận Chi Lăng – Xương Giang`; type →
`military_campaign`; summary → `Chiến dịch Chi Lăng – Xương Giang (âm lịch
tháng 9–10 năm Đinh Mùi, tức 8/10–3/11/1427) do Lê Lợi, Lê Sát chỉ huy, tiêu
diệt hai đạo viện binh nhà Minh của Liễu Thăng và Mộc Thạnh — quân số viện
binh ước 15 vạn theo Đại Việt sử ký toàn thư (Minh sử ghi thấp hơn); Liễu
Thăng tử trận, Vương Thông phải cầu hòa.`
Confidence: high.

## 8. vn-binh-ngo-dai-cao-1428 — Bình Ngô đại cáo

Original: title `Bình Ngô đại cáo`; type `cultural_event`; `established`;
date `{year: 1428, month: 2, precision: month, certainty: approximate,
calendar: gregorian, display: tháng 2 năm 1428}`; summary:
`Nguyễn Trãi tuyên bố nền độc lập qua tác phẩm Bình Ngô đại cáo.`

Sources consulted:
- https://vi.wikipedia.org/wiki/B%C3%ACnh_Ng%C3%B4_%C4%91%E1%BA%A1i_c%C3%A1o (accessed — "Ra đời 1428", read at Lê Lợi's accession)
- https://baotang.thanhhoa.gov.vn/.../Mot-so-hinh-anh... (accessed — Lê Lợi
  enthroned 29/4/1428, proclamation read then)
- https://vietnamnet.vn/binh-ngo-dai-cao-ban-tuyen-ngon-doc-lap-thu-2-787106.html (accessed)
- https://suckhoedoisong.vn/binh-ngo-dai-cao-ban-tuyen-ngon-doc-lap-cua-the-ky-15-16953362.htm (accessed — explicitly 1428)

Assessments:
- A. Identity: confirmed — proclamation by Nguyễn Trãi on Lê Lợi's behalf.
- B. Chronology: composed late 1427–early 1428; proclaimed at Lê Lợi's
  enthronement in lunar 3–4/1428 (≈ April–May 1428 Gregorian). Stored
  `month: 2, calendar: gregorian` is probably wrong — lunar month 3/1428 ≈
  April 1428. Recommend `calendar: lunar` with month 3 or 4 (sources differ
  slightly: "Tháng 4 năm 1428, Lê Lợi lên ngôi" per vi.wiki Bình Ngô).
- C. Summary: accurate; could name it Vietnam's second declaration of
  independence (after Nam quốc sơn hà).
- D. Context: post-victory legitimation; earliest extant text via 1697 ĐVSKTT
  edition (Hoàng Việt văn tuyển 1825).
- E. Type: `cultural_event` fine (also functions as political declaration).
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1428, month: 4}, precision: month,
certainty: approximate, calendar: lunar, display: tháng 4 năm 1428 (âm lịch)
— đọc trong lễ lên ngôi của Lê Lợi}`; summary → `Sau khi đánh đuổi quân Minh,
Lê Lợi lên ngôi (29/4/1428) và cho Nguyễn Trãi đọc Bình Ngô đại cáo — bản
tuyên ngôn khẳng định nền độc lập của Đại Việt, được xem là bản tuyên ngôn
độc lập thứ hai sau Nam quốc sơn hà.`
Confidence: medium-high (exact lunar month varies 3 vs 4 across sources).

## 9. vn-le-thanh-tong-1460 — Lê Thánh Tông trị vì

Original: title `Lê Thánh Tông trị vì`; type `political_change`;
`established`; date `{year: 1460, precision: year, certainty: established,
calendar: gregorian, display: năm 1460}`; summary: `Năm 1460, Lê Tư Thành lên
ngôi, lấy hiệu Lê Thánh Tông; triều Lê sơ đạt đỉnh cao về cải cách hành
chính, pháp luật và văn hóa.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Ch%C3%ADnh_bi%E1%BA%BFn_Thi%C3%AAn_H%C6%B0ng (accessed)
- https://vi.wikipedia.org/wiki/L%C3%AA_Th%C3%A1nh_T%C3%B4ng (accessed)
- https://nghiencuuquocte.org/2023/05/01/le-nghi-dan-bi-phe-truat-le-thanh-tong-len-ngoi/ (accessed — lunar 6/1460 = 24/6/1460; niên hiệu Quang Thuận năm 1)

Assessments:
- A. Identity: confirmed — Lê Nghi Dân (Thiên Hưng đế) overthrown lunar
  6/1460 by Nguyễn Xí, Đinh Liệt et al.; Lê Tư Thành (age ~18) enthroned as
  Lê Thánh Tông, era Quang Thuận then Hồng Đức.
- B. Chronology: lunar 6/1460 ≈ June 1460 Gregorian; year correct.
- C. Summary: accurate; peak of Lê sơ under his 38-year reign.
- D. Context: resolves the Thiên Hưng succession crisis (see §21); Lê
  Khắc Xương (brother) forced to suicide; lingering questions about Lê
  Nhân Tông's parentage noted in scholarship.
- E. Type: `political_change` fine.
- F. Status: `established`.

Proposed changes: none required; optionally date lunar month 6. Summary may
append `— kết thúc chính biến Thiên Hưng.`
Confidence: high.

## 10. vn-hong-duc-code-1483 — Ban hành luật Hồng Đức

Original: title `Ban hành luật Hồng Đức`; type `law`; `established`;
date `{year: 1483, precision: year, certainty: established, calendar:
gregorian, display: năm 1483}`; summary: `Bộ luật Hồng Đức được ban hành và
trở thành một trong những bộ luật quan trọng nhất của Việt Nam.`

Sources consulted:
- https://lsu.vn/tin-phap-luat/quoc-trieu-hinh-luat (accessed — 1483,
  6 quyển 722 điều)
- https://www.nxbctqg.org.vn/2017-03-31-01-58-50.html (accessed)
- https://tlpl.moj.gov.vn/Pages/chi-tiet-de-tai.aspx?CategoryDT=DT&ItemID=84
  (accessed — Ministry of Justice research page presenting **three competing
  dating views**: 1477; "Hồng Đức era 1470–1497"; drafted from 1428)
- https://www.uel.edu.vn/tin-tuc/ky-niem-579-nam-ngay-sinh-danh-nhan-luat-le-thanh-tong (accessed)

Assessments:
- A. Identity: confirmed — Quốc triều hình luật (Bộ luật Hồng Đức),
  promulgated under Lê Thánh Tông's Hồng Đức era.
- B. Chronology: conventional dating 1483; scholarly literature records
  genuine disagreement (1477 proposal; some argue compilation began 1428).
  The event itself is established; the *precise promulgation year* carries a
  documented minority view.
- C. Summary: accurate.
- D. Context: codification peak of Lê sơ legal system.
- E. Type: `law` appropriate.
- F. Status: `established` is defensible; `disputed` would overstate — the
  1483 promulgation is the mainstream date. Recommend keeping `established`
  and noting the dating debate in context/summary or a status_note.

Proposed changes: none required on date; consider adding context field or
status_note: `Năm ban hành 1483 là niên biểu thông dụng; một số nghiên cứu đề
xuất 1477 hoặc cho rằng việc soạn thảo bắt đầu từ 1428 (xem tlpl.moj.gov.vn).`
Confidence: high on event, medium on exact year (documented dispute).

## 11. vn-mac-dynasty-1527 — Nhà Mạc được thành lập

Original: title `Nhà Mạc được thành lập`; type `administrative_change`;
`established`; date `{year: 1527, month: 6, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 6 năm 1527}`; summary:
`Mạc Đăng Dung chiếm ngôi và thành lập triều đại nhà Mạc.`

Sources consulted:
- https://vi.wikipedia.org/wiki/M%E1%BA%A1c_Th%C3%A1i_T%E1%BB%95 (accessed —
  15/6/1527 enthronement, era Đại Chính? no — Mạc Thái Tổ era "Đại Chính"
  began 1529 under Đăng Doanh; Thái Tổ's era was "Đại Nguyên"? Note: he took
  era name... check — sources say Mạc Đăng Dung era Đại Chính? Actually Đăng
  Dung's era name was Đại Nguyên (1527); Đăng Doanh used Đại Chính (1530).
  I did not fully verify Đăng Dung's era name — flag below.)
- https://haiphong.gov.vn/danh-nhan/mac-dang-dung-1483-1540-622033 (accessed —
  "tháng 6 năm 1527 ... phế truất Cung Hoàng lên ngôi")
- https://scov.gov.vn/dat-nuoc-con-nguoi/tom-tat-bien-nien-su-vn/xix.-nha-mac-65-nam-1527-1592-kinh-do-dong-do-ha-noi-.html (accessed)
- https://baotanglichsu.vn/vi/Articles/3098/12984/... (accessed — Mạc
  regarded as "ngụy" by official historiography; modern reassessment)

Assessments:
- A. Identity: confirmed — Mạc Đăng Dung deposed Lê Cung Hoàng and founded
  the Mạc dynasty (1527–1592 effective; remnants to ~1677).
- B. Chronology: lunar 6/1527 (≈ July 1527 Gregorian); sources give
  15/6/1527 which may itself be lunar. Stored month 6 fine; recommend
  `calendar: lunar`.
- C. Summary: accurate but note **legitimacy dispute**: ĐVSKTT/Khâm định treat
  Mạc as "ngụy" (usurper); modern historiography treats it as a dynasty.
  Also overlaps `vn-dai-viet-bi-phan-liet-1527` (month 1 — inconsistent).
- D. Context: end of Lê sơ decline; Mạc controlled Thăng Long; Hậu Lê
  restoration began 1533 (see §24).
- E. Type: `administrative_change` weak — this is a dynastic transition /
  civil-war outcome. Recommend `dynastic_transition` or `political_change`.
- F. Status: `established` (the usurpation is documented; its
  "legitimacy" is historiographically contested, which is a framing issue
  not an existence issue).

Proposed changes: type → `dynastic_transition`; date → `calendar: lunar`,
`{start: {year: 1527, month: 6}, display: tháng 6 năm Bính Tuất (1527)}`;
summary → `Tháng 6 năm Bính Tuất (1527), Mạc Đăng Dung phế truất Lê Cung
Hoàng, lên ngôi lập nhà Mạc — sử sách chính thống đời sau gọi là "ngụy Mạc"
nhưng sử học hiện đại xem là một vương triều thực tế cai trị phần lớn Đàng
Ngoài đến 1592 (tàn dư đến cuối thế kỷ XVII).` Flag overlap with
vn-dai-viet-bi-phan-liet-1527 (which stores month 1 — reconcile).
Confidence: high.

## 12. vn-trinh-nguyen-war-1627 — Chiến tranh Trịnh-Nguyễn bắt đầu

Original: title `Chiến tranh Trịnh-Nguyễn bắt đầu`; type `military_campaign`;
`established`; date `{year: 1627, precision: year, certainty: established,
calendar: gregorian, display: năm 1627}`; summary: `Năm 1627, chúa Nguyễn
Phúc Nguyên đem quân vượt sông Gianh đánh chúa Trịnh ở Đàng Ngoài, mở đầu
cuộc phân tranh Trịnh–Nguyễn kéo dài gần 50 năm.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Tr%E1%BB%8Bnh_%E2%80%93_Nguy%E1%BB%85n_ph%C3%A2n_tranh (accessed)
- https://www.baoquangbinh.vn/van-hoa/202410/nhung-tran-chien-lich-su-o-cua-bien-nhat-le-thoi-trinh-nguyen-phan-tranh-2221836/ (accessed — first battle lunar 3/Đinh Mão 1627 at Nhật Lệ)
- https://scov.gov.vn/ban-sac-van-hoa/viet-su-giai-thoai/chua-trinh-da-chuan-bi-khai-chien-voi-chua-nguyen-nhu-the-nao-.html (accessed)
- https://vnexpress.net/chua-nguyen-dau-tien-tach-khoi-chinh-quyen-le-trinh-3689527-p7.html (accessed)

Assessments:
- A. Identity: confirmed — first armed clash of the Trịnh–Nguyễn
  partition wars (conventional span 1627–1672, ~45 years).
- B. Chronology: first engagement lunar 3/1627 (≈ April 1627) around cửa
  biển Nhật Lệ, Quảng Bình. Year 1627 correct.
- C. Summary: **follows the Nguyễn-side (Đại Nam thực lục) account** that
  Nguyễn Phúc Nguyên attacked first. Modern scholarship (per vi.wiki
  phân tranh article and vnexpress) holds the Trịnh court manufactured the
  casus belli (tax/sắc thư demands 1624–26) and that Nguyễn border troops
  made the first armed provocation; the "vượt sông Gianh" framing is the
  Nguyễn dynastic version. This is a documented historiographical dispute.
- D. Context: "vua Lê chúa Trịnh" vs "chúa Nguyễn"; nominal Lê emperor in
  Thăng Long; war ended 1672 (Vân Đồn/Hiền Quan), leaving the Gianh river
  frontier — relevant to later Tây Sơn/Gia Long narrative.
- E. Type: `military_campaign` acceptable (first campaign of a war).
- F. Status: `established` for the war's start; the *direction of
  responsibility* is disputed — recommend keeping `established` but fixing
  summary to present both accounts.

Proposed changes: summary → `Năm Đinh Mão (1627), sau các đòi hỏi triều cống
và sắc thư gây tranh cãi (theo sử Nguyễn thì chúa Nguyễn Phúc Nguyên vượt
sông Gianh đánh trước; theo nghiên cứu hiện đại thì quân biên giới Nguyễn
khiêu khích trước còn Trịnh Tráng mượn cớ khai chiến), hai bên giao chiến
đầu tiên ở cửa biển Nhật Lệ — mở đầu cuộc phân tranh Trịnh–Nguyễn kéo dài
gần nửa thế kỷ (1627–1672).` Date → optionally lunar month 3/1627.
Confidence: high on event; medium on attribution (documented dispute).

## 13. vn-tran-ngoi-xung-gian-dinh-de-lap-nen-nha-hau-tran-1407 — Trần Ngỗi xưng Giản Định đế

Original: title `Trần Ngỗi xưng Giản Định đế, lập nên nhà Hậu Trần`;
type `political_change`; `established`; date `{year: 1407, month: 1,
precision: month, certainty: approximate, calendar: gregorian, display:
tháng 1 năm 1407}`; summary: biography-style text about Giản Định Đế
(1375–1410), son of Trần Nghệ Tông.

Sources consulted:
- https://vi.wikipedia.org/wiki/Gi%E1%BA%A3n_%C4%90%E1%BB%8Bnh_%C4%90%E1%BA%BF (accessed)
- https://vi.wikipedia.org/wiki/Nh%C3%A0_H%E1%BA%ADu_Tr%E1%BA%A7n (accessed — "thành lập tháng 10 âm lịch năm 1407 tại Ninh Bình")
- https://scov.gov.vn/dat-nuoc-con-nguoi/tom-tat-bien-nien-su-vn/xvi.-hau-tran-1407-1414-.html (accessed)

Assessments:
- A. Identity: confirmed — Trần Ngỗi (also phiên âm Quỹ), son of Trần
  Nghệ Tông, took the era name Giản Định, ruled 1407–1409 (then Thái
  thượng hoàng until death 1410), base in Nghệ An/Ninh Bình.
- B. Chronology: **recorded month likely wrong** — vi.wiki Hậu Trần states
  the house was founded lunar 10/1407 at Ninh Bình. Some accounts place the
  proclamation late 1407 (after Ming occupation lunar 6–7/1407). Stored
  month 1 has no support found.
- C. Summary: biography filler; needs event-specific rewrite (already flagged
  `needs_source` in reviews).
- D. Context: legitimacy wrapper for anti-Ming resistance; ĐVSKTT calls it
  "nhà Hậu Trần"; Khâm định does not use the dynasty label.
- E. Type: `political_change` acceptable.
- F. Status: `established` for the proclamation; note the "Hậu Trần"
  construct itself is a later-historiography framing (ĐVSKTT yes, Khâm định
  no).

Proposed changes: date → `{start: {year: 1407, month: 10}, calendar: lunar,
precision: month, certainty: approximate, display: tháng 10 năm 1407 (âm
lịch)`}; summary → `Sau khi nhà Hồ bị quân Minh tiêu diệt (1407), Trần
Ngỗi — cháu nội Trần Nghệ Tông — xưng Giản Định đế tại Ninh Bình/Nghệ An,
lập nhà Hậu Trần (1407–1414) làm lá cờ kháng chiến chống đô hộ Minh.`
Confidence: medium (exact lunar month attested in one secondary source;
primary-text check advised).

## 14. vn-nha-hau-tran-bi-nha-minh-danh-bai-1413 — Nhà Hậu Trần bị nhà Minh đánh bại

Original: title `Nhà Hậu Trần bị nhà Minh đánh bại`; type
`military_campaign`; `established`; date `{year: 1413, precision: year,
certainty: established, calendar: gregorian, display: năm 1413}`; summary:
`Hậu Trần (chữ Nôm ... ) là một triều đại trong lịch sử Việt Nam từ 1407 đến
1414 mà các sách sử vẫn chưa thống nhất cách gọi...`

Sources consulted:
- https://vi.wikipedia.org/wiki/Tr%C3%B9ng_Quang_%C4%90%E1%BA%BF (accessed —
  final defeat lunar 9/1413 at kênh Sái Già; Trùng Quang captured by Trương
  Phụ, drowned/committed suicide on the way to China, lunar 4/1414)
- https://vi.wikipedia.org/wiki/Chi%E1%BA%BFn_tranh_Minh_%E2%80%93_Vi%E1%BB%87t_(1407%E2%80%931414) (accessed — lunar-month detail)
- https://scov.gov.vn/.../xvi.-hau-tran-1407-1414-.html (accessed)

Assessments:
- A. Identity: confirmed — end of armed Hậu Trần resistance.
- B. Chronology: decisive collapse lunar 9–11/1413; last emperor captured
  lunar 4/1414. Year 1413 marks effective military defeat — defensible;
  strictly the dynasty's last figure fell in 1414.
- C. Summary: definitional/dynasty-label discussion, not an event
  description — needs rewrite (flagged `needs_source` in reviews).
- D. Context: naming dispute (ĐVSKTT "nhà Hậu Trần" vs Khâm định silence)
  belongs in context, not summary.
- E. Type: `military_campaign` fine.
- F. Status: `established`.

Proposed changes: summary → `Cuối năm 1413 (âm lịch), sau trận kênh Sái Già
và các trận truy kích của Trương Phụ, lực lượng Hậu Trần tan vỡ: Đặng Dung,
Nguyễn Cảnh Dị bị bắt, Trùng Quang đế chạy sang Lão Qua rồi bị áp giải —
tháng 4 năm 1414 ông tự vẫn trên đường về Trung Quốc; nhà Hậu Trần diệt
vong, chấm dứt kháng chiến vũ trang chống Minh.` Optionally add
`end`/note that capture was lunar 4/1414.
Confidence: high.

## 15. vn-vu-an-le-chi-vien-1442 — Vụ án Lệ Chi viên

Original: title `Vụ án Lệ Chi viên`; type `political_change`; `established`;
date `{year: 1442, precision: year, certainty: established, calendar:
gregorian, display: năm 1442}`; summary: `Vụ án Lệ Chi viên, tức Vụ án vườn
vải, là một vụ án oan nổi tiếng thời Lê sơ. Qua vụ án này, quan Đại thần Hành
khiển Nguyễn Trãi và vợ là Lễ nghi học sĩ Nguyễn Thị Lộ bị triều đình Lê Sơ
kết tội giết vua Lê Thái Tông, bắt tội chém đầu đến 3 họ nhà Nguyễn Trãi.`

Sources consulted:
- https://vi.wikipedia.org/wiki/V%E1%BB%A5_%C3%A1n_L%E1%BB%87_Chi_vi%C3%AAn (accessed — lunar dates)
- https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Tr%C3%A3i (accessed)
- https://www.khoavanhoc-ngonngu.edu.vn/nghien-cuu/van-hoa-lich-su-triet-hoc/3658-tro-lai-vu-an-le-chi-vien.html (accessed — quotes ĐVSKTT kỷ thực lục quyển XI verbatim)
- https://vnexpress.net/hung-thu-that-su-dang-sau-an-tru-di-tam-toc-cua-nguyen-trai-4780437.html (accessed — modern reassessment: possible political purge by Thái hậu Nguyễn Thị Anh)

Assessments:
- A. Identity: confirmed — Nguyễn Trãi, Nguyễn Thị Lộ (and three lineages)
  executed for alleged regicide of Lê Thái Tông.
- B. Chronology: death of Thái Tông lunar 8/4/Nhâm Tuất (4 lunar =
  7/9/1442 Gregorian); executions lunar 8/16 = 19/9/1442. Year 1442 correct.
- C. Summary: accurate; "oan" (wrongful conviction) is the mainstream
  assessment; modern scholarship debates whether murder vs. natural death
  and whether it was a factional purge — genuine uncertainty remains about
  the cause of death.
- D. Context: Nguyễn Thị Lộ's court role; ĐVSKTT vs Khâm định vs Lê Quý
  Đôn accounts differ in detail.
- E. Type: `political_change` acceptable (judicial/political event;
  `cultural_event` no).
- F. Status: `established` for the case and executions; the *cause of the
  king's death* remains `uncertain` — could merit a status_note.

Proposed changes: summary → append `Vụ án được minh oan một phần dưới thời
Lê Thánh Tông (1464); nguyên nhân cái chết của Lê Thái Tông vẫn chưa rõ —
giả thuyết chính trị (thanh trừng phe cánh) được nhiều nhà nghiên cứu hiện
đại ủng hộ.` Optionally type → keep. Date could be lunar 8/1442.
Confidence: high.

## 16. vn-chinh-bien-thien-hung-le-thanh-tong-len-ngoi-1459 — Chính biến Thiên Hưng

Original: title `Chính biến Thiên Hưng, Lê Thánh Tông lên ngôi`; type
`dynastic_transition`; `established`; date `{year: 1459, precision: year,
certainty: established, calendar: gregorian, display: năm 1459}`; summary:
generic History-of-Vietnam boilerplate (unrelated text).

Sources consulted:
- https://vi.wikipedia.org/wiki/Ch%C3%ADnh_bi%E1%BA%BFn_Thi%C3%AAn_H%C6%B0ng (accessed)
- https://vi.wikipedia.org/wiki/L%C3%AA_Nghi_D%C3%A2n (accessed — coup lunar
  3/10/Kỷ Mão = 28/10/1459; enthroned lunar 7/10)
- https://scov.gov.vn/dat-nuoc-con-nguoi/viet-nam-su-luoc/tu-chu-thoi-dai-chuong-xv.-nha-le.html (accessed — "Nghi Dân cướp ngôi được 8 tháng ... tháng 6 năm Canh Thìn (1460)" bị lật)

Assessments:
- A. Identity: confirmed — three coups lunar 10/1459–6/1460 (Kỷ Mão–Canh
  Thìn); Nghi Dân killed Nhân Tông, seized throne as Thiên Hưng đế, then
  was overthrown and forced suicide lunar 6/1460; Lê Tư Thành enthroned.
- B. Chronology: coup year 1459 (lunar 10/1459 = Oct–Nov 1459 Gregorian);
  the *outcome* (Thánh Tông on throne) is lunar 6/1460. This event conflates
  two moments across a year boundary — acceptable as "chính biến" but note
  both dates.
- C. Summary: **wrong** — contains generic History-of-Vietnam filler, no
  event content. Must be rewritten (flagged `needs_source`).
- D. Context: succession struggle among Thái Tông's sons; questions about
  Nhân Tông's parentage; Lê Nghi Dân's own claim to be Thái Tông's son is
  doubted in scholarship (he allegedly admitted non-paternity in his
  accession edict per the quoted text).
- E. Type: `dynastic_transition` acceptable; could split coup (1459) and
  restoration (1460) but overlap with vn-le-thanh-tong-1460 exists — note.
- F. Status: `established`.

Proposed changes: summary → `Từ tháng 10 năm Kỷ Mão (1459), Lạng Sơn vương
Lê Nghi Dân liên tiếp đảo chính: giết vua Nhân Tông và Thái hậu, tự lập
niên hiệu Thiên Hưng; bị các đại thần (Nguyễn Xí, Đinh Liệt...) lật đổ và
bức tử tháng 6 năm Canh Thìn (1460), Lê Tư Thành lên ngôi — về sau là Lê
Thánh Tông.` Date → optionally month 10 lunar 1459. Type keep.
Confidence: high.

## 17. vn-chien-tranh-viet-chiem-mien-bac-chiem-thanh-sap-nhap-va-1471 — Chiến tranh Việt–Chiêm 1471

Original: title `Chiến tranh Việt–Chiêm, miền bắc Chiêm Thành sáp nhập vào
Đại Việt`; type `military_campaign`; `established`; date `{year: 1471,
precision: year, certainty: established, calendar: gregorian, display: năm
1471}`; summary: `Chiến tranh Việt – Chiêm 1471 là cuộc chiến do vua Lê Thánh
Tông của Đại Việt phát động vào năm 1471 nhằm chống lại vương quốc Chiêm
Thành ở phương Nam. Quân đội Đại Việt thắng lớn, và Chiêm Thành suy yếu đến
mức hầu như không còn được nhắc đến trong sử sách.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Champa%E2%80%93%C4%90%E1%BA%A1i_Vi%E1%BB%87t_War_%281471%29 (discovered via citation field; content partially surfaced)
- https://vi.wikipedia.org/wiki/Chi%E1%BA%BFn_tranh_%C4%90%E1%BA%A1i_Vi%E1%BB%87t_%E2%80%93_Lan_Xang_(1479%E2%80%931480) (accessed — notes "Đại Việt đã chinh phục vương quốc Champa vào năm 1471")
- https://danviet.vn/chien-tranh-dai-viet-lan-xang-... (accessed, partial)

Assessments:
- A. Identity: confirmed — Lê Thánh Tông's 1471 campaign culminated in the
  capture of Vijaya (Chà Bàn, Đồ Bàn), king Bàn La Trà Toàn killed; northern
  Champa (from Thuận Hóa southward, later Thuận An/Quảng Nam) annexed as
  Tân Bình/Quảng Nam–Bình Định expansion; Champa reduced to a rump around
  Panduranga (Phan Rang).
- B. Chronology: campaign lunar 1471 (≈ mid/late 1471 Gregorian); year fine.
- C. Summary: accurate; could add that capture of Vijaya occurred lunar
  6/1471 and Bàn La Trà Toán died.
- D. Context: preceded by border raids (1469, 1470); gunpowder weapons
  played a noted role per scholarship; annexation sometimes dated lunar
  6/1471.
- E. Type: `military_campaign` fine.
- F. Status: `established`.

Proposed changes: none required; optional summary enrichment naming
Vijaya/Chà Bàn and king Bàn La Trà Toán.
Confidence: medium-high (did not open a dedicated Vietnamese institutional
source for this event; relied on vi.wiki + cross-references).

## 18. vn-chien-tranh-dai-viet-lan-xang-1478 — Chiến tranh Đại Việt–Lan Xang

Original: title `Chiến tranh Đại Việt–Lan Xang`; type `military_campaign`;
`established`; date `{year: 1478, precision: year, certainty: established,
calendar: gregorian, display: năm 1478}`; summary: `Chiến tranh Đại Việt –
Lan Xang là cuộc chiến giữa nhà Hậu Lê nước Đại Việt với Lan Xang (Lào)...`

Sources consulted:
- https://vi.wikipedia.org/wiki/Chi%E1%BA%BFn_tranh_%C4%90%E1%BA%A1i_Vi%E1%BB%87t_%E2%80%93_Lan_Xang_(1479%E2%80%931480) (accessed — article itself titled 1479–1480)
- https://en.wikipedia.org/wiki/%C4%90%E1%BA%A1i_Vi%E1%BB%87t%E2%80%93Lan_Xang_War_(1479%E2%80%931484) (accessed via search — "invasion began September 1479 ... approximately five years to 1484")
- https://scov.gov.vn/dat-nuoc-con-nguoi/viet-nam-su-luoc/tu-chu-thoi-dai-chuong-xv.-nha-le.html (accessed — "Đến năm Kỷ Hợi (1479) ... Lê Thọ Vực ... đánh đuổi vua Lão Qua"; then Bồn Man campaign)
- https://jst-ud.vn/jst-ud/article/download/711/711/5734 (accessed — journal
  article on the war)

Assessments:
- A. Identity: confirmed — Lê Thánh Tông's western campaigns against Lan
  Xang (Lão Qua) and Bồn Man (Muang Phuan/Xieng Khuang), including sack of
  Luang Prabang.
- B. Chronology: **start year likely wrong** — Vietnamese sources date the
  first campaign to lunar Kỷ Hợi = **1479** (the event's own wiki link is
  titled 1479–1480). Gregorian 1478 would correspond to lunar late 1478;
  no source found supporting a 1478 start. End date varies: vi.wiki
  1479–1480 vs en.wiki 1479–1484 (withdrawal under Ming pressure). Recommend
  year 1479 and note the 1480/1484 end-date divergence.
- C. Summary: accurate on causes (Bồn Man rebellion, Lan Xang raids) and
  connection to post-1471 expansion.
- D. Context: gunpowder weapons noted as decisive in scholarship; Ming
  concern over Yunnan frontier eventually forced withdrawal.
- E. Type: `military_campaign` fine.
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1479}, display: năm Kỷ Hợi (1479)`};
title optionally `Chiến tranh Đại Việt–Lan Xang (1479–1484)`; summary append
`Chiến sự kéo dài đến khoảng 1480–1484 tùy nguồn (vi.wikipedia ghi 1479–1480,
nguồn Anh ghi 1479–1484); Đại Việt chiếm và phá hủy Luang Prabang, bình định
Bồn Man.` Overlaps vn-le-thanh-tong-tiep-tuc-mo-chien-dich-...-1479 — note.
Confidence: high on 1479 start; medium on end date.

## 19. vn-mac-dynasty-1527 — see §11 (done above; same slug)

*(This slug is #11 in the list; covered.)*

## 20. vn-chien-tranh-le-mac-1533 — Chiến tranh Lê–Mạc

Original: title `Chiến tranh Lê–Mạc`; type `military_campaign`;
`established`; date `{year: 1533, month: 1, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 1 năm 1533}`; summary:
`Nội chiến Lê – Mạc (1533–1677) là cuộc nội chiến giữa Nhà Mạc và Nhà Hậu
Lê trong lịch sử Việt Nam. Phe chống nhà Mạc về sau khi chép sử có gọi đây
là thời kỳ Phù Lê diệt Mạc.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Kim (accessed — Nguyễn Kim's
  base at Ai Lao, campaigns from 1531)
- https://vi.wikipedia.org/wiki/L%C3%AA_Trang_T%C3%B4ng (accessed — enthroned
  1533 by Nguyễn Kim/Lại Thế Vinh/Trịnh Kiểm)
- https://scov.gov.vn/ban-sac-van-hoa/viet-su-giai-thoai/chinh-quyen-vua-le-chua-trinh-thuc-su-co-tu-luc-nao-.html (accessed — "năm Quý Tị (1533)... Lê Ninh... tức vua Lê Trang Tông")
- https://www.baodaklak.vn/.../nguyen-kim-khai-quoc-trieu-le-trung-hung... (accessed)

Assessments:
- A. Identity: confirmed — restoration war; Nguyễn Kim enthroned Lê Ninh
  (Lê Trang Tông) in 1533 (Quý Tỵ), beginning the Lê trung hưng / Nam–Bắc
  triều period.
- B. Chronology: conventional start 1533; stored month 1 unsupported —
  enthronement commonly placed mid/late 1533. End date disputed:
  1592 (Mạc main line destroyed at Cao Bằng) vs 1677 (last Mạc claimant
  killed) — record's "1533–1677" follows the maximalist convention; vi.wiki
  Lê–Mạc War article title says 1533–1677 while other accounts use
  1533–1592. Documented variance.
- C. Summary: accurate; should name the restored emperor (Lê Trang Tông,
  né Lê Ninh) and note Trịnh Kiểm/Nguyễn Kim as real powers.
- D. Context: "phù Lê diệt Mạc" slogan; Mạc vs Lê both claimed legitimacy;
  war intertwined with later Trịnh–Nguyễn division.
- E. Type: `military_campaign` acceptable (war); could be `revolt`/civil
  war — keep.
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1533}, calendar: lunar?, display:
năm Quý Tỵ (1533)`} (drop unsupported month 1); summary → `Năm Quý Tỵ
(1533), Nguyễn Kim, Trịnh Kiểm... đón Lê Ninh (Lê Trang Tông) lên ngôi ở
Thanh Hóa/Ai Lao, tái lập nhà Lê — mở đầu cuộc nội chiến Lê–Mạc (thường
định niên 1533–1592, có nguồn kéo đến 1677) mà sử gia gọi là thời kỳ "phù Lê
diệt Mạc".`
Confidence: high.

## 21. (already covered as #16 Thiên Hưng — see §16)

## 22. vn-nguyen-anh-duoc-tuong-do-thanh-nhan-nhon-don-va-lap-lam-1778 — Nguyễn Ánh được lập làm chúa Nguyễn mới

Original: title `Nguyễn Ánh được lập làm chúa Nguyễn mới`; type
`political_change`; `established`; date `{year: 1778, month: 3, precision:
month, certainty: approximate, calendar: gregorian, display: tháng 3 năm
1778}`; summary: `Năm 1778, tướng Đỗ Thanh Nhân đón Nguyễn Ánh và lập ông làm
chúa Nguyễn mới.`

Sources consulted:
- https://vi.wikipedia.org/wiki/%C4%90%E1%BB%97_Thanh_Nh%C6%A1n (accessed)
- https://nguoikesu.com/dong-lich-su/nha-tay-son/lat-do-chua-nguyen (accessed — "Nguyễn Ánh được tướng Đỗ Thanh Nhân (Nhơn) đón và lập làm chúa Nguyễn mới (1778)... được các tướng tôn làm Đại nguyên súy, Nhiếp quốc ch...")
- https://baophapluat.vn/bi-kich-dung-tuong-do-thanh-nhon... (accessed — "Đầu năm Mậu Tuất (1778), Nguyễn Ánh... được các tướng tôn làm Đại nguyên súy Nhiếp quốc chính")
- https://vi.wikipedia.org/wiki/Gia_Long (accessed — "cũng chỉ trong tháng 2 năm 1778... được các tướng tôn làm Đại nguyên súy Nhiếp quốc chính")

Assessments:
- A. Identity: confirmed — after the 1777 destruction of the Nguyễn lord's
  family, Đỗ Thanh Nhơn (Đông Sơn army) received the teenage Nguyễn Ánh and
  the surviving officers acclaimed him "Đại nguyên súy Nhiếp quốc chính" —
  effectively restoring the Nguyễn claimant cause.
- B. Chronology: sources place it lunar early 1778 (Mậu Tuất): vi.wiki
  Gia Long says "tháng 2 năm 1778" for the surrounding events; stored month
  3 Gregorian is plausible but unverified — recommend lunar month or year
  precision. (The prompt's claim that this slug is "marked disputed" does
  **not** match the file: `historical_status: established`, review status
  `needs_source` for summary rewrite only. The *disputed* slug is the next
  one, vn-nguyen-anh-xung-vuong-1780.)
- C. Summary: accurate; note title says "chúa Nguyễn" while sources say he
  was acclaimed "Đại nguyên súy Nhiếp quốc chính" first; formal "chúa"
  style/xưng vương came 1780.
- D. Context: one of several competing restorations (Đỗ Thanh Nhơn vs later
  Nguyễn Ánh); French aid via Pigneau de Béhaine begins this period.
- E. Type: `political_change` fine.
- F. Status: `established`.

Proposed changes: summary → `Đầu năm Mậu Tuất (1778), sau khi gần hết gia
tộc chúa Nguyễn bị Tây Sơn giết (1777), tướng Đỗ Thanh Nhơn đón Nguyễn Ánh
(17 tuổi) và cùng quân Đông Sơn tôn ông làm "Đại nguyên súy Nhiếp quốc
chính" — danh nghĩa khôi phục cơ nghiệp chúa Nguyễn ở Gia Định, mở đường
cho cuộc chiến 25 năm giành lại Đàng Trong.` Date → `calendar: lunar`,
month 2–3 or year-only.
Confidence: high.

## 23. vn-nguyen-anh-xung-vuong-1780 — Nguyễn Ánh xưng vương

Original: title `Nguyễn Ánh xưng vương`; type `dynastic_transition`;
`historical_status: disputed`; date `{year: 1780, month: 1, precision:
month, certainty: disputed, calendar: gregorian, display: tháng 1 năm
1780}`; summary: `Tháng 1 năm 1780, Nguyễn Ánh chính thức xưng vương, tiếp
tục cuộc chiến chống quân Tây Sơn sau nhiều năm lưu vong và được người Pháp
giúp đỡ.`; status_note: `Nguồn niên biểu ghi 1777; các tài liệu khác ghi
tháng 1/1780. Năm 1780 được giữ làm ngày chuẩn với mức chắc chắn tranh cãi.`

Sources consulted:
- https://www.archives.org.vn/hoang-de-gia-long-va-cong-cuoc-khai-lap-trieu-nguyen-200-nam-nhin-lai-ky-iii-chan-dung-va-cuoc-doi.htm (accessed — National Archives of Vietnam: "Năm Canh Tý (1780) mùa xuân, tháng giêng... Nguyễn Ánh lên ngôi vương tại Gia Định")
- https://giaoducthoidai.vn/nghi-le-dang-quang-cua-vua-dau-trieu-nguyen-post512040.html (accessed — "đúng ngày mùng Một tháng Giêng năm Canh Tý âm lịch, tại thành Gia Định", quoting Đại Nam thực lục)
- https://scov.gov.vn/.../hoang-de-gia-long... (accessed — "Trên thực tế mùa xuân tháng Giêng năm Canh Tý (1780) Nguyễn Ánh đã xưng vương tại Gia Định... vẫn dùng niên hiệu Cảnh Hưng nhà Lê")
- https://vi.wikipedia.org/wiki/Gia_Long (accessed — infobox "Đăng quang 1780")

Assessments:
- A. Identity: confirmed — Nguyễn Ánh's formal assumption of the title
  "vương" (king), backed by the Nguyễn lords' seal "Đại Việt quốc Nguyễn
  chúa Vĩnh trấn chi bảo", while still using the Lê era name Cảnh Hưng.
- B. Chronology: the **documented dispute** is between (a) Đại Nam thực lục
  / Đại Nam liệt truyện tradition: lunar 1/1/Canh Tý = **January 1780
  (≈ Feb 1780 Gregorian? — lunar 1/1780 ≈ Feb 1780)**, and (b) the 1777
  claim which appears in some chronologies but likely conflates the 1778
  "Đại nguyên súy Nhiếp quốc chính" acclamation (see §22) or generic "restore
  the lordship" dating. Vietnamese institutional sources (archives.org.vn,
  giaoducthoidai quoting Đại Nam thực lục) support lunar 1/1780. Stored
  month 1 with `calendar: gregorian` should be `calendar: lunar` — lunar
  1/1780 ≈ February 1780 Gregorian. The 1777 variant is probably a
  confusion, not a real alternative date for *xưng vương*.
- C. Summary: accurate.
- D. Context: Nguyễn Ánh still styled documents under Lê Cảnh Hưng; used
  the old Nguyễn lord seal; French involvement (Pigneau de Béhaine)
  ongoing.
- E. Type: `dynastic_transition` acceptable (claimant kingship, not a new
  dynasty).
- F. Status: `disputed` is **conservative but defensible**; evidence
  strongly favours lunar 1/1780 (Đại Nam thực lục). Recommend keeping
  `disputed` only if the coordinator wants to preserve the 1777/1778
  variant explicitly; otherwise `established` with lunar date is justified.
  My recommendation: `established`, because the dispute is between a
  documented primary-tradition date (1780) and a likely erroneous/loose
  1777–78 dating — but flag for coordinator.

Proposed changes: date → `{start: {year: 1780, month: 1}, precision: month,
certainty: established, calendar: lunar, display: mùng 1 tháng giêng năm
Canh Tý (1780) — tức khoảng tháng 2/1780 dương lịch}`; status_note update →
`Đại Nam thực lục ghi mùng 1 tháng giêng Canh Tý (1780); niên biểu khác ghi
1777–1778 (có thể nhầm với lễ tôn làm Đại nguyên súy Nhiếp quốc chính năm
1778).` Summary unchanged or minor: add `dùng niên hiệu Cảnh Hưng nhà Lê và
ấn Đại Việt quốc Nguyễn chúa Vĩnh trấn chi bảo`.
Confidence: high that 1780 is correct; medium on whether to relax `disputed`.

## 24. vn-nguyen-hue-pha-tan-quan-xiem-tai-rach-gam-xoai-mut-1785 — Rạch Gầm–Xoài Mút

Original: title `Nguyễn Huệ phá tan quân Xiêm tại Rạch Gầm – Xoài Mút`;
type `military_campaign`; `established`; date `{year: 1785, precision:
year, certainty: established, calendar: gregorian, display: năm 1785}`;
summary: detailed — `Trận Rạch Gầm – Xoài Mút ... đêm 19 rạng sáng ngày 20
tháng 1 năm 1785 ...` (lunar dating inside summary).

Sources consulted:
- https://scov.gov.vn/dat-nuoc-con-nguoi/tom-tat-bien-nien-su-vn/xxi.-nha-tay-son-24-nam-1778-1802-kinh-do-phu-xuan-hue-.html (accessed — "Năm 1784, Nguyễn Ánh cầu viện vua Xiêm... bị Nguyễn Huệ đánh tan trên đoạn sông Rạch Gầm - Soài Mút (Định Tường)")
- https://vi.wikipedia.org/wiki/Battle_of_R%E1%BA%A1ch_G%E1%BA%A7m-Xo%C3%A0i_M%C3%BAt (citation field; discovered)

Assessments:
- A. Identity: confirmed — night battle on the Tiền river system
  (Rạch Gầm–Xoài Mút, now Đồng Tháp area) destroying the Siamese–Nguyễn
  combined fleet (~20,000 men, 300 ships per scov).
- B. Chronology: lunar 1/1785 (Ất Mùi), night of the 19th–20th lunar day ≈
  Feb 1785 Gregorian. Stored year-only is safe; could add lunar month 1.
- C. Summary: accurate; location note correct (Định Tường/Trấn Định).
- D. Context: response to Siamese intervention for Nguyễn Ánh (1784–85);
  one of the largest riverine battles in Vietnamese history.
- E. Type: `military_campaign` fine (could be `battle`).
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1785, month: 1}, calendar: lunar,
display: tháng giêng năm Ất Mùi (1785) — đêm 19–20 âm lịch}`; summary fine.
Confidence: high.

## 25. vn-nho-viet-nam-vao-cuoi-the-ky-18-1786 — Tây Sơn tiến quân ra Bắc tiêu diệt chúa Trịnh

Original: title `Tây Sơn tiến quân ra Bắc tiêu diệt chúa Trịnh`; type
`military_campaign`; `established`; date `{year: 1786, month: 1, precision:
month, certainty: approximate, calendar: gregorian, display: tháng 1 năm
1786}`; summary: `Đạo quân Tây Sơn dưới sự thống lĩnh của Nguyễn Huệ tiến
quân ra bắc vào năm 1786 để tiêu diệt chúa Trịnh là Trịnh Khải.`

Sources consulted:
- https://scov.gov.vn/.../xxi.-nha-tay-son-24-nam-1778-1802... (accessed —
  "tháng 5/1786 ... vào đánh thành Thuận Hoá của chúa Trịnh ... ngày 25/6
  Nguyễn Huệ tiến quân ra cố đô Thăng Long")
- https://vienktxh.hanoi.gov.vn/nghien-cuu-trao-doi/phu-xuan-thoi-chua-nguyen-va-tay-son-gach-noi-quan-trong-trong-lich-su-78640.html (accessed — "năm 1786, Đô thành Phú Xuân được Nguyễn Huệ giải phóng khỏi ách thống trị của họ Trịnh")

Assessments:
- A. Identity: confirmed — Nguyễn Huệ's northern expedition 1786 ended
  Trịnh rule (Trịnh Khải was actually killed/forced suicide by his own men
  in late 1786; Tây Sơn entered Thăng Long lunar ~5–6/1786 = mid-1786
  Gregorian, brought Lê Hiển Tông back as figurehead "phù Lê").
- B. Chronology: main advance was **mid-1786** (lunar 5–6/1786 ≈ June–July
  1786), not January. Stored month 1 is wrong; year correct. Note the
  "phù Lê diệt Trịnh" framing — Tây Sơn restored the Lê emperor nominally.
- C. Summary: direction right; "tiêu diệt chúa Trịnh" overstated — Trịnh
  Khải was killed in mutiny; Tây Sơn took control of the North and kept
  the Lê court as puppet initially.
- D. Context: one of three Tây Sơn siblings' division of labour; Phú Xuân
  (Thuận Hóa) became Tây Sơn base.
- E. Type: `military_campaign` fine.
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1786, month: 5}, calendar: lunar,
precision: month, certainty: approximate, display: tháng 5–6 năm Bính Ngọ
(1786) — âm lịch}`; summary → `Giữa năm Bính Ngọ (1786), đạo quân Tây Sơn
của Nguyễn Huệ đánh hạ Thuận Hóa/Phú Xuân của chúa Trịnh rồi tiến ra Bắc,
vào Thăng Long với danh nghĩa "phù Lê diệt Trịnh" — chúa Trịnh Khải bị thuộc
hạ giết, chấm dứt ~200 năm thế lực họ Trịnh ở Đàng Ngoài.`
Confidence: high.

## 26. vn-tay-son-phu-xuan-1776 — Tây Sơn chiếm Phú Xuân

Original: title `Tây Sơn chiếm Phú Xuân`; type `military_campaign`;
`established`; date `{year: 1776, precision: year, certainty: established,
calendar: gregorian, display: năm 1776}`; summary: `Lực lượng Tây Sơn chiếm
được kinh thành Phú Xuân của chúa Nguyễn.`

Sources consulted:
- https://www.archives.org.vn/gioi-thieu-tai-lieu-nghiep-vu/lich-su-bien-dong-dia-gioi-hanh-chinh-thua-thien-hue-tu-do-thi-co-den-thanh-pho-truc-thuoc-trung-uong-ky-i-tu-thuan-hoa-phu-xuan-den-kinh-thanh-hue.htm (accessed — National Archives: "Từ năm 1775 Phú Xuân mất vào tay quân Trịnh, sau đó từ năm 1788 đến năm 1801 là kinh đô của triều đại Tây Sơn")
- https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Nh%E1%BA%A1c (accessed — Trịnh
  took Phú Xuân early 1775; Trịnh withdrew late 1775)
- https://vi.wikipedia.org/wiki/Nh%C3%A0_T%C3%A2y_S%C6%A1n (accessed)
- https://vienktxh.hanoi.gov.vn/.../phu-xuan-thoi-chua-nguyen-va-tay-son... (accessed — "năm 1786, Đô thành Phú Xuân được Nguyễn Huệ giải phóng khỏi ách thống trị của họ Trịnh")

Assessments:
- A. Identity: **the claim as stated is likely erroneous.** Phú Xuân (the
  Nguyễn lords' capital since 1738) was captured by **Trịnh** forces in
  lunar 12/1774–1/1775 (≈ Jan–Feb 1775), not by Tây Sơn in 1776. After the
  Trịnh withdrawal (late lunar 10/1775), control of Thuận Hóa was contested;
  Tây Sơn is documented in control of the Phú Xuân area only from the 1786
  northern campaign (Nguyễn Huệ took Thuận Hóa/Phú Xuân from Trịnh), and
  made it their capital/đô thành in 1788. A claim that Tây Sơn seized Phú
  Xuân "of the chúa Nguyễn" in 1776 conflates (a) Trịnh conquest of the
  Nguyễn capital, (b) Tây Sơn conquest of Thuận Hóa from Trịnh in 1786, and
  (c) Tây Sơn making Phú Xuân capital in 1788.
- B. Chronology: unsupported as stored.
- C. Summary: inaccurate — the city was Trịnh-held in 1776.
- D. Context: see above; possible intended event is either "Tây Sơn vào
  Thuận Hóa" (ambiguous 1775–78) or "Tây Sơn lấy Phú Xuân làm kinh đô"
  (1788).
- E. Type: `military_campaign` moot if identity wrong.
- F. Status: recommend **`uncertain`** pending primary-source check, or
  coordinator decision to re-date to 1786 with corrected framing
  (`Tây Sơn chiếm Phú Xuân từ tay quân Trịnh`). Do NOT silently keep
  `established`.

Proposed changes: title → `Tây Sơn chiếm Phú Xuân (Thuận Hóa)`; date →
`{start: {year: 1786, month: 5}, calendar: lunar, display: tháng 5 năm Bính
Ngọ (1786)`} (matching the documented 1786 campaign); summary → `Trong chiến
dịch ra Bắc năm 1786, Nguyễn Huệ dẫn quân Tây Sơn đánh hạ Thuận Hóa, chiếm
Phú Xuân — kinh đô cũ của chúa Nguyễn nay do quân Trịnh đóng giữ — và biến
nơi đây thành căn cứ; đến 1788 Phú Xuân trở thành kinh đô của triều Tây
Sơn. Lưu ý: Phú Xuân thất thủ vào tay quân Trịnh từ đầu 1775, không phải
tay Tây Sơn năm 1776.` If coordinator prefers minimal change: set
`historical_status: uncertain` + status_note explaining the 1775 Trịnh
capture.
Confidence: medium-high that 1776 is wrong; medium on the correct
replacement date (1786 vs ambiguous 1776–78 Trịnh withdrawal).

## 27. vn-quang-trung-1788 — Quang Trung lên ngôi hoàng đế

Original: title `Quang Trung lên ngôi hoàng đế`; type `dynastic_transition`;
`established`; date `{year: 1788, month: 12, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 12 năm 1788}`; summary:
`Năm 1788, Nguyễn Huệ (Quang Trung) lên ngôi hoàng đế, lấy niên hiệu Quang
Trung, sau khi đánh bại quân Thanh và đuổi vua Lê Chiêu Thống ra Bắc.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Quang_Trung (accessed — reign 22/12/1788–
  16/9/1792; enthronement at núi Bân, Phú Xuân, lunar 25/11/Mậu Thân)
- https://baochinhphu.vn/dai-pha-quan-thanh-giai-phong-thang-long-10230972.htm (accessed — Government newspaper: lên ngôi 22/12/1788, xuất quân ngay sau đó; Qing entered Thăng Long 26/12/1788)
- https://vienktxh.hanoi.gov.vn/.../ky-niem-234-nam... (accessed)
- https://nghean.dcs.vn/.../ky-niem-236-nam-chien-thang-ngoc-hoi---dong-da... (accessed)

Assessments:
- A. Identity: confirmed — Nguyễn Huệ took the imperial title and era name
  Quang Trung at Phú Xuân.
- B. Chronology: lunar 25/11/Mậu Thân = **22 December 1788** — stored month
  12 Gregorian is exactly right; could be `certainty: established`,
  `calendar: lunar` with day 25/11.
- C. Summary: **order of events wrong** — he ascended *before* defeating
  the Qing (which happened lunar 5/1/1789 = Jan 1789). The summary's "sau
  khi đánh bại quân Thanh" inverts causality; the actual sequence: Qing
  invaded Dec 1788 → Nguyễn Huệ enthroned 22/12/1788 → departed for the
  north the next day → destroyed the Qing army at Ngọc Hồi–Đống Đa on
  lunar 5/1/1789. Also Lê Chiêu Thống had already fled (early 1788).
- D. Context: unification of Tây Sơn under Nguyễn Huệ after Nguyễn Nhạc
  yielded; Qing expedition requested by Lê Chiêu Thống.
- E. Type: `dynastic_transition` fine.
- F. Status: `established`.

Proposed changes: summary → `Ngày 22/12/1788 (âm lịch 25/11 Mậu Thân), tại
Phú Xuân, Nguyễn Huệ lên ngôi hoàng đế, niên hiệu Quang Trung, sau khi anh
trai Nguyễn Nhạc thoái vị nhường binh quyền — ngay hôm sau ông xuất quân ra
Bắc đánh đạo quân Thanh xâm lược.` Date → optionally `{start: {year: 1788,
month: 11, day: 25}, calendar: lunar, certainty: established}`.
Confidence: high.

## 28. vn-dong-da-1789 — Trận Đống Đa

Original: title `Trận Đống Đa`; type `battle`; `established`; date
`{year: 1789, month: 1, precision: month, certainty: approximate,
calendar: gregorian, display: tháng 1 năm 1789}`; summary: long wiki-style
text naming the battle Ngọc Hồi–Đống Đa (Kỷ Dậu victory), Tôn Sĩ Nghị's
army, Nguyễn Ánh's supply role.

Sources consulted:
- https://vi.wikipedia.org/wiki/Tr%E1%BA%ADn_Ng%E1%BB%8Dc_H%E1%BB%93i_%E2%80%93_%C4%90%E1%BB%91ng_%C4%90a (accessed)
- https://baotanglichsu.vn/vi/Articles/3096/6442/thang-long-ha-noi-thoi-tay-son.html (accessed — "Sáng ngày mồng 5 Tết (30.1.1789)... Trưa ngày mồng 5 Tết Kỷ Dậu, vua Quang Trung cùng đại quân vào thành Thăng Long")
- https://godongda.vn/ (accessed — lunar 3–5/1/1789 sequence)
- https://www.baotanglichsutphcm.com.vn/chien-thang-ngoc-hoi--dong-da-mong-5-tet-ky-dau-1789 (accessed)

Assessments:
- A. Identity: confirmed — the Ngọc Hồi–Khương Thượng(Đống Đa)–Hà Hồi
  engagements of lunar 3–5/1/1789 destroying the Qing expeditionary army.
- B. Chronology: decisive actions on lunar 5/1/1789 = **30 January 1789**;
  stored month 1 Gregorian correct. "Đống Đa" specifically = đồn Khương
  Thượng action under Đô đốc Long (Đặng Tiến Đông); the broader victory is
  Ngọc Hồi–Đống Đa.
- C. Summary: encyclopaedic dump; contains a questionable claim that
  Nguyễn Ánh "hỗ trợ quân Thanh bằng thuyền chở lương thực" — this follows
  the Nguyễn-dynastic framing (Nguyễn Ánh did send supplies to the Qing
  per some accounts; it is attested in Đại Nam records but framed
  differently). Recommend tightening.
- D. Context: ~29 vạn Qing troops per Vietnamese sources (figures vary);
  Quang Trung's forced-march from Phú Xuân (~6 days); Tôn Sĩ Nghị fled.
- E. Type: `battle` fine (campaign-level).
- F. Status: `established`.

Proposed changes: title → `Trận Ngọc Hồi – Đống Đa`; summary → `Mồng 3–5
tháng Giêng năm Kỷ Dậu (âm lịch; 28–30/1/1789), quân Tây Sơn do Quang Trung
đích huy sau hành quân thần tốc từ Phú Xuân đánh tan đạo viện binh Thanh
của Tôn Sĩ Nghị: hạ đồn Hà Hồi, phá đồn Ngọc Hồi và đồn Khương Thượng
(Đống Đa) — chiến thắng giải phóng Thăng Long.` Keep `battle`.
Confidence: high.

## 29. vn-tay-son-uprising-1771 — Khởi nghĩa Tây Sơn bắt đầu

Original: title `Khởi nghĩa Tây Sơn bắt đầu`; type `revolt`; `established`;
date `{year: 1771, month: 1, precision: month, certainty: approximate,
calendar: gregorian, display: tháng 1 năm 1771}`; summary: `Ba anh em Tây
Sơn nổi dậy chống lại quyền lực của các chúa Nguyễn.`

Sources consulted:
- https://gialai.nssc.gov.vn/vua-thai-duc-nguyen-nhac/ (accessed — NSSC Gia
  Lai: "Mùa xuân năm Tân Mão (1771)... phất cờ khởi nghĩa")
- https://gialai.nssc.gov.vn/phong-trao-khoi-nghia-tay-son/ (accessed — table:
  "Khởi phát mùa xuân năm Tân Mão (1771)")
- https://vietnamtourism.vn/index.php/tourism/items/1487 (accessed — Cục
  Du lịch Quốc gia: "bùng nổ năm 1771", Tây Sơn Thượng đạo An Khê)
- https://vi.wikipedia.org/wiki/Nh%C3%A0_T%C3%A2y_S%C6%A1n (accessed)

Assessments:
- A. Identity: confirmed — Nguyễn Nhạc, Nguyễn Huệ, Nguyễn Lữ raised the
  Tây Sơn banner at Tây Sơn Thượng đạo, An Khê (now Gia Lai), nominally for
  Trịnh intervention against Trương Phúc Loan and pro-Nguyễn-phục-tông
  slogans.
- B. Chronology: **lunar 2/1771 (Tân Mão), spring ≈ March 1771**; stored
  month 1 Gregorian is likely one month early. Year correct.
- C. Summary: accurate but should mention the anti-Trương-Phúc-Loan /
  pro-Nguyễn framing and the An Khê location.
- D. Context: famine 1769–70, corrupt Nguyễn lordship; Tây Sơn began as
  tax-relief populism.
- E. Type: `revolt` fine.
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1771, month: 2}, calendar: lunar,
precision: month, certainty: established, display: tháng 2 năm Tân Mão
(1771) — mùa xuân`}; summary → `Mùa xuân năm Tân Mão (1771), ba anh em Nguyễn
Nhạc, Nguyễn Huệ, Nguyễn Lữ phất cờ khởi nghĩa tại Tây Sơn Thượng đạo (An
Khê, Gia Lai), với danh nghĩa chống quyền thần Trương Phúc Loan và phò
Nguyễn Phúc Dương — mở đầu phong trào Tây Sơn.`
Confidence: high.

## 30. vn-nguyen-hue-pha-tan-quan-xiem-tai-rach-gam-xoai-mut-1785 — (same as §24)

## 31. vn-nho-viet-nam-vao-cuoi-the-ky-18-1786 — (same as §25)

## 32. vn-trua-mong-5-tet-ky-dau-1789-quan-tay-son-tien-vao-thang-1789 — Quân Tây Sơn tiến vào Thăng Long

Original: title `Quân Tây Sơn tiến vào Thăng Long`; type `military_campaign`;
`established`; date `{year: 1789, month: 2, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 2 năm 1789}`; summary:
`Trưa mồng 5 Tết Kỷ Dậu (1789), quân Tây Sơn tiến vào Thăng Long sau chiến
thắng Ngọc Hồi – Đống Đa.`

Sources consulted: same as §28 (baotanglichsu.vn explicitly: "Trưa ngày
mồng 5 Tết Kỷ Dậu, vua Quang Trung cùng đại quân vào thành Thăng Long";
mồng 5 Tết = 30/1/1789).

Assessments:
- A. Identity: confirmed — entry into Thăng Long at noon on lunar 5/1/1789.
- B. Chronology: lunar 5/1/1789 = **30 January 1789**; stored Gregorian
  month 2 is **wrong** (it's late January). Title mentions "mồng 5 Tết" —
  Tết Kỷ Dậu lunar new year was 1/1/1789; mồng 5 of lunar month 1 (tháng
  Giêng), so "mồng 5 Tết" is loose phrasing for "mồng 5 tháng Giêng" —
  acceptable colloquially but imprecise; keep title or refine.
- C. Summary: accurate per baotanglichsu.vn.
- D. Context: follows Đống Đa victory same day; Quang Trung's promised
  Tet-in-Thăng-Long fulfilled 2 days early.
- E. Type: `military_campaign` fine.
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1789, month: 1, day: 30},
precision: day, certainty: established, calendar: gregorian, display: trưa
ngày 30/1/1789 (mồng 5 tháng Giêng Kỷ Dậu)`} or lunar `{month: 1, day: 5,
calendar: lunar}`; title optionally `Quân Tây Sơn vào Thăng Long mồng 5 Tết
Kỷ Dậu`. Summary fine.
Confidence: high.

## 33. vn-nguyen-hue-qua-doi-con-trai-nguyen-quang-toan-len-ngoi-1792 — Nguyễn Huệ qua đời, Quang Toản lên ngôi

Original: title `Nguyễn Huệ qua đời, con trai Nguyễn Quang Toản lên ngôi`;
type `dynastic_transition`; `established`; date `{year: 1792, month: 1,
precision: month, certainty: approximate, calendar: gregorian, display:
tháng 1 năm 1792}`; summary: biography text on Quang Trung (1753–16/9/1792),
Hồ Thơm→Nguyễn Huệ, second Tây Sơn emperor.

Sources consulted:
- https://vi.wikipedia.org/wiki/Nguy%E1%BB%85n_Quang_To%E1%BA%A3n (accessed —
  Cảnh Thịnh Đế, reign 16/9/1792–23/6/1802)
- https://vi.wikipedia.org/wiki/Quang_Trung (accessed — died 16/9/1792)
- https://scov.gov.vn/dat-nuoc-con-nguoi/tom-tat-bien-nien-su-vn/xxi.-nha-tay-son-24-nam-1778-1802-kinh-do-phu-xuan-hue-.html (accessed — "Ngày 29 tháng 7 năm Nhâm Tý - 1792 vào khoảng 11 giờ đêm, Quang Trung Nguyễn Huệ từ trần")
- https://vi.wikipedia.org/wiki/Nh%C3%A0_T%C3%A2y_S%C6%A1n (accessed)

Assessments:
- A. Identity: confirmed — Quang Trung died suddenly (stroke/"huyễn vận")
  in autumn 1792; minor son Nguyễn Quang Toản (Cảnh Thịnh đế) succeeded
  under regency of Bùi Đắc Tuyên.
- B. Chronology: death **16 September 1792 Gregorian = lunar 29/7/1792**.
  Stored `month: 1` is **wrong** — likely confusion (1792 vs Cảnh Thịnh era
  1793). Fix to month 9 Gregorian or lunar month 7.
- C. Summary: biographical filler, not event description — needs rewrite.
- D. Context: sudden death triggered Tây Sơn decline; regency struggle;
  Nguyễn Ánh's resurgence followed.
- E. Type: `dynastic_transition` fine.
- F. Status: `established`.

Proposed changes: date → `{start: {year: 1792, month: 9, day: 16},
precision: day, certainty: established, calendar: gregorian, display: ngày
16/9/1792 (âm lịch 29/7 Nhâm Tý)`}; summary → `Ngày 16/9/1792 (âm lịch 29/7
Nhâm Tý), hoàng đế Quang Trung băng hà đột ngột vì bệnh; con trai Nguyễn
Quang Toản (vua Cảnh Thịnh) lên ngôi lúc còn nhỏ, quyền hành rơi vào tay
ngoại thích Bùi Đắc Tuyên — khởi đầu suy yếu của nhà Tây Sơn.`
Confidence: high.

## 34. vn-nguyen-anh-xung-vuong-1780 — see §23 (done)

## 35. vn-gia-long-unify-1802 — Gia Long thống nhất đất nước

Original: title `Gia Long thống nhất đất nước`; type `political_change`;
`established`; date `{year: 1802, month: 5, precision: month, certainty:
approximate, calendar: gregorian, display: tháng 5 năm 1802}`; summary:
`Năm 1802, Nguyễn Ánh đánh bại quân Tây Sơn ở trận Rạch Gầm–Xoài Mút,
thống nhất đất nước, lên ngôi lấy hiệu Gia Long, lập triều Nguyễn.`

Sources consulted:
- https://vi.wikipedia.org/wiki/Gia_Long (accessed — accession 1/6/1802;
  emperor title 1806)
- https://www.archives.org.vn/gioi-thieu-tai-lieu-nghiep-vu/hoang-de-gia-long-va-cong-cuoc-khai-lap-trieu-nguyen-200-nam-nhin-lai.htm (accessed — "Ngày mồng 1 tháng 5 năm Nhâm Tuất (1802) ... đặt niên hiệu Gia Long")
- https://giaoducthoidai.vn/nghi-le-dang-quang-cua-vua-dau-trieu-nguyen-post512040.html (accessed — "ngày 2 tháng 5 âm lịch ... đặt niên hiệu là Gia Long")
- https://www.edgepedia.org/coronation-of-gia-long (accessed — era name
  proclaimed May–June 1802; Thăng Long entered 20/7/1802; Tây Sơn king
  captured)
- https://kienthuc.net.vn/sach-vang-nhan-dip-le-len-ngoi-cua-hoang-de-gia-long-ghi-lai-gi-post703747.html (accessed)

Assessments:
- A. Identity: confirmed — Nguyễn Ánh founded the Nguyễn dynasty.
- B. Chronology: era name Gia Long proclaimed lunar 5/1802 (2/5 lunar ≈
  1/6/1802 Gregorian); Tây Sơn remnants still being eliminated through
  mid-1802 (Huế fell lunar 1/1802; Quang Toản captured; Thăng Long entered
  20/7/1802); emperor title only 1806. "Thống nhất" is effectively complete
  by mid-1802; stored month 5 (lunar reading) ≈ correct. Recommend
  `calendar: lunar`.
- C. Summary: **contains a major factual error** — "đánh bại quân Tây Sơn ở
  trận Rạch Gầm–Xoài Mút" is wrong: Rạch Gầm–Xoài Mút (1785) was a **Tây
  Sơn victory over Siam**, unrelated to 1802. The actual final campaigns
  were the 1801–02 offensives (Quy Nhơn, Phú Xuân, Thăng Long).
- D. Context: end of ~30 years of civil war; national name "Việt Nam"
  proclaimed; Nguyễn Ánh had been acclaimed vương since 1780.
- E. Type: `political_change` fine (dynastic founding; could be
  `dynastic_transition`).
- F. Status: `established`.

Proposed changes: summary → `Năm Nhâm Tuất (1802), sau chiến dịch 1801–1802
đánh tan tàn dư Tây Sơn (Phú Xuân thất thủ, Quang Toản bị bắt, Thăng Long
được tiếp quản 20/7/1802), Nguyễn Ánh đặt niên hiệu Gia Long ngày 2/5 âm
lịch (≈1/6/1802), tuyên bố quốc hiệu Đại Việt/Nam Việt→Việt Nam và mở đầu
triều Nguyễn; đến 1806 ông mới chính thức xưng hoàng đế.` Date → `calendar:
lunar`, `{start: {year: 1802, month: 5}, display: tháng 5 năm Nhâm Tuất
(1802)}`.
Confidence: high.

## 36. (list cross-check) — remaining slugs verified: all 36 covered above
(§1–§35 map to all assigned slugs; #19/#30/#31/#34 are duplicates noted).

---

## Summary table

| slug | A identity | B chronology | C summary | D context | E type | F status rec. | Key issue |
|---|---|---|---|---|---|---|---|
| vn-tran-thai-tong-1225 | ok | lunar 12/1225 = Jan 1226 | ok | ok | ok | established | Gregorian year misleading; overlap vn-tran-dynasty-1226 |
| vn-bach-dang-1288 | ok | lunar 8/3=9/4/1288 ok | ok | ok | ok | established | none |
| vn-ho-quy-ly-1400 | ok | **lunar 2/1400 ≈ Mar–Apr 1400; stored "tháng 9" wrong** | ok | ok | ok | established | month wrong |
| vn-ming-occupation-1407 | ok | lunar 6–7/1407 ≈ Jul 1407 | ok | ok | ok | established | mark lunar |
| vn-lam-son-1418 | ok | lunar 1–2/1418 | ok | ok | ok | established | minor month refinement |
| vn-nguyen-trai-1427 | ok | **"tháng 6/1427" unsupported; proclamation is 1428** | wrong | conflates w/ §8 | political_change ok | established | re-date or re-purpose to 1426 Lỗi Giang |
| vn-chi-lang-1427 | ok | lunar 9–10/1427 ok | ok (15 vạn = ĐVSKTT figure) | ok | military_campaign better | established | title → Chi Lăng–Xương Giang |
| vn-binh-ngo-dai-cao-1428 | ok | lunar ~3–4/1428; stored Feb Gregorian likely off | ok | ok | ok | established | lunar month |
| vn-le-thanh-tong-1460 | ok | lunar 6/1460 ok | ok | ok | ok | established | none |
| vn-hong-duc-code-1483 | ok | 1483 mainstream; minority views 1477/1428 | ok | ok | law ok | established (note debate) | dating debate documented |
| vn-mac-dynasty-1527 | ok | lunar 6/1527 ok | ok | "ngụy Mạc" framing | administrative_change → dynastic_transition | established | overlap vn-dai-viet-bi-phan-liet-1527 (month mismatch) |
| vn-chien-tranh-le-mac-1533 | ok | 1533 ok; end 1592 vs 1677 disputed | ok | ok | ok | established | drop month 1; note end-date variance |
| vn-trinh-nguyen-war-1627 | ok | lunar 3/1627 first clash | **Nguyễn-side account only; modern scholarship disputes who provoked** | ok | ok | established | summary needs both accounts |
| vn-tay-son-uprising-1771 | ok | **lunar 2/1771 spring; stored month 1 off** | ok | ok | ok | established | lunar month |
| vn-tay-son-phu-xuan-1776 | **likely wrong** — Phú Xuân was Trịnh-held 1775; Tây Sơn took it 1786 | unsupported | wrong | conflation of three events | moot | **uncertain / re-date 1786** | major correction |
| vn-quang-trung-1788 | ok | lunar 25/11 Mậu Thân = 22/12/1788 ok | **sequence inverted (ascended BEFORE Đống Đa)** | ok | ok | established | rewrite summary |
| vn-dong-da-1789 | ok | lunar 5/1 = 30/1/1789 ok | verbose wiki dump | ok | ok | established | tighten summary; Nguyễn Ánh supply claim is Nguyễn-source framing |
| vn-gia-long-unify-1802 | ok | lunar 5/1802 ≈ Jun 1802 ok | **Rạch Gầm–Xoài Mút error (that was 1785 Tây Sơn win)** | emperor title only 1806 | ok | established | rewrite summary |
| vn-chien-tranh-dai-ngu-dai-minh-1406 | ok | lunar 4/1406 incursion, lunar 6/1407 end | ok | ok | ok | established | mark lunar |
| vn-tran-ngoi-xung-gian-dinh-...-1407 | ok | **stored month 1 unsupported; lunar 10/1407 per secondary** | biography filler | "Hậu Trần" label disputed in historiography | ok | established | fix date + rewrite |
| vn-nha-hau-tran-bi-nha-minh-danh-bai-1413 | ok | effective defeat lunar 9–11/1413; last emperor captured lunar 4/1414 | definitional filler | naming dispute belongs in context | ok | established | rewrite summary |
| vn-vu-an-le-chi-vien-1442 | ok | lunar 8/1442 ok | ok | cause of death uncertain | ok | established | note death-cause uncertainty |
| vn-chinh-bien-thien-hung-...-1459 | ok | coup lunar 10/1459; outcome lunar 6/1460 | **generic filler — wrong** | ok | ok | established | rewrite; overlaps vn-le-thanh-tong-1460 |
| vn-chien-tranh-viet-chiem-...-1471 | ok | lunar 1471 ok | ok | ok | ok | established | could add Vijaya/Bàn La Trà Toán |
| vn-chien-tranh-dai-viet-lan-xang-1478 | ok | **start should be 1479 (Kỷ Hợi); end 1480 vs 1484 disputed** | ok | ok | ok | established | fix year to 1479 |
| vn-chien-tranh-le-mac-1533 | ok | 1533 ok | ok | ok | ok | established | see row above |
| vn-nguyen-anh-duoc-tuong-...-1778 | ok | lunar early 1778; month 3 unverified | ok | ok | ok | established | record is `established`, not `disputed` (prompt claim incorrect) |
| vn-nguyen-anh-xung-vuong-1780 | ok | **lunar 1/1/Canh Tý 1780 per Đại Nam thực lục; stored Gregorian month wrong** | ok | 1777/1778 variants are conflations | ok | disputed→recommend established | date calendar fix |
| vn-nguyen-hue-...-rach-gam-xoai-mut-1785 | ok | lunar 1/1785 ok | ok | ok | ok | established | add lunar month |
| vn-nho-viet-nam-vao-cuoi-the-ky-18-1786 | ok | **main advance mid-1786 lunar 5–6; stored month 1 wrong** | overstated "tiêu diệt" | ok | ok | established | fix month |
| vn-trua-mong-5-tet-ky-dau-1789-... | ok | **lunar 5/1/1789 = 30/1/1789; stored month 2 wrong** | ok | ok | ok | established | fix date |
| vn-nguyen-hue-qua-doi-...-1792 | ok | **death 16/9/1792 (lunar 29/7); stored month 1 wrong** | biography filler | ok | ok | established | fix date + rewrite |
| vn-gia-long-unify-1802 | ok | lunar 5/1802 ok | **Rạch Gầm error** | ok | ok | established | rewrite summary |

## Unresearched / low-confidence items

None — all 36 assigned slugs were assessed at identity/chronology level.
Lower-confidence areas (flagged in-line):
- vn-tay-son-phu-xuan-1776 — needs primary-source check before re-dating
  (ĐVSKTT/Nhãn/Lam Sơn-type chronicles for Tây Sơn; Đại Nam thực lục is
  Nguyễn-dynastic and biased here).
- vn-nguyen-trai-1427 — the 1426 Lỗi Giang episode rests on later
  biographical compilations (Sơn Nam lịch triều đăng khoa khảo) quoted via
  secondary sources; ĐVSKTT and Lam Sơn thực lục do not record the first
  meeting.
- vn-tran-ngoi-xung-gian-dinh-1407 — lunar month 10/1407 rests on one
  secondary source (vi.wiki Hậu Trần citing ĐVSKTT tradition); verify
  against ĐVSKTT bản kỷ.
- vn-hong-duc-code-1483 — promulgation year has a documented minority
  dispute (1477 / 1428-drafting views); mainstream 1483 retained.
- Era names not fully verified: Mạc Đăng Dung's own era name (Đại Nguyên vs
  Đại Chính — sources conflict in my search results; Đăng Doanh used Đại
  Chính from 1530).

## Cross-cutting observations for the coordinator

1. **Lunar/Gregorian systematic issue**: many medieval/Tây Sơn records store
   lunar dates as `calendar: gregorian`. Where a lunar date is attested,
   propose `calendar: lunar` (schema supports it) rather than silent
   conversion.
2. **Summary-quality debt**: vn-chinh-bien-thien-hung, vn-tran-ngoi-xung,
   vn-nha-hau-tran-bi-nha-minh, vn-nguyen-hue-qua-doi, vn-dong-da,
   vn-su-chiem-thanh (not mine) carry biography/wiki-filler summaries —
   several already flagged `needs_source` in reviews.
3. **Overlaps noted (no deletions proposed)**: vn-tran-thai-tong-1225 ↔
   vn-tran-dynasty-1226; vn-mac-dynasty-1527 ↔ vn-dai-viet-bi-phan-liet-1527
   (inconsistent months 6 vs 1 — reconcile); vn-bach-dang-1288 ↔
   vn-chien-tranh-nguyen-mong-dai-viet-lan-3-1287; vn-dong-da-1789 ↔
   vn-trua-mong-5-tet-ky-dau-1789; vn-nguyen-trai-1427 ↔
   vn-binh-ngo-dai-cao-1428; vn-quang-trung-1788 ↔ vn-dong-da-1789;
   vn-chinh-bien-thien-hung ↔ vn-le-thanh-tong-1460.
4. **Prompt-vs-file discrepancy**: vn-nguyen-anh-duoc-tuong-...-1778 was
   described as "already marked disputed" but the canonical file has
   `historical_status: established` (review status `needs_source` for
   summary only). Only vn-nguyen-anh-xung-vuong-1780 carries `disputed`.
5. **Factual errors found**: vn-gia-long-unify-1802 (Rạch Gầm–Xoài Mút),
   vn-tay-son-phu-xuan-1776 (Trịnh vs Tây Sơn), vn-nguyen-trai-1427
   (1427 vs 1428), vn-nguyen-hue-qua-doi-1792 (month), vn-ho-quy-ly-1400
   (month 9 → lunar 2), vn-quang-trung-1788 (sequence), vn-nho-viet-nam
   (month 1 → mid-1786), vn-trua-mong-5-tet (month 2 → late Jan),
   vn-chien-tranh-dai-viet-lan-xang-1478 (→1479), vn-tay-son-uprising-1771
   (month 1 → lunar 2).
