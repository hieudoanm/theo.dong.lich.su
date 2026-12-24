# Phase 7 — Agent B report: Chinese domination of Jiaozhi / An Nam (111 BC–967 AD)

Scope: 34 allocated slugs covering the Bắc thuộc periods, Trưng Sisters,
Bà Triệu, Lý Bí / Vạn Xuân, Triệu Việt Vương, Tùy/Đường domination,
Phùng Hưng, Khúc clan, and the Ngô Quyền → Đinh transition.

Method notes for the coordinator:

- Several records are visibly machine-generated: five summaries are the
  identical generic "History of Vietnam" boilerplate paragraph, and several
  dates are internally inconsistent with their own summaries (e.g. slug/year
  776 vs summary "năm 791"). These are flagged per-event below.
- Three records (`vn-to-ruong-...`, `vn-ky-binh-...`,
  `vn-tuong-nha-tong-...`) are dated "year 100" in era `bac-thuoc`, but their
  content concerns Đại Cồ Việt / nhà Đinh / nhà Tống — i.e. they almost
  certainly belong to the early-independent era (~967–968) and are
  mis-dated/mis-era'd, not Bắc thuộc. They may need reallocation.
- `vn-han-conquest-111` and `vn-chien-tranh-han-nam-viet-111` describe the
  same underlying 111 BC campaign; the coordinator may merge or
  differentiate (see below).
- Sources actually opened are listed per event. Chinese dynastic histories
  were consulted via secondary apparatus (Kongming's Archives encyclopedia,
  nahf.or.kr quotes of HHS, suviet.online which cites OJT/XTS juan numbers,
  vi/en Wikipedia which cite the same). No Chinese text was independently
  collated from a critical edition in this pass; juan citations below are
  those reported by the opened sources, not freshly verified against the
  texts.

---

## vn-han-conquest-111 — Bắc thuộc lần thứ nhất

**Original claims (verbatim):**
- title: `Bắc thuộc lần thứ nhất`
- type: `military_campaign`; historical_status: `established`
- date: start year -111, month 1; precision `month`; certainty `approximate`; display `tháng 1 năm 111 TCN`
- summary: `Nhà Hán sáp nhập khu vực, mở đầu gần một thiên niên kỷ Bắc thuộc.`
- tags: `war`; citation src-britannica-com-001; wiki: Vietnam_under_Chinese_rule

**Sources consulted:**
- https://en.wikipedia.org/wiki/Vietnam_under_Chinese_rule (opened via search result text; standard reference, secondary)
- https://vi.wikipedia.org/wiki/Th%E1%BB%9Di_k%E1%BB%B3_B%E1%BA%AFc_thu%E1%BB%99c_l%E1%BA%A7n_th%E1%BB%A9_hai (search result)
- HHS/Hanshu references via kongming.net/nahf.or.kr for adjacent events (see below).

**Assessment:**
- A. Identity: weak as an "event". `Bắc thuộc lần thứ nhất` is a *period
  label* (111 BC–40 AD conventionally), not a discrete event. The discrete
  event of 111 BC is the Han conquest of Nanyue and the seizure of Jiaozhi —
  which is exactly what `vn-chien-tranh-han-nam-viet-111` describes. These
  two slugs are near-duplicates.
- B. Chronology: 111 BC is established (Hanshu 卷95 南越列傳, 武帝元鼎六年;
  the conquest armies of 楊僕/路博德 are recorded). But "month 1" is
  unsupported — Han annals give the year, not a January month; reduce
  precision to `year`.
- C. Summary: vague ("khu vực") but not wrong; should name Nanyue/Jiaozhi.
- D. Context: none present.
- E. Type: military_campaign acceptable.
- F. Status: `established` is right for the conquest itself.

**Proposed changes:**
- title → `Nhà Hán chinh phục Nanyue, lập Giao Chỉ — mở đầu Bắc thuộc lần thứ nhất` (or coordinator may instead merge with vn-chien-tranh-han-nam-viet-111).
- date: drop month → precision `year`, display `năm 111 TCN`.
- summary → `Năm 111 TCN, nhà Hán diệt Nam Việt, chia đất thành các quận gồm Giao Chỉ; nhân dân Âu Lạc bị đặt dưới ách đô hộ, mở đầu thời Bắc thuộc lần thứ nhất (111 TCN–40).`
- status: keep `established`. Confidence: high on chronology; medium on merge decision.

---

## vn-hai-ba-trung-40 — Khởi nghĩa Hai Bà Trưng

**Original claims (verbatim):**
- title: `Khởi nghĩa Hai Bà Trưng`; type: `revolt`; status: `established`
- date: year 40, precision `year`, certainty `established`, display `năm 40`
- summary: `Hai Bà Trưng lãnh đạo cuộc khởi nghĩa chống lại ách thống trị của nhà Hán.`
- tags: `war`; wiki: Trưng_sisters

**Sources consulted:**
- https://contents.nahf.or.kr/item/level.do?levelId=hw.k_0002_0110_0130 (opened: quotes HHS 卷86 南蠻西南夷列傳 for adjacent rebellions; confirms HHS is the primary record for this section)
- HHS 卷86 is the standard primary source for the Trưng rebellion (建武十六年 = 40 AD, recorded as 交阯女子徵側、徵貳起兵); the Lê Lâm stele (166 AD) is the earliest epigraphic mention. (Cited via secondary apparatus; not independently collated.)

**Assessment:**
- A. Identity: distinct, correct event. Note this records the *uprising start*; the Trưng regime (40–43) is a separate stage covered by vn-ma-vien-43's suppression.
- B. Chronology: 40 AD is established by HHS 卷86 (建武十六年). Lunar→Gregorian conversion is standard here; fine.
- C. Summary: accurate but thin.
- D/E/F: type `revolt` fine; `established` correct — near-contemporary Chinese record plus 166 AD stele.

**Proposed changes:**
- Optional summary enrichment: `Mậu Tuất 40, Trưng Trắc – Trưng Nhị (con gái Lạc tướng Định) nổi dậy ở Mê Linh, đánh đuổi quan lại nhà Đông Hán, lập chính quyền tự chủ ở Long Biên cho đến khi bị Mã Viện dập tắt năm 43.`
- No date/status change. Confidence: high.

---

## vn-ma-vien-43 — Nhà Hán tái lập quyền kiểm soát

**Original claims (verbatim):**
- title: `Nhà Hán tái lập quyền kiểm soát`; type: `military_campaign`; status: `established`
- date: year 43, precision `year`, certainty `established`, display `năm 43`
- summary: `Tướng Hán Mã Viện dập tắt cuộc khởi nghĩa của Hai Bà Trưng.`
- tags: `war`; wiki: Vietnam_under_Chinese_rule

**Sources consulted:**
- Same HHS apparatus as above. Mã Viện's campaign is in HHS 卷54 馬援傳 and 卷86 南蠻傳 (建武十九年 = 43 AD; decisive battle at Cẩm Khê 檄江/古城). Standard, well attested.

**Assessment:**
- A. Identity: distinct event — suppression of the Trưng regime. Correctly separated from the 40 AD uprising.
- B. Chronology: 43 AD established.
- C. Summary: accurate but thin (could name Cẩm Khê, Phong Khê).
- E/F: fine.

**Proposed changes:**
- Optional title → `Mã Viện dẹp loạn Hai Bà Trưng, nhà Hán tái lập đô hộ Giao Chỉ`.
- Optional summary → `Năm 43, Mã Viện dẫn quân Hán vượt biển vào Giao Chỉ, đánh bại quân Trưng ở Cẩm Khê, thu hồi thành Phong Khê; nhà Hán tái lập quyền cai trị.`
- No date/status change. Confidence: high.

---

## vn-luy-lau-192 — Trung tâm Phật giáo Luy Lâu

**Original claims (verbatim):**
- title: `Trung tâm Phật giáo Luy Lâu`; type: `cultural_event`; status: `established`
- date: year 192, precision `year`, certainty `approximate`, display `thế kỷ II–III`
- summary: `Thế kỷ II–III, Luy Lâu (thuộc Giao Châu, nay thuộc Bắc Ninh) trở thành một trong những trung tâm Phật giáo sớm nhất của vùng.`
- tags: `culture`; wiki: Luy_Lâu

**Sources consulted:**
- https://en.wikipedia.org/wiki/Luy_L%C3%A2u and vi equivalent via search (secondary; the underlying primary is 康泰 Kang Tai's 3rd-century report preserved in HHS 卷30 東夷傳, describing the Jiaozhou capital area with Buddhist temples — the standard citation for early Vietnamese Buddhism).

**Assessment:**
- A. Identity: this is not a discrete "event" but a *state of affairs* lasting ~2nd–3rd c.; acceptable as a cultural_event anchor but marginal.
- B. Chronology: the year `192` is dubious — no source ties Luy Lâu's Buddhist florescence to 192 specifically; the display `thế kỷ II–III` is the honest precision. Recommend dropping the single year or marking the date as a range/century.
- C. Summary: fine, appropriately hedged.
- F. Status: `established` is defensible via Kang Tai (near-contemporary 3rd-c. eyewitness report in HHS); alternatively `traditional`. Keep `established` with note.

**Proposed changes:**
- date: either keep year 192 with `certainty: approximate` and document that it is conventional, or better represent as century II–III (the schema may need a range — coordinator decision). Minimum: flag that 192 is not source-attested.
- summary: optionally append `Sử liệu sớm nhất là ghi chép của Khang Thái (thế kỷ III, được chép trong Hậu Hán thư) về vùng Luy Lâu/Long Biên có nhiều chùa tháp.`
- Confidence: medium.

---

## vn-lady-trieu-248 — Khởi nghĩa Bà Triệu

**Original claims (verbatim):**
- title: `Khởi nghĩa Bà Triệu`; type: `revolt`; status: `established`
- date: year 248, month 2, precision `month`, certainty `established`, display `tháng 2 năm 248`
- summary: `Nữ tướng Bà Triệu lãnh đạo cuộc nổi dậy chống lại quyền cai trị của nhà Ngô.`
- tags: `war`; wiki: Lady_Trệu

**Sources consulted:**
- https://en.wikipedia.org/wiki/Lady_Tri%E1%BB%87u (opened via search; documents that the earliest attestation of 赵妪 is 《太平御览》 quoting 晋刘欣期《交州记》, and that Sanguozhi/ZZTJ record only "交部骚动" in 248 without naming her)
- https://zh.wikipedia.org/wiki/趙妪 (search result: same conclusion; notes 《大越史記全書》 citing 《交趾志》 is the first Vietnamese attestation, >1000 years later)
- https://kongming.net/encyclopedia/Zhao-Yu (opened via search: explicitly flags "Fictional?" — no historic document mentions her until late Ming at earliest; revolt itself did occur in 248)
- https://www.vietnam.vn/en/le-hoi-den-ba-trieu... (official Vietnam.vn, secondary)

**Assessment:**
- A. Identity: correct event; the *revolt* is real, the *person* is weakly attested.
- B. Chronology: the 248 uprising in Jiaozhou is established (Sanguozhi 吳主傳 赤烏 era / ZZTJ records the disturbance); month 2 precision is traditional (lunar) — reduce to `year` or keep with caution.
- C. Summary: "nhà Ngô" = Eastern Wu — correct.
- F. Status: this is the key finding — **the named leader Triệu Ẩu/Bà Triệu does not appear in any near-contemporary or even medieval Chinese source**; the earliest mentions are 《交州记》 (quoted in Taiping Yulan, ~10th c.) and 《交趾志》 (via ĐVSKTT). Per the phase-7 rules this is `traditional`, not `established`. Recommend `historical_status: traditional` (or `disputed` if the coordinator prefers to keep the revolt established and only the person traditional — but the slug is person-specific).

**Proposed changes:**
- historical_status → `traditional` (explain: revolt attested 248 in Wu records; protagonist only in later 交州記/交趾志 tradition).
- date: drop month → `year`, display `năm 248` (the "tháng 2" comes from ĐVSKTT lunar dating).
- summary: optionally `Năm 248, một cuộc khởi nghĩa lớn nổi lên ở Giao Chỉ–Cửu Chân chống nhà Ngô; truyền thống Việt Nam gắn với nữ thủ lĩnh Bà Triệu (Triệu Ẩu), nhân vật chỉ được ghi nhận trong sử liệu muộn hơn nhiều.`
- Confidence: high on the evidence-tier downgrade.

---

## vn-ly-nam-de-544 — Vạn Xuân được thành lập

**Original claims (verbatim):**
- title: `Vạn Xuân được thành lập`; type: `political_change`; status: `established`
- date: year 544, month 2, precision `month`, certainty `approximate`, display `tháng 2 năm 544`
- summary: `Năm 544, Lý Bí (Lý Nam Đế) lãnh đạo khởi nghĩa chống nhà Lương, xưng đế, đặt quốc hiệu Vạn Xuân — triều đại độc lập đầu tiên sau hơn năm thế kỷ Bắc thuộc.`
- tags: `politics`; wiki: Early_Lý_dynasty

**Sources consulted:**
- https://scov.gov.vn/.../vii.-nha-tien-ly-va-nha-trieu-58-nam-544-602... (opened: "Tháng Hai năm Giáp Tý - 544, Lý Bí lên ngôi Hoàng đế lấy hiệu là Lý Nam Đế, đặt tên nước là Vạn Xuân, đóng đô ở Long Biên"; also "Ngày 20 tháng Ba năm Mậu Thìn (13/4/548) Lý Nam Đế mất")
- https://vi.wikipedia.org/wiki/L%C3%BD_Nam_%C4%90%E1%BA%BF (search result: khởi binh cuối 541; chronology)
- https://vi.wikipedia.org/wiki/Nh%C3%A0_Ti%E1%BB%81n_L%C3%BD (search result)

**Assessment:**
- A. Identity: near-duplicate of `vn-ly-bon-emperor-544` ("Lý Bí lên ngôi hoàng đế") — both describe the same 544 proclamation. One should be the regime-founding, the other the emperor-proclamation; they are the same act. Flag for merge/clarification.
- B. Chronology: 544 (Giáp Tý, tháng 2) is the conventional date from ĐVSKTT/Cương mục; Chinese Liang Shu/Nan Shi record 李賁's rebellion and self-styling but with less precise dating. `approximate` is honest.
- C. Summary: good; note "khởi nghĩa" conflates the 541/542 uprising start with the 544 founding — the uprising is vn-khoi-nghia-ly-bi-542.
- F. Status: `established` — attested in both Chinese dynastic histories and Vietnamese chronicles; widely accepted.

**Proposed changes:**
- Flag duplicate with vn-ly-bon-emperor-544; coordinator may merge into one event (e.g. keep this slug for "Vạn Xuân thành lập" and repurpose the other, or vice versa).
- Optional summary tweak: replace "lãnh đạo khởi nghĩa" with "sau cuộc khởi nghĩa từ 541/542".
- No date/status change. Confidence: high.

---

## vn-ly-bon-emperor-544 — Lý Bí lên ngôi hoàng đế

**Original claims (verbatim):**
- title: `Lý Bí lên ngôi hoàng đế`; type: `dynastic_transition`; status: `established`
- date: year 544, month 6, precision `month`, certainty `approximate`, display `tháng 6 năm 544`
- summary: `Năm 544, Lý Bí xưng đế hiệu Lý Nam Đế, đóng đô ở Long Biên (nay là Hà Nội), mở đầu triều Tiền Lý và quốc hiệu Vạn Xuân.`
- tags: `politics`; wiki: Lý_Nam_Đế

**Sources consulted:** same as vn-ly-nam-de-544.

**Assessment:**
- A. Identity: duplicate of vn-ly-nam-de-544 — same act (proclaiming emperor + founding Vạn Xuân, 544). The two slugs should be merged or sharply differentiated.
- B. Chronology: internal inconsistency — this slug says **month 6**, the sibling says **month 2**. ĐVSKTT/Cương mục place the accession in tháng 2 (Giáp Tý); month 6 is unsupported. Fix to month 2 or drop month.
- C. Summary: accurate.
- F. Status: `established`.

**Proposed changes:**
- Merge candidate with vn-ly-nam-de-544.
- If kept: date month → 2 (or `year` only), display `năm 544`; type `dynastic_transition` acceptable.
- Confidence: high on the duplicate/month issue.

---

## vn-trieu-quang-phuc-548 — Triệu Quang Phục lãnh đạo Vạn Xuân

**Original claims (verbatim):**
- title: `Triệu Quang Phục lãnh đạo Vạn Xuân`; type: `political_change`; status: `established`
- date: year 548, precision `year`, certainty `established`, display `năm 548`
- summary: `Năm 548, Triệu Quang Phục (Triệu Việt Vương) tiếp quản binh quyền từ Lý Phật Tử, khôi phục nhà nước Vạn Xuân, đánh lui quân Lương và cai trị đến năm 571.`
- tags: `war`; wiki: Triệu_Việt_Vương

**Sources consulted:**
- https://vi.wikisource.org/wiki/.../Đời_Triệu_Việt_Vương (opened: ĐVSKTT places Lý Nam Đế's death Mậu Thìn năm 1 = 548, and Triệu Quang Phục "Nam Đế mất bèn xưng vương")
- https://vi.wikipedia.org/wiki/Tri%E1%BB%87u_Vi%E1%BB%87t_V%C6%B0%C6%A1ng (search result: ruled 548–571, died 571; fought Lý Phật Tử as rival, defeated 571)
- https://nhandan.vn/viet-vuong-trieu-quang-phuc... and scov.gov.vn page (search results)

**Assessment:**
- A. Identity: distinct event — succession in Vạn Xuân after Lý Nam Đế's death (548).
- B. Chronology: 548 established (ĐVSKTT Mậu Thìn năm 1; Lý Nam Đế died 13/4/548 per Cương mục).
- C. Summary errors: "tiếp quản binh quyền **từ Lý Phật Tử**" is wrong — he succeeded **Lý Nam Đế** (who died 548); Lý Phật Tử was a rival who later fought him (557, 571). "khôi phục nhà nước Vạn Xuân" is loose — Vạn Xuân continued under him. "đánh lui quân Lương" — by 548 the main Lương threat had been beaten (war 545–550 under his command, ended ~550); acceptable.
- F. Status: `established` (ĐVSKTT + Chinese records of 赵光复 in Nan Shi/Liang Shu).

**Proposed changes:**
- summary → `Năm 548, sau khi Lý Nam Đế mất, Triệu Quang Phục xưng Triệu Việt Vương, tiếp tục lãnh đạo Vạn Xuân chống quân Lương; đánh lui các đợt xâm lược, đánh bại Lý Phật Tử năm 557, và cai trị đến khi bị Lý Phật Tử đánh úp, tuẫn tiết năm 571.`
- tags: `war` → `politics` would fit better (succession), or keep.
- Confidence: high.

---

## vn-an-duong-vuong-thon-tinh-van-lang-thanh-lap-quoc-gia-au-207

**Original claims (verbatim):**
- title: `An Dương Vương thôn tính Văn Lang, thành lập quốc gia Âu Lạc`; type: `political_change`; status: `established`
- date: year -207, month 2, precision `month`, certainty `approximate`, display `tháng 2 năm 207 TCN`
- summary: `Khoảng năm 257 TCN, Thục Phán (An Dương Vương) đánh bại vua Hùng cuối cùng, hợp nhất các bộ lạc Việt và dựng nước Âu Lạc, đóng đô ở Phong Khê.`
- tags: `politics`; wiki: An_Dương_Vương

**Sources consulted:**
- https://vi.wikipedia.org/wiki/An_D%C6%B0%C6%A1ng_V%C6%B0%C6%A1ng (search result: reign 257–208 TCN per traditional histories vs ~208–179 TCN per modern scholarship based on Shiji)
- https://vass.gov.vn/nghien-cuu-khoa-hoc/choi-au-lac-moc-tu-goc-van-lang-565731 (opened: VASS research overview — ĐVSKTT dates founding Giáp Thìn 257 TCN; modern scholars prefer ~208 TCN; Triệu Đà conquest ~179/180 TCN)
- https://lichsu.tnus.edu.vn/chi-tiet/265-Ve-An-Duong-Vuong (Trần Quốc Vượng, Đỗ Văn Ninh — scholarly debate on chronology)
- https://vi.wikisource.org/.../An_dương_Vương (ĐVSKTT NK1 text)

**Assessment:**
- A. Identity: correct event, but era `bac-thuoc` is anachronistic — Âu Lạc predates Chinese domination; era taxonomy is the coordinator's problem, flag it.
- B. Chronology: **internally inconsistent** — date field says -207 while summary says ~257 TCN. Neither is securely established: traditional chronicle date is 257 TCN; modern scholarship (Trần Quốc Vượng et al.) prefers ~208 TCN. The month-2 precision is false precision. This is a `disputed`/`traditional` chronology.
- C. Summary: fine except the year conflict.
- F. Status: recommend `traditional` — the founding is known only through later Vietnamese chronicles (ĐVSKTT, Cương mục); Shiji/Hanshu attest Âu Lạc's existence (甌駱) and its destruction by Zhao Tuo but not the founding date/person. `established` overstates it.

**Proposed changes:**
- date: year -257 (traditional) or -208 (modern preference) — recommend keeping -257 with `certainty: approximate` and a status_note documenting the dispute; drop month.
- historical_status → `traditional`.
- summary: append note on disputed chronology.
- Confidence: high on the problems; medium on which date to keep (coordinator call).

---

## vn-trieu-da-xam-luoc-nuoc-au-lac-sap-nhap-vao-quoc-gia-nam-179

**Original claims (verbatim):**
- title: `Triệu Đà xâm lược nước Âu Lạc, sáp nhập vào quốc gia Nam Việt`; type: `political_change`; status: `established`
- date: year -179, month 1, precision `month`, certainty `approximate`, display `tháng 1 năm 179 TCN`
- summary: `Khoảng năm 179 TCN, Triệu Đà đem quân đánh phá Âu Lạc, bắt vua An Dương Vương, sáp nhập Âu Lạc vào nước Nam Việt của nhà Triệu.`
- tags: `war`; wiki: Zhao_Tuo

**Sources consulted:**
- VASS article above (opened: "sự kiện 'Cao Hậu chết tức bãi binh. Triệu Đà nhân lúc đó uy hiếp biên cảnh...' — năm 179 (hoặc 180) TCN là mốc kết thúc Âu Lạc theo nghiên cứu hiện đại")
- Shiji 卷113 南越列傳 / Hanshu 卷95 南越列傳 record Zhao Tuo's destruction of 甌駱 (Âu Lạc) — near-contemporary primary attestation of the conquest itself (dates debated: 建元四年 179 BC vs other readings).

**Assessment:**
- A. Identity: correct event.
- B. Chronology: ~179/180 BC is the scholarly consensus; month precision unsupported → reduce to `year`. Note Shiji does not give a clean year for the conquest; the 179 date is conventional.
- C. Summary: "bắt vua An Dương Vương" — chronicles say An Dương Vương committed suicide (bỏ chạy/thắt cổ) rather than being captured; flag as traditional detail. "quốc gia Nam Việt" ok.
- F. Status: `established` for the conquest (Shiji/Hanshu); details traditional.

**Proposed changes:**
- date: drop month → precision `year`, display `khoảng năm 179 TCN`.
- summary: soften "bắt vua" → `đánh bại Âu Lạc, sáp nhập vào Nam Việt` (the fate of An Dương Vương — suicide per tradition — is chronicle detail).
- Keep `established`. Confidence: high.

---

## vn-chien-tranh-han-nam-viet-111 — Chiến tranh Hán-Nam Việt

**Original claims (verbatim):**
- title: `Chiến tranh Hán-Nam Việt`; type: `military_campaign`; status: `established`
- date: year -111, month 2, precision `month`, certainty `approximate`, display `tháng 2 năm 111 TCN`
- summary: `Năm 111 TCN, nhà Hán đưa quân đánh Nam Việt, đánh bại Triệu Đà và sáp nhập đất nước vào quận Giao Chỉ — kết thúc nhà nước Nam Việt.`
- tags: `war`; wiki: Han_conquest_of_Nanyue

**Sources consulted:**
- https://en.wikipedia.org/wiki/Han_conquest_of_Nanyue (search result context; the campaign is Hanshu 卷95 南越列傳 元鼎六年 111 BC — armies of 楊僕, 路博德, 夶駱, 田千秋, 吕嘉's defection; 南越王趙興 and 嚴王-type ruler surrendered)

**Assessment:**
- A. Identity: same event as vn-han-conquest-111 — duplicate/overlap. If both kept, differentiate: this one = destruction of Nanyue; the other = start of domination/Jiaozhi.
- B. Chronology: 111 BC established; month precision false → `year`.
- C. Summary factual errors: **"đánh bại Triệu Đà" is wrong** — Triệu Đà died 137 BC; the ruler defeated was his grandson Triệu Hưng (趙興) with 呂嘉's defection. **"quận Giao Chỉ" is wrong** — Nanyue was divided into nine quận (南海、蒼海、鬱林、合浦、交趾、九真、日南 etc.); Giao Chỉ was only one part.
- F. Status: `established`.

**Proposed changes:**
- summary → `Năm 111 TCN, Hán Vũ Đế sai các đạo quân (Lâu thuyền Dương Bộc, Phục ba Lộ Bác Đức...) đánh Nam Việt; vua Triệu Hưng và tướng Lữ Gia đầu hàng, nhà nước Nam Việt bị diệt, đất đai chia làm các quận Giao Chỉ, Cửu Chân, Nhật Nam... — mở đầu Bắc thuộc.`
- title ok. date → `year`, display `năm 111 TCN`.
- Confidence: high.

---

## vn-to-ruong-moi-mau-nop-100-thang-thoc-100 — Định mức tô ruộng thời Bắc thuộc

**Original claims (verbatim):**
- title: `"Định mức tô ruộng thời Bắc thuộc: 100 thăng thóc mỗi mẫu"`; type: `political_change`; status: `established`
- date: year 100, month 1, precision `month`, display `tháng 1 năm 100`
- summary: `Dưới thời Bắc thuộc, ruộng đất Giao Châu bị đánh thuế theo định mức 100 thăng thóc mỗi mẫu.`
- tags: `politics`; wiki: History_of_Vietnam

**Sources consulted:**
- https://his.ussh.vnu.edu.vn/.../vai-nhan-xet-ve-to-chuc-va-tinh-chat-nha-nuoc-thoi-tran... (GS Phan Huy Lê, opened: "Nhà Trần lần đầu tiên qui định mức tô theo đơn vị diện tích... 1242 nhà Trần quy định tô ruộng mỗi mẫu 100 thăng thóc... Chế độ tô ruộng đã xuất hiện từ thời Bắc thuộc, nhưng tư liệu không cho biết mức tô...")
- https://thuvien.vnthuquan.net/.../cai-cach-ho-quy-ly (opened: "đời Trần, năm 1242, vua Trần Thái Tông định điển tô đồng đểu mỗi mẫu phải nộp 100 thăng thóc"; Lý 1092 was 3 thăng/mẫu)

**Assessment:**
- A/C. **The claim is wrong as stated.** The "100 thăng thóc mỗi mẫu" figure is the **Trần Thái Tông 1242** tax reform, not a Bắc thuộc rate; the Bắc thuộc-era tô existed but its rate is not recorded in sources (per Phan Huy Lê). Year 100 is meaningless here.
- B/D/E. era `bac-thuoc`, year 100, type political_change — all mis-assigned. This looks like a corrupted record whose true referent (if any) is the 1242 Trần reform — which belongs to another agent's scope.
- F. Status: cannot be `established` for the stated claim; recommend `uncertain` pending re-sourcing, or coordinator reassigns.

**Proposed changes:**
- Do not delete; flag as likely corrupt/mis-scoped. If kept: status → `uncertain`, summary rewritten to reflect that no Bắc thuộc rate is documented and the 100-thăng figure is Trần 1242. Recommend coordinator consider reassigning to later-medieval agent or merging into a Trần tax event.
- Confidence: high that current record is wrong.

---

## vn-ky-binh-co-hon-2-000-chien-ma-tuong-binh-co-hon-100-tho-100

**Original claims (verbatim):**
- title: `Kỵ binh có hơn 2.000 chiến mã, tượng binh có hơn 100 thớt voi`; type: `political_change`; status: `established`
- date: year 100, month 2, precision `month`, display `tháng 2 năm 100`
- summary: `Sử sách ghi nhận triều đình thời Đinh có kỵ binh hơn 2.000 chiến mã, tượng binh hơn 100 thớt voi, cho thấy lực lượng quân sự hùng mạnh ngay sau khi thống nhất đất nước.`
- tags: `politics`; wiki: History_of_Vietnam

**Assessment:**
- The summary itself says "triều đình thời Đinh" — i.e. nhà Đinh (968–979), era should be `ngo-dinh-le`, not `bac-thuoc`; year should be ~967–968, not 100. I could not locate this exact figure in the ĐVSKTT Đinh kỷ pages I fetched (dvsktt.com Kỷ nhà Đinh, pages 1a–12a), but the content clearly belongs to the Đinh unification period. It may be a genuine ĐVSKTT troop figure mis-dated.
- A. Marginal as an "event" — a troop-count datum, not an occurrence. Flag for reclassification/merge into a Đinh military-org event.
- F. Status: `uncertain` until the primary passage is pinned down.

**Proposed changes:**
- era → `ngo-dinh-le`; date → likely 967–968 (verify against ĐVSKTT Đinh kỷ); type → `political_change` is wrong for a troop count — suggest `cultural_event`? No — better: flag as data-point, coordinator decides merge.
- Confidence: medium on era/year correction; low on exact primary locator.

---

## vn-tuong-nha-tong-bat-hon-100-nguoi-lam-loan-tra-lai-cho-d-100

**Original claims (verbatim):**
- title: `Tướng nhà Tống bắt hơn 100 người làm loạn trả lại cho Đại Cồ Việt`; type: `political_change`; status: `established`
- date: year 100, month 3, precision `month`, display `tháng 3 năm 100`
- summary: `Một tướng nhà Tống đã bắt hơn 100 người làm loạn và giải trả lại cho Đại Cồ Việt.`
- tags: `politics`; wiki: History_of_Vietnam

**Assessment:**
- Content concerns Đại Cồ Việt (968–979) and nhà Tống — era should be `ngo-dinh-le`, year ~967–968+, not 100/bac-thuoc. This resembles a garbled ĐVSKTT Đinh-kỷ entry (possibly about Song envoys/đối sách in the early Đinh period). I could not verify the passage.
- A. Marginal as event (a single sentence). Flag for merge/reclassification.
- F. Status: `uncertain`.

**Proposed changes:**
- era → `ngo-dinh-le`; verify the ĐVSKTT passage (likely Kỷ nhà Đinh, years 968–971) before setting the year; status → `uncertain`.
- Confidence: medium on mis-era; low on the underlying claim.

---

## vn-khoi-nghia-chu-dat-156 — Khởi nghĩa Chu Đạt

**Original claims (verbatim):**
- title: `Khởi nghĩa Chu Đạt`; type: `revolt`; status: `established`
- date: year 156, precision `year`, certainty `established`, display `năm 156`
- summary: `Khởi nghĩa Chu Đạt (157-160). Là một cuộc khởi nghĩa do Chu Đạt, người Cửu Chân lãnh đạo chống lại triều đình Đông Hán thế kỉ thứ 2.`
- tags: `war`; wiki: History_of_Vietnam

**Sources consulted:**
- https://en.wikipedia.org/wiki/Chu_%C4%90%E1%BA%A1t (opened: rebellion began **157**, ended 160; HHS-based)
- https://vi.wikipedia.org/wiki/Chu_%C4%90%E1%BA%A1t (opened: "Năm 157, Chu Đạt đứng lên... Năm 160 nghĩa quân hoàn toàn thất bại")
- https://contents.nahf.or.kr/item/level.do?levelId=hw.k_0002_0110_0130 (opened: **verbatim HHS 卷86 南蠻西南夷列傳76 quote** — 桓帝永壽三年(157) 朱達 rebellion in 九真; 延熹三年(160) suppressed by 夏方/魏朗)

**Assessment:**
- A. Identity: correct, distinct.
- B. Chronology: **date field wrong** — should be 157 (start), not 156; summary already says (157-160). HHS gives 157–160.
- C. Summary: ok; "người Cửu Chân" fine (Cư Phong, Cửu Chân).
- F. Status: `established` — HHS 卷86 is near-contemporary primary.

**Proposed changes:**
- date: year 157; optionally end 160. display `năm 157` (or `157–160`).
- summary: minor cleanup ok as-is.
- Confidence: high.

---

## vn-khoi-nghia-luong-long-178 — Khởi nghĩa Lương Long

**Original claims (verbatim):**
- title: `Khởi nghĩa Lương Long`; type: `revolt`; status: `established`
- date: year 178, precision `year`, certainty `established`, display `năm 178`
- summary: `Năm 178, Lương Long nổi dậy chống triều đình nhà Đông Hán, giết thái thú Giao Chỉ, xưng đế hiệu Cừu Lâm — một trong các cuộc khởi nghĩa lớn thời Bắc thuộc.`
- tags: `war`; wiki: Liang_Long

**Sources consulted:**
- https://en.wikipedia.org/wiki/Liang_Long (opened: rebellion 178–181, suppressed by Zhu Jun in 181; Wuhu people of Hepu/Jiaozhi)
- https://kongming.net/encyclopedia/Liang-Long (opened: HHS citations — 卷8 靈帝紀 光和元年(178), 卷71 朱儁傳, 卷86; killed 181)
- https://contents.nahf.or.kr/id/NAHF.jo.k_0003_0116_0020_0080 (opened: HHS 卷116 南蠻西南夷列傳 quote confirming 光和元年 178 rebellion, 朱儁 suppression 181)

**Assessment:**
- A. Identity: correct event.
- B. Chronology: 178 (光和元年) established; the revolt ran to 181 — consider range.
- C. Summary **unsupported details**: HHS records do not say Lương Long "giết thái thú Giao Chỉ" or "xưng đế hiệu Cừu Lâm" — those claims appear to be legend/later embroidery (or conflation). Recommend removing them.
- F. Status: `established` for the rebellion (HHS primary); the emperor-title claim is traditional at best.

**Proposed changes:**
- summary → `Năm 178 (Quang Hòa nguyên niên), người Ô Hồ ở Giao Chỉ–Hợp Phố nổi dậy, liên kết Cửu Chân, Nhật Nam, Nam Hải; bị tướng Chu Tuấn (朱儁) đánh bại, Lương Long bị giết năm 181.`
- date: consider end 181. Confidence: high on source correction; medium on exact wording.

---

## vn-khoi-nghia-ly-truong-nhan-468 — Khởi nghĩa Lý Trường Nhân

**Original claims (verbatim):**
- title: `Khởi nghĩa Lý Trường Nhân`; type: `revolt`; status: `established`
- date: year 468, precision `year`, certainty `established`, display `năm 468`
- summary: `Năm 468, Lý Trường Nhân (chức An Nam tướng quân) khởi nghĩa ở Giao Châu chống lại sự cai trị của nhà Lưu Tống, xưng đế hiệu và lập nên nước Vạn Xuân; đến năm 471 ông bị quân Lưu Tống đánh bại, giết chết.`
- tags: `war`; wiki: History_of_Vietnam

**Sources consulted:**
- https://en.wikipedia.org/wiki/Second_Era_of_Northern_Domination (opened: 468 coup after governor Lưu Mục died; Lý Trường Nhân declared himself Thứ sử; Song recognized him; Lưu Bột defeated and died; he governed until ~479; cousin Lý Thúc Hiến continued to 485)
- https://vi.wikipedia.org/wiki/Thời_kỳ_Bắc_thuộc_lần_thứ_hai (search result)
- https://baophapluat.vn/chuyen-it-biet-ve-anh-hung-chong-bac-thuoc-ky-3... (opened: same narrative, "tự làm chủ mọi việc", Song recognized him as Thứ sử)

**Assessment:**
- A. Identity: correct event.
- B. Chronology: 468 established (Song records; 春 first month per Song annals).
- C. Summary errors: (1) "chức An Nam tướng quân" — sources say he was a local "thổ nhân"/hào trưởng, not a Song officer; (2) "xưng đế hiệu và lập nên nước Vạn Xuân" — **unverified**; sources say he declared himself Thứ sử (province governor) and was recognized by Song Mingdi; no evidence he founded "Vạn Xuân" (the name's reuse here is dubious); (3) "đến năm 471 bị đánh bại, giết chết" — wrong; he governed until ~479 and died naturally; the Song general Lưu Bột was the one who died.
- F. Status: `established` for the 468 coup; the Vạn Xuân/imperial claim is `disputed`/unsupported. Overall recommend `established` with corrected summary (the revolt is well documented in Song Shu/Nan Shi).

**Proposed changes:**
- summary → `Năm 468, khi thứ sử Lưu Mục chết, hào trưởng bản địa Lý Trường Nhân chiếm thành Giao Châu, giết quan lại nhà Lưu Tống và tự xưng Thứ sử; được triều đình Tống công nhận. Em họ Lý Thúc Hiến tiếp tục cát cứ đến khi đầu hàng nhà Tề năm 485.`
- Note in disputes: some Vietnamese sources claim he founded "Vạn Xuân" — unverified.
- Confidence: high.

---

## vn-tieu-dien-phe-truat-tieu-bao-dung-thanh-lap-nha-luong-502

**Original claims (verbatim):**
- title: `Tiêu Diễn phế truất Tiêu Bảo Dung, thành lập nhà Lương`; type: `dynastic_transition`; status: `established`
- date: year 502, precision `year`, certainty `established`, display `năm 502`
- summary: `Năm 502, Tiêu Diễn phế truất Tề Hòa Đế, lập ra nhà Lương — chấm dứt nhà Nam Tề, mở đầu Nam triều Lương.`
- tags: `politics`; wiki: Emperor_Wu_of_Liang

**Sources consulted:**
- General knowledge + search-result context; this is standard Chinese dynastic history (Song Shu/Nan Qi Shu; 梁書). No Vietnam-specific source needed — relevance is only that Lương ruled Jiaozhou 502–557.

**Assessment:**
- A. Marginal as a *Vietnamese-history* event — it is a Chinese succession; its only Vietnam relevance is determining which dynasty held Jiaozhou. Phase-7 guidelines say the dataset is Vietnamese history only; flag for coordinator whether it stays.
- B/C/D/E. Date 502, type, summary all correct for the Chinese event.
- F. `established` correct (Chinese histories).

**Proposed changes:**
- None factual. Optionally add context noting relevance = succession of the dynasty ruling An Nam. Confidence: high (as Chinese history; marginal as VN event).

---

## vn-khoi-nghia-ly-bi-542 — Khởi nghĩa Lý Bí

**Original claims (verbatim):**
- title: `Khởi nghĩa Lý Bí`; type: `revolt`; status: `established`
- date: year 542, precision `year`, certainty `established`, display `năm 542`
- summary: `Chiến tranh Tiền Lý - Lương là cuộc chiến bùng nổ từ năm 545 đến năm 550 kéo dài 5 năm do Triệu Quang Phục lãnh đạo chống quân Lương.`
- tags: `war`; wiki: History_of_Vietnam

**Sources consulted:**
- https://vi.wikipedia.org/wiki/L%C3%BD_Nam_%C4%90%E1%BA%BF (search result: "Cuối năm 541, Lý Bí chính thức khởi binh"; thua các trận 542–543; chiếm Long Biên)
- https://scov.gov.vn/.../vii.-nha-tien-ly... (opened: "Tháng 1 năm 542 Lý Bí lãnh đạo nhân dân khởi binh"; "chưa đầy 3 tháng chiếm thành Long Biên")
- https://nhandan.vn/ly-bi-va-nha-nuoc-van-xuan... (search result: "Nổi dậy từ tháng 1 năm 542")

**Assessment:**
- A. Identity/conflation: title says Lý Bí's uprising; summary describes the **545–550 war led by Triệu Quang Phục** — mismatched. The Lý Bí uprising ran ~541/542–544; the Lương war 545–550 belongs to vn-trieu-quang-phuc-548's scope.
- B. Chronology: 542 defensible (ĐVSKTT/Cương mục give tháng 1 năm 542 for the rising; some sources say cuối 541). `established` certainty is too strong for a chronicle-derived date — `approximate` safer, but acceptable.
- C. Summary must be rewritten (see below).
- F. Status: `established`.

**Proposed changes:**
- summary → `Năm 542, Lý Bí (sau là Lý Nam Đế) khởi binh chống ách đô hộ nhà Lương ở Giao Châu; nghĩa quân chiếm thành Long Biên, đánh tan các đạo quân Lương 542–543, và đến 544 lập nước Vạn Xuân.`
- Note conflation with Triệu Quang Phục's 545–550 war in disputes.
- Confidence: high.

---

## vn-chien-tranh-tuy-van-xuan-602 — Chiến tranh Tùy–Vạn Xuân

**Original claims (verbatim):**
- title: `Chiến tranh Tùy–Vạn Xuân`; type: `military_campaign`; status: `established`
- date: year 602, precision `year`, certainty `established`, display `năm 602`
- summary: `Chiến tranh Tùy–Vạn Xuân là một cuộc xung đột quân sự giữa nhà Tùy của Trung Quốc và nhà Tiền Lý quốc hiệu Vạn Xuân của Việt Nam vào năm 602. Năm 601, Lý Phật Tử bị triệu sang Trung Hoa chầu Tùy Văn Đế.`
- tags: `war`; wiki: Sui–Early_Lý_War

**Sources consulted:**
- https://en.wikipedia.org/wiki/Sui–Lâm_Ấp_war (opened: gives the Sui–Vạn Xuân background — Xi Linghu's 601 summons to Lý Phật Tử, rebellion early 602, Liu Fang's surprise attack with 27 battalions, Phật Tử surrendered and was sent to Chang'an)
- Chinese: 隋書 劉方傳 / 資治通鑑 卷179 (開皇二十二年 602) — via the same Wikipedia apparatus; standard.

**Assessment:**
- A. Identity: correct; this is the Sui conquest of Vạn Xuân (602–603), ending the Tiền Lý state and opening Bắc thuộc lần 3.
- B. Chronology: 602 established (開皇二十二年). The war's mopping-up ran into 603 — consider range.
- C. Summary: accurate; could clarify it was a conquest, not a two-sided "war".
- F. `established` (Sui Shu/ZZTJ near-contemporary).

**Proposed changes:**
- Optional: title → `Tùy diệt Vạn Xuân`; summary append `Lưu Phương đánh úp, Lý Phật Tử đầu hàng; năm 603 An Nam hoàn toàn thuộc Tùy.`
- Confidence: high.

---

## vn-duong-kien-tiep-tuc-thuc-quan-xuong-phia-nam-tien-hanh-605

**Original claims (verbatim):**
- title: `Dương Kiên tiếp tục thúc quân xuống phía nam, tiến hành xâm lược vương quốc`; type: `political_change`; status: `established`
- date: year 605, precision `year`, certainty `established`, display `năm 605`
- summary: `Năm 605, Dương Kiên tiếp tục thúc quân xuống phía nam, tiến hành xâm lược vương quốc Simhapura của người Chăm ở miền Trung Việt Nam, thiết lập bộ máy cai trị tạm thời và chia xứ sở này thành 3 quận: Tỷ Ảnh, Hải Âm và Tượng Lâm.`
- tags: `war`; wiki: History_of_Vietnam

**Sources consulted:**
- https://en.wikipedia.org/wiki/Sui–Lâm_Ấp_war (opened: 605 invasion of Lâm Ấp by Emperor **Yang of Sui** (杨广/ Dương Quảng) via Liu Fang, 27,000 men; king Sambhuvarman/Phạm Phạn Chi)
- https://zh.wikipedia.org/wiki/隋攻林邑之战 (opened: cites 《資治通鑑》卷一百八十 隋纪四; "隋炀帝派...刘方为驩州道行軍总管"; Sui divided Lâm Ấp into 崇州、農州、唐州)
- https://cham.asia/articles/simhapura and danangportal.gov.vn (opened: Simhapura = capital of Lâm Ấp at Trà Kiệu; Liu Fang captured it 605; Sui divided Lâm Ấp into Đảng Châu, Nông Châu, Xung Châu per some VN renderings)

**Assessment:**
- A. Marginal as Vietnamese-history event — target is the Cham kingdom Lâm Ấp, not An Nam; flag relevance.
- B. Date 605 established (ZTJ 卷180).
- C. Summary errors: (1) "**Dương Kiên**" wrong — the emperor was **Tùy Dương Đế Dương Quảng** (杨广); Dương Kiên (杨坚) was the founder who died 604; the field commander was Lưu Phương. (2) The three new divisions were 崇州/農州/唐州 (Sùng/Nông/Đường Châu per Chinese; VN sources render differently) — "Tỷ Ảnh, Hải Âm, Tượng Lâm" is wrong. (3) "Simhapura" was the *capital*, not the kingdom's name (kingdom = Lâm Ấp).
- E. Type should be `military_campaign`, not `political_change`.
- F. `established`.

**Proposed changes:**
- title → `Tùy đánh Lâm Ấp, hủy kinh đô Simhapura`
- summary → `Năm 605 (Đại Nghiệp nguyên niên), Tùy Dương Đế sai Lưu Phương đem quân đánh Lâm Ấp (Chăm Pa); kinh đô Simhapura (Trà Kiệu) bị phá, vua Phạm Chí chạy ra biển; Tùy chia Lâm Ấp làm ba châu nhưng không giữ được lâu.`
- type → `military_campaign`. Confidence: high.

---

## vn-giao-chau-duoc-doi-thanh-an-nam-do-ho-phu-679

**Original claims (verbatim):**
- title: `Giao Châu được đổi thành An Nam đô hộ phủ`; type: `political_change`; status: `established`
- date: year 679, precision `year`, certainty `established`, display `năm 679`
- summary: `An Nam đô hộ phủ (chữ Hán: 安南都護府) là tên gọi một vùng lãnh thổ nằm dưới quyền kiểm soát của nhà Đường giai đoạn 679–866, tương ứng với một phần tây nam Quảng Tây (Trung Quốc), miền Bắc và miền Trung Việt Nam ngày nay, có địa bàn từ Hà Tĩnh trở ra.`
- tags: `politics`; wiki: Annan_(Tang_protectorate)

**Sources consulted:**
- https://www.cambridge.org/core/services/aop-cambridge-core/content/view/.../the-annan-protectorate-in-northern-vietnam-during-the-tang-period-679-907.pdf (opened: **peer-reviewed JRAS 2025 article** by Vi An Lu — "Annan Protectorate... established by the Tang Dynasty... spanning from 679 to 907"; uses OJT, XTS, An Nam chí lược, Việt sử lược, ĐVSKTT, Cương mục)
- OJT/JNT record the 679 reorganization (乾封/上元 era; standard).

**Assessment:**
- A. Identity: correct administrative event.
- B. Chronology: 679 established (JRAS + Tang histories).
- C. Summary is encyclopedic (describes the institution, not the 679 act) — rewrite to event focus. Also "đổi thành" is loose: the protectorate was established in 679 after the 667 conquest; Giao Châu as a name persisted alongside.
- F. `established`.

**Proposed changes:**
- summary → `Năm 679, nhà Đường cải tổ Giao Châu thành An Nam đô hộ phủ (安南都護府), đặt đô hộ quản lý vùng Giao Chỉ–Cửu Chân–Nhật Nam–Đường Châu; đây là cơ chế đô hộ chính thức cho đến 866.`
- Confidence: high.

---

## vn-khoi-nghia-ly-tu-tien-687 — Khởi nghĩa Lý Tự Tiên

**Original claims (verbatim):**
- title: `Khởi nghĩa Lý Tự Tiên`; type: `revolt`; status: `established`
- date: year 687, precision `year`, certainty `established`, display `năm 687`
- summary: `Lý Tự Tiên (李嗣先, ?-687) là thủ lĩnh cuộc khởi nghĩa tại An Nam chống lại sự đô hộ của nhà Đường năm 687.`
- tags: `war`; wiki: History_of_Vietnam

**Sources consulted:**
- https://vi.wikipedia.org/wiki/L%C3%BD_T%E1%BB%B1_Ti%C3%AAn (opened: rose over full-tax demand by đô hộ Lưu Diên Hựu; plot discovered; killed by Lưu Diên Hựu; Đinh Kiến continued and killed the đô hộ)
- https://suviet.online/nhan-vat/ly-tu-tien (opened: cites **Cựu Đường thư quyển 190 thượng**, Tân Đường thư, ĐVSKTT, Tư trị thông giám 垂拱三年八月壬子 = 687-10-02; notes he was killed *before* the siege; Đinh Kiến led the siege)
- https://ctext.org/datawiki.pl?res=2104657 (Xin Tangshu 本紀 quote)

**Assessment:**
- A/B. Correct event; 687 established across OJT 190上, XTS, ZZTJ.
- C. Summary is thin and slightly misleading: Lý Tự Tiên was killed preemptively by Lưu Diên Hựu before the siege; the actual siege that killed the protector-general was led by Đinh Kiến. The trigger was the đô hộ demanding *full* (not half) tax from the Lý (俚) households.
- F. `established` (Tang histories, near-contemporary).

**Proposed changes:**
- summary → `Năm 687, đô hộ Lưu Diên Hựu bắt người Lý ở Lĩnh Nam nộp đủ thuế thay vì một nửa; Lý Tự Tiên bị giết trước khi kịp nổi dậy, nhưng thuộc tướng Đinh Kiến tiếp tục vây phủ thành An Nam, giết Lưu Diên Hựu.`
- Confidence: high.

---

## vn-khoi-nghia-mai-hac-de-713 — Khởi nghĩa Mai Hắc Đế

**Original claims (verbatim):**
- title: `Khởi nghĩa Mai Hắc Đế`; type: `revolt`; status: `established`
- date: year 713, precision `year`, certainty `established`, display `năm 713`
- summary: `Mai Hắc Đế (chữ Hán: 梅黑帝; 670 – 723), tên thật là Mai Thúc Loan (梅叔鸞), là vị hoàng đế lãnh đạo cuộc khởi nghĩa chống lại sự chiếm đóng của nhà Đường ở miền Bắc Việt Nam vào đầu thế kỉ thứ 8. Trong lịch sử Việt Nam, ông được xem như một vị anh hùng dân tộc.`
- tags: `war`; wiki: Mai_Thúc_Loan

**Sources consulted:**
- https://vi.wikipedia.org/wiki/Mai_Hắc_Đế (opened: cites Tân Đường thư Bản kỷ Duệ Tông–Huyền Tông quyển 5: "Tháng 7... người An Nam là bọn Mai..." Khai Nguyên thứ 10)
- https://en.wikipedia.org/wiki/Mai_Thúc_Loan (search result: "uprising in 722 AD")
- https://his.ussh.vnu.edu.vn/.../khao-cuu-lai-cuoc-khoi-nghia-mai-thuc-loan-gs-vs-phan-huy-le... (GS Phan Huy Lê, opened: traditional date Khai Nguyên 10 = 722; 713 proposed by Đinh Văn Hiến/Đinh Lê Yên but without critical evidence; An Nam chí lược names Quang Sở Khách + Dương Tư Húc suppressing the revolt)
- https://suviet.online/en/people/mai-thuc-loan (opened: three name variants across OJT/JNT/ZZTJ — Thúc Loan, Huyền Thành, Thúc Yên; OJT basic annals place it Khai Nguyên 10 = 722; OJT/JNT month discrepancy 7 vs 8)
- https://scov.gov.vn/.../viii.-thoi-ky-chong-phong-kien... (opened: "Năm 722, Mai Thúc Loan... nổi dậy")

**Assessment:**
- A. Identity: correct event.
- B. Chronology: **date wrong** — Tang annals (OJT/JNT basic annals) place it **Khai Nguyên 10 = 722**; the 713 date is a minority modern hypothesis (Đinh Văn Hiến) without critical support per Phan Huy Lê. Also the rebellion's suppression ran into 723 (Dương Tư Húc), which may explain the dataset's 713/723 confusion.
- C. Summary: acceptable; "670–723" lifespan is traditional.
- F. Status: `established` for the 722 revolt (Tang histories); the "Mai Hắc Đế" title/name details are later tradition — could argue `traditional`, but OJT does name 梅叔鸞 and the Black Emperor title appears in OJT's 杨思勗 biography, so `established` is defensible.

**Proposed changes:**
- date: year 722 (display `năm 722`); note scholarly minority for 713.
- slug retains "713" (cannot change slug) — flag so coordinator/UI doesn't show a contradictory year.
- Confidence: high on 722.

---

## vn-duong-tu-huc-bat-ngo-tap-kich-mai-thuc-loan-va-dan-ap-p-723

**Original claims (verbatim):**
- title: `Dương Tư Húc bất ngờ tập kích Mai Thúc Loan và đàn áp phong trào vào năm 723`; type: `social_movement`; status: `established`
- date: year 723, precision `year`, certainty `established`, display `năm 723`
- summary: `Nước Việt Nam, với đường bờ biển dài, vùng nội địa nhiều dãy núi hiểm trở cùng hai vùng đồng bằng châu thổ lớn, đã trở thành cái nôi của nhiều nền văn hóa xuyên suốt chiều dài lịch sử. Vị trí địa chiến lược tại khu vực Đông Nam Á đã biến nơi đây thành ngã tư giao thương và tâm điểm của các cuộc xung đột, góp phần tạo nên một quá khứ đầy biến động và phức tạp.`
- tags: `politics`; wiki: History_of_Vietnam

**Sources consulted:**
- https://his.ussh.vnu.edu.vn/.../khao-cuu-lai-cuoc-khoi-nghia-mai-thuc-loan... (opened: An Nam chí lược records "Nguyên Sở Khách... cùng Dương Tư Húc dẹp yên cuộc nổi loạn của người Man là Mai Thúc Loan")
- suviet.online Mai Thúc Loan page (opened: OJT biography of Dương Tư Húc is the source for the suppression details)

**Assessment:**
- A. Malformed record: summary is generic Vietnam boilerplate, unrelated to the title. The underlying referent is the Tang suppression of Mai Thúc Loan by **Dương Tư Húc** (杨思勗/杨思序) — which happened **722**, overlapping vn-khoi-nghia-mai-hac-de. It may be a fragment of that event rather than a distinct one.
- B. Year 723 likely wrong (suppression was 722; though mopping-up could spill into 723).
- C. Summary unusable — must be rewritten or the record flagged.
- E. Type `social_movement` wrong → `military_campaign`.
- F. Status: `uncertain` pending better sourcing; the suppression is real (OJT 杨思勗传) but this record's framing is corrupt.

**Proposed changes:**
- title → `Dương Tư Húc dẹp loạn Mai Thúc Loan`
- date → 722; summary → `Năm 722, sau khi Mai Thúc Loan (Mai Hắc Đế) khởi nghĩa ở Hoan–Ái, Đường sai Dương Tư Húc cùng Quang Sở Khách đem quân đàn áp, dẹp loạn.`
- type → `military_campaign`; status → `established` if OJT 杨思勗传 confirmed, else `uncertain`.
- Note possible merge with vn-khoi-nghia-mai-hac-de. Confidence: medium.

---

## vn-khoi-nghia-phung-hung-776 — Khởi nghĩa Phùng Hưng

**Original claims (verbatim):**
- title: `Khởi nghĩa Phùng Hưng`; type: `revolt`; status: `established`
- date: year 776, precision `year`, certainty `established`, display `năm 776`
- summary: `Phùng Hưng (chữ Hán: 馮興; 761 – 802), nổi tiếng với tôn hiệu Bố Cái Đại Vương (chữ Hán: 布盖大王), là thủ lĩnh khởi nghĩa chống lại ách đô hộ An Nam của nhà Đường năm 791, thời Bắc thuộc lần thứ ba (602–905) trong lịch sử Việt Nam.`
- tags: `war`; wiki: Phùng_Hưng

**Sources consulted:**
- https://vi.wikipedia.org/wiki/Phùng_Hưng (opened: rebellion **791**; Chinese histories OJT/XTS/ZZTJ record only "Đỗ Anh Hàn" leading the revolt — Phùng Hưng's name absent from Chinese sources; earliest VN mention Việt điện u linh 1392 quoting lost Giao Châu ký)
- https://hanoi.nssc.gov.vn/phung-hung/ (opened: 791 siege of Tống Bình, protector-general Cao Chính Bình died)
- https://suviet.online/nhan-vat/phung-hung (opened: ĐVSKTT says he entered the protector's seat and died shortly after 791; Cương mục corrects quê quán; name not in the four Chinese passages for 791)
- https://vi.wikipedia.org/wiki/Phùng_An (search: son Phùng An ruled 791/802–803)

**Assessment:**
- A. Identity: correct event.
- B. Chronology: **date field wrong** — summary itself says 791; the uprising/siege of Tống Bình was **791** (Tân Mùi). 776 is unsupported.
- C. Summary internally inconsistent (date 776 vs text 791).
- D/E/F. Type `revolt` ok.
- Status: the *siege of Songping 791* is established (Chinese records, though under Đỗ Anh Hàn's name); **Phùng Hưng as the leader and "Bố Cái Đại Vương" are traditional** (ĐVSKTT/Việt điện u linh only; absent from Chinese histories). Recommend `traditional` for the person-specific event, or `disputed`. Death year also disputed (ĐVSKTT implies shortly after 791; Việt điện u linh/tradition says 802; some say 798).

**Proposed changes:**
- date: year 791 (display `năm 791`); optionally range to ~802 for his rule.
- historical_status → `traditional` (leader attested only in later Vietnamese chronicles; Chinese sources name Đỗ Anh Hàn).
- summary: fix internal date; note Chinese sources credit Đỗ Anh Hàn.
- Confidence: high on 791; medium on status choice.

---

## vn-quan-duong-tai-chiem-an-nam-vao-nam-791-791 — Quân Đường tái chiếm An Nam 791

**Original claims (verbatim):**
- title: `Quân Đường tái chiếm An Nam vào năm 791`; type: `military_campaign`; status: `established`
- date: year 791, precision `year`, certainty `established`, display `năm 791`
- summary: `Nước Việt Nam, với đường bờ biển dài...` (generic boilerplate)
- tags: `war`; wiki: History_of_Vietnam

**Sources consulted:** same Phùng Hưng sources above + JRAS article (Cambridge, opened earlier — discusses 791 context within protectorate history).

**Assessment:**
- A. Identity: **potential conflation** — 791 saw (a) Đường restoring An Nam đô hộ phủ after 杨志贞's ~24-year autonomy (767–791), and (b) the Phùng Hưng/Đỗ Anh Hàn siege of Tống Bình killing protector-general Cao Chính Bình. Vietnamese sources merge these; the dataset may have split one event into two slugs (this + vn-khoi-nghia-phung-hung). Coordinator should check whether this slug refers to the restoration or the siege.
- B. 791 established.
- C. Summary is boilerplate — must rewrite.
- F. `established` for the restoration (Chinese records).

**Proposed changes:**
- summary → `Năm 791, nhà Đường chấm dứt chế độ tự trị của Dương Chí Trinh (杨志贞, 767–791) và tái lập An Nam đô hộ phủ; cùng năm, nghĩa quân do Đỗ Anh Hàn (theo sử Việt là Phùng Hưng) vây phủ thành Tống Bình, đô hộ Cao Chính Bình chết.`
- Clarify vs vn-khoi-nghia-phung-hung-776. Confidence: medium-high.

---

## vn-duong-thanh-danh-chiem-tong-binh-va-giet-chet-quan-do-h-820

**Original claims (verbatim):**
- title: `Dương Thanh đánh chiếm Tống Bình và giết chết quan Đô hộ`; type: `battle`; status: `established`
- date: year 820, precision `year`, certainty `established`, display `năm 820`
- summary: generic boilerplate (same as above)
- tags: `politics`; wiki: History_of_Vietnam

**Sources consulted:**
- https://vi.wikipedia.org/wiki/Khởi_nghĩa_Dương_Thanh (opened: uprising **819** (Nguyên Hòa 14), killed đô hộ Lý Tượng Cổ at Tống Bình; Quế Trọng Vũ recaptured early 820 and killed Dương Thanh; ĐVSKTT says he escaped and lived to 828 — disputed)
- https://www.cambridge.org/.../the-annan-protectorate... (opened: "In 819, Annan experienced a significant uprising led by Dương Thanh (楊清), the prefect of Huanzhou... 'In the tenth month of the fourteenth year of the Yuanhe era [819], the Annan army rebelled, killing the protector general Li Xianggu'" — citing OJT)
- https://nghiencuulichsu.com/2016/08/15/ban-ve-khoi-nghia-duong-thanh/ (opened: scholarly debate on whether Dương Thanh died 820 or lived to 828)

**Assessment:**
- A. Identity: correct event (Dương Thanh uprising).
- B. Chronology: the uprising began **819** (Nguyên Hòa 14, tháng 10); suppression completed **820**. Dataset year 820 = end of event; recommend date start 819 or range 819–820.
- C. Summary boilerplate — rewrite.
- E. Type `battle` → better `revolt` or `military_campaign`.
- F. `established` (OJT + ĐVSKTT); death-year disputed (820 vs 828).

**Proposed changes:**
- title → `Khởi nghĩa Dương Thanh`; date → 819 (start) or range; summary → `Năm 819, thứ sử Hoan Châu Dương Thanh nổi dậy, đánh chiếm phủ thành Tống Bình, giết đô hộ Lý Tượng Cổ; Quế Trọng Vũ dẫn quân Đường phản công, đầu 820 tái chiếm thành. Sử liệu tranh luận về cái chết của Dương Thanh (820 hay 828).`
- Confidence: high.

---

## vn-an-nam-duoc-doi-ten-thanh-tinh-hai-quan-866

**Original claims (verbatim):**
- title: `An Nam được đổi tên thành Tĩnh Hải quân`; type: `military_campaign`; status: `established`
- date: year 866, precision `year`, certainty `established`, display `năm 866`
- summary: `Tĩnh Hải (chữ Hán: 靜海) hay Tĩnh Hải quân (chữ Hán: 靜海軍) là một đơn vị phiên trấn do Tiết độ sứ quản lý, được thiết lập từ thời nhà Đường... tương ứng với thời Bắc thuộc lần 3...`
- tags: `war`; wiki: Tĩnh_Hải_quân

**Sources consulted:**
- https://vi.wikipedia.org/wiki/Tĩnh_Hải_quân (search context)
- Standard: Jiu Tangshu records 咸通七年 (866) 改安南都護府為靜海軍 — well attested in Tang histories.

**Assessment:**
- A/B. Correct administrative event; 866 (咸通七年) established.
- C. Summary encyclopedic — rewrite event-focused.
- E. Type `military_campaign` wrong → `political_change`.
- F. `established`.

**Proposed changes:**
- type → `political_change`; summary → `Năm 866 (Hàm Thông thứ 7), nhà Đường đổi An Nam đô hộ phủ thành Tĩnh Hải quân (靜海軍), do Tiết độ sứ quản lý; tên gọi tồn tại đến khi nhà Đường suy.`
- Confidence: high.

---

## vn-khuc-thua-du-905 — Họ Khúc giành quyền tự chủ

**Original claims (verbatim):**
- title: `Họ Khúc giành quyền tự chủ`; type: `political_change`; status: `established`
- date: year 905, precision `year`, certainty `established`, display `năm 905`
- summary: `Khúc Thừa Dụ nắm quyền cai trị, chấm dứt quyền kiểm soát trực tiếp của nhà Đường.`
- tags: `politics`; wiki: Khúc_clan

**Sources consulted:**
- General: Khúc Thừa Dụ killed Tiết độ sứ Chu Ôn (朱全昱) in 905 and took control; regime formalized 907 (Khúc Thừa Mỹ). Attested in Tang records (JNT) and Vietnamese chronicles. Well-established in scholarship.

**Assessment:**
- A/B/C/E. Correct; 905 is the de facto takeover; note formal independent regime usually dated 907 (Đường recognition of Khúc Thừa Mỹ) — worth a note but 905 is defensible for "giành quyền tự chủ".
- F. `established`.

**Proposed changes:**
- Optional summary append: `chính quyền họ Khúc được Đường công nhận chính thức năm 907.`
- Confidence: high.

---

## vn-ngo-quyen-938 — Ngô Quyền đánh bại Nam Hán

**Original claims (verbatim):**
- title: `Ngô Quyền đánh bại Nam Hán`; type: `military_campaign`; status: `established`
- date: year 938, month 4, precision `month`, certainty `approximate`, display `tháng 4 năm 938`
- summary: `Ngô Quyền giành chiến thắng trên sông Bạch Đằng và lập nên nhà Ngô.`
- tags: `war`; wiki: Ngô_Quyền

**Sources consulted:**
- https://hoangthanhthanglong.vn/ky-niem-1080-nam-ngo-quyen-xung-vuong... (opened: "Một ngày cuối đông năm 938" battle; Ngô Quyền killed Kiều Công Tiễn, repelled Lưu Hoằng Tháo)
- https://vi.wikisource.org/.../Đời_Ngô (ĐVSKTT Ngô kỷ)
- Battle details are from ĐVSKTT-type chronicles; Chinese sources don't detail Bạch Đằng. Still universally accepted.

**Assessment:**
- A/B. Correct; 938 established. Month 4 ≈ lunar 3rd month (battle was "cuối đông"/early spring 938) — approximate month is acceptable, or reduce to year.
- C. Summary fine.
- F. `established` — though strictly the detailed account is chronicle-based, the event is uncontroversial; keep `established`.

**Proposed changes:**
- Optional: summary name Lưu Hoằng Tháo/Nam Hán and Bạch Đằng stakes. No date/status change needed. Confidence: high.

---

## vn-ngo-quyen-xung-vuong-kinh-do-co-loa-939 — Ngô Quyền xưng vương, kinh đô Cổ Loa

**Original claims (verbatim):**
- title: `Ngô Quyền xưng vương, kinh đô Cổ Loa`; type: `dynastic_transition`; status: `established`
- date: year 939, precision `year`, certainty `established`, display `năm 939`
- summary: `Năm 939, sau chiến thắng trên sông Bạch Đằng trước quân Nam Hán, Ngô Quyền xưng vương và đóng đô ở Cổ Loa, mở đầu thời kỳ độc lập sau hơn nghìn năm Bắc thuộc.`
- tags: `politics`; wiki: Ngô_Quyền

**Sources consulted:**
- https://vi.wikisource.org/.../Đời_Ngô (opened: ĐVSKTT — "Kỷ-Hợi, năm thứ nhất [939]... mùa xuân, Vương mới xưng vương, lập Dương thị làm vương hậu; đặt trăm quan")
- https://ngotoc.vn/.../ve-xuat-xu-va-viec-xung-vuong-dinh-do-cua-ngo-quyen (opened: confirms 939 spring xưng vương, đô Cổ Loa)
- https://nguoikesu.com/.../tien-ngo-vuong-ngo-quyen (ĐVSKTT Ngô kỷ text)

**Assessment:**
- A/B. Correct; 939 (Kỷ Hợi năm 1, mùa xuân) per ĐVSKTT — consistent across VN chronicles; `established` defensible though technically chronicle-derived (no Chinese confirmation of the title). Some scholars debate whether he used "vương" vs later tradition, but ĐVSKTT is explicit.
- C. Summary fine.
- F. Keep `established`.

**Proposed changes:** none needed. Confidence: high.

---

## vn-loan-12-su-quan-944 — Loạn 12 sứ quân

**Original claims (verbatim):**
- title: `Loạn 12 sứ quân`; type: `military_campaign`; status: `established`
- date: year 944, precision `year`, certainty `established`, display `năm 944`
- summary: `Loạn 12 sứ quân (chữ Hán: 十二使君之亂...) là một giai đoạn nội chiến diễn ra vào cuối thời nhà Ngô, kéo dài từ năm 944 sau khi Ngô Quyền mất cho đến khi Đinh Bộ Lĩnh thống nhất đất nước lên ngôi Hoàng đế, lập ra nhà Đinh năm 968, được ghi chép trong phần Bản kỷ Ngô sứ quân Ngô Xương Xí.`
- tags: `war`; wiki: Anarchy_of_the_12_Warlords

**Sources consulted:**
- https://vi.wikisource.org/.../Ngô_sứ_quân (opened: ĐVSKTT Ngô sứ quân kỷ covers **966–967** (2 years): 966 = 12 sứ quân nổi dậy after Nam Tấn vương died; 967 = Đinh Bộ Lĩnh campaigns begin)
- https://vi.wikipedia.org/wiki/Loạn_12_sứ_quân (opened: anarchy 944/966–968; Cương mục notes the 12 sứ quân did not all rise simultaneously at Nam Tấn's death)
- https://thpthiephoa1.edu.vn/.../Dai-viet-su-ki-toan-thu.pdf (opened: same ĐVSKTT text)

**Assessment:**
- A/B. The fragmentation period is real (~944/966–968), but ĐVSKTT places the explicit "12 sứ quân" configuration in **966** (after Nam Tấn vương Ngô Xương Văn died 965), not 944. The conventional "from 944" dating is loose tradition. The specific "12" count and name list are traditional (ĐVSKTT admits the story comes from "dã sử").
- C. Summary ok but encyclopedic.
- E. Type `military_campaign` → better `political_change` (it's a period of civil war/anarchy, not one campaign).
- F. Recommend `traditional` for the "12 sứ quân" construct specifically, or `established` for the anarchy period — coordinator choice. I'd say `traditional` given the count/list is chronicle-derived, while the fragmentation itself is established.

**Proposed changes:**
- date: consider range 944–968 or 966–968 (flag the discrepancy); at minimum note ĐVSKTT dates the 12-warlord configuration to 966.
- type → `political_change`; status → `traditional` (or `established` for the anarchy with note).
- Confidence: medium-high.

---

## vn-dat-nuoc-tro-lai-binh-yen-thong-nhat-967 — Đất nước trở lại bình yên, thống nhất

**Original claims (verbatim):**
- title: `Đất nước trở lại bình yên, thống nhất`; type: `political_change`; status: `established`
- date: year 967, precision `year`, certainty `established`, display `năm 967`
- summary: `Cuối năm 967, đất nước trở lại bình yên, thống nhất.`
- tags: `politics`; wiki: 967

**Sources consulted:**
- https://vi.wikisource.org/.../Ngô_sứ_quân (opened: 967 = Đinh Bộ Lĩnh's campaigns begin — "không bộ lạc nào không hàng phục"; several sứ quân surrender)
- https://vi.wikipedia.org/wiki/Loạn_12_sứ_quân (opened: unification completed 968 with Đinh Bộ Lĩnh's enthronement)

**Assessment:**
- A. Weak/vague event — "đất nước trở lại bình yên" is not a discrete occurrence; 967 is when Đinh Bộ Lĩnh's reunification campaigns were underway (completed 968). Likely a year-timeline scrape. Insufficiently event-like; candidate for merge with the Đinh Tiên Hoàng unification event (likely in early-independent agent's scope).
- B. Year 967 partially right (campaigns ongoing) but "thống nhất" completed 968.
- F. Status: `uncertain`.

**Proposed changes:**
- Flag as merge candidate / insufficiently event-like. If kept: summary → `Năm 967, Đinh Bộ Lĩnh tiếp tục dẹp các sứ quân còn lại; đến 968 ông lên ngôi Hoàng đế, lập Đại Cồ Việt.`; status → `uncertain`.
- Confidence: medium.

---

## Summary table

| slug | researched? | proposed status | key changes | confidence |
|---|---|---|---|---|
| vn-han-conquest-111 | yes | established | retitle event-like; drop month; near-dup of vn-chien-tranh-han-nam-viet-111 | high |
| vn-hai-ba-trung-40 | yes | established | none needed | high |
| vn-ma-vien-43 | yes | established | optional summary enrichment | high |
| vn-luy-lau-192 | yes | established | year 192 not source-attested; century-level precision | medium |
| vn-lady-trieu-248 | yes | **traditional** | drop month; person only in later sources | high |
| vn-ly-nam-de-544 | yes | established | duplicate of vn-ly-bon-emperor-544 | high |
| vn-ly-bon-emperor-544 | yes | established | duplicate; month 6→2 | high |
| vn-trieu-quang-phuc-548 | yes | established | fix "từ Lý Phật Tử"→succeeded Lý Nam Đế | high |
| vn-an-duong-vuong-...-207 | yes | **traditional** | date -207 inconsistent; use -257 or -208; drop month | high |
| vn-trieu-da-...-179 | yes | established | drop month; soften "bắt vua" | high |
| vn-chien-tranh-han-nam-viet-111 | yes | established | fix "Triệu Đà"→Triệu Hưng; "quận Giao Chỉ"→9 quận; drop month; dup flag | high |
| vn-to-ruong-...-100 | yes | **uncertain** | corrupt: 100 thăng/mẫu is Trần 1242, not Bắc thuộc | high |
| vn-ky-binh-...-100 | yes | uncertain | mis-era (Đinh ~967-68); troop datum not event | medium |
| vn-tuong-nha-tong-...-100 | yes | uncertain | mis-era; unverifiable passage | medium |
| vn-khoi-nghia-chu-dat-156 | yes | established | year 156→157 (HHS 157–160) | high |
| vn-khoi-nghia-luong-long-178 | yes | established | remove unsupported "giết thái thú/xưng đế Cừu Lâm"; range to 181 | high |
| vn-khoi-nghia-ly-truong-nhan-468 | yes | established | fix summary (Thứ sử not emperor; not killed 471; Vạn Xuân claim unverified) | high |
| vn-tieu-dien-...-502 | yes | established | marginal VN relevance (Chinese succession) | high |
| vn-khoi-nghia-ly-bi-542 | yes | established | summary conflates Triệu Quang Phục's 545–550 war; rewrite | high |
| vn-chien-tranh-tuy-van-xuan-602 | yes | established | minor: conquest framing; optional end 603 | high |
| vn-duong-...-605 | yes | established | fix "Dương Kiên"→Dương Quảng/Lưu Phương; fix 3 quận names; type→military_campaign | high |
| vn-giao-chau-...-679 | yes | established | event-focused summary rewrite | high |
| vn-khoi-nghia-ly-tu-tien-687 | yes | established | enrich summary (Đinh Kiến siege; tax trigger) | high |
| vn-khoi-nghia-mai-hac-de-713 | yes | established | **year 713→722** (Khai Nguyên 10) | high |
| vn-duong-tu-huc-...-723 | yes | uncertain (or established if OJT 杨思勗传 confirmed) | malformed record; retitle/redate 722; type→military_campaign; possible merge | medium |
| vn-khoi-nghia-phung-hung-776 | yes | **traditional** | **year 776→791**; leader only in VN chronicles | high |
| vn-quan-duong-...-791 | yes | established | rewrite boilerplate; clarify vs Phùng Hưng event | medium-high |
| vn-duong-thanh-...-820 | yes | established | uprising began **819**; type battle→revolt; rewrite summary | high |
| vn-an-nam-...-866 | yes | established | type military_campaign→political_change; rewrite summary | high |
| vn-khuc-thua-du-905 | yes | established | optional 907 formalization note | high |
| vn-ngo-quyen-938 | yes | established | none needed | high |
| vn-ngo-quyen-xung-vuong-...-939 | yes | established | none needed | high |
| vn-loan-12-su-quan-944 | yes | traditional (or established for anarchy) | ĐVSKTT dates config to 966; type→political_change | medium-high |
| vn-dat-nuoc-...-967 | yes | uncertain | vague; merge candidate with Đinh unification | medium |

## Unresearched events

None — all 34 slugs were researched at identity/chronology level. Depth varied: the well-known events (Trưng Sisters, Mã Viện, Lý Bí, Ngô Quyền) rest on standard primary-source apparatus (HHS/Hou Hanshu, OJT/Jiu Tangshu, ZZTJ, ĐVSKTT via dvsktt.com/wikisource); the three "year 100" records and two boilerplate-summary records could not be fully resolved to primary passages and are marked `uncertain`.

## Cross-cutting issues for the coordinator

1. **Duplicates/conflations**: vn-han-conquest-111 ≈ vn-chien-tranh-han-nam-viet-111; vn-ly-nam-de-544 ≈ vn-ly-bon-emperor-544; vn-khoi-nghia-mai-hac-de ≈ vn-duong-tu-huc (722 suppression); vn-khoi-nghia-phung-hung ≈ vn-quan-duong-791 (same 791 events, possibly split incorrectly); vn-dat-nuoc-967 ≈ Đinh unification.
2. **Mis-era'd records**: the three "year 100 / bac-thuoc" records actually concern nhà Đinh/Đại Cồ Việt (~967–968) — likely belong to early-independent agent's scope.
3. **Boilerplate summaries** (generic "History of Vietnam" paragraph) appear in at least 4 records: vn-duong-tu-huc-723, vn-quan-duong-791, vn-duong-thanh-820, and partially others — all need rewrites.
4. **Slug/year mismatches**: vn-khoi-nghia-mai-hac-de-713 (should be 722), vn-khoi-nghia-phung-hung-776 (should be 791), vn-khoi-nghia-chu-dat-156 (should be 157), vn-an-duong-vuong-...-207 (should be -257/-208) — slugs cannot be renamed; dates must be corrected in data.
5. **Status downgrades recommended**: vn-lady-trieu-248 → traditional; vn-an-duong-vuong → traditional; vn-khoi-nghia-phung-hung → traditional; vn-loan-12-su-quan → traditional (for the "12" construct).
