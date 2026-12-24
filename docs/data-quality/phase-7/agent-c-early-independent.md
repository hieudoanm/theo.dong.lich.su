# Phase 7 — Agent C report: early-independent (Đinh → early Lê → Lý)

Agent: `early-independent` (Agent C). Scope: 25 slugs covering the Đinh
dynasty, the 979–980 succession crisis, Lê Hoàn / Tiền Lê, the founding
and early consolidation of the Lý dynasty, the Tống–Việt wars of 981 and
1075–1077, the early examination system, Quốc Tử Giám, Hội Điển, and
Lý–Champa conflicts.

## Method and source base

All 25 records were read verbatim from `packages/data/events/vietnam.yaml`
(lines noted per event). The dominant evidence base is the **Đại Việt sử
ký toàn thư (ĐVSKTT)** — a 15th-century compilation (Lê Văn Hưu, Ngô Sĩ
Liên et al.; the text accessed is the Viện KHXH 1993 Vietnamese
translation hosted at lib.dangnho.com). Per the phase-7 design, ĐVSKTT is
treated as **later historiography**, not an eyewitness account. Where
available I cross-checked against **Khâm định Việt sử Thông giám cương
mục (CMCB)**, **Việt sử lược**, **Songshi-derived scholarship**, and
institutional/academic secondary sources.

### Sources consulted (shared)

| Key | URL | Accessed? | Type |
| --- | --- | --- | --- |
| S1 ĐVSKTT Bản Kỷ 1 (Đinh, Tiền Lê 968–1009), Viện KHXH 1993 tr., lib.dangnho.com | https://lib.dangnho.com/sach/dai-viet-su-ky-toan-thu/chuong/ban-ky-toan-thu-1-nha-dinh-nha-tien-le-968-1009-2 | Yes (full text) | Primary chronicle (15th c. compilation) |
| S2 ĐVSKTT Bản Kỷ 2 (Lý 1009–1054) | https://lib.dangnho.com/sach/dai-viet-su-ky-toan-thu/chuong/ban-ky-toan-thu-2-nha-ly-1009-1054 | Yes (full text) | Primary chronicle |
| S3 ĐVSKTT Bản Kỷ 3 (Lý 1054–1138) | https://lib.dangnho.com/sach/dai-viet-su-ky-toan-thu/chuong/ban-ky-toan-thu-3-nha-ly-1054-1138 | Yes (full text, incl. translator's CMCB cross-notes) | Primary chronicle |
| S4 CMCB Chính Biên quyển IV (Nhâm Thân 1092 – Kỷ Tỵ 1149), lib.dangnho.com | https://lib.dangnho.com/sach/kham-dinh-viet-su-thong-giam-cuong-muc/chuong/chinh-bien-4 | Yes (search-result excerpt + page located) | Primary chronicle (19th c. imperial compilation) |
| S5 Tuổi Trẻ, "Kỳ tích đê sông Hồng – Kỳ 1" (2010), cites Việt sử lược for the 1077 Như Nguyệt dike order | https://tuoitre.vn/ky-tich-de-song-hong---ky-1-doi-do-va-dap-de-402349.htm | Yes (article text) | Journalism citing chronicle |
| S6 Tạp chí Quản lý nhà nước (2026), "Hệ thống di tích phòng tuyến sông Như Nguyệt…" | https://www.quanlynhanuoc.vn/2026/10/13/he-thong-di-tich-phong-tuyen-song-nhu-nguyet-trong-khang-chien-chong-tong-1075-1077-goc-nhin-lien-nganh-su-hoc-khao-co-hoc/ | Yes (article excerpt) | Government journal, scholarly |
| S7 이근명, "11세기 후반 송·베트남 사이의 전쟁과 외교 교섭" (한국외국어대학교), KCI/dbpia | https://www.kci.go.kr/kciportal/landing/article.kci?arti_id=ART001618745 | Yes (abstract/full-text excerpt via search) | Peer-reviewed Korean scholarship on Song–Lý war |
| S8 champa.one, "Angkor xâm lược Champa lần thứ 2: năm 1080" | https://champa.one/article/760 | Yes (article text) | Specialist Champa-history site (secondary; relies on inscriptions/Chinese records) |
| S9 Việt Nam Thư Quán, "Tìm hiểu cộng đồng người Chăm tại Việt Nam", chương 5 | https://vietnamthuquan.eu/TacPham/tim-hieu-cong-dong-nguoi-cham-tai-viet-nam-9620/chuong-5 | Yes (article text) | Reference compilation (secondary) |
| S10 vi.wikipedia.org articles (Chiêm Thành, Chế Ma Na, Lý Thường Kiệt, Kinh tế Đại Việt thời Lý, etc.) | various | Yes (via search results) | Discovery only — not verification |
| S11 Britannica "Vietnam" history overview | https://www.britannica.com/place/Vietnam | Not opened this phase | Reference — discovery only |

**Cross-cutting chronological caveat.** Every ĐVSKTT/CMCB date below is a
**lunar-calendar** date in a 15th-century compilation. The dataset records
`calendar: gregorian`. Where a month is given, it is the lunar month; the
Gregorian equivalent is usually ~1 month later. I flag each case
individually rather than applying a blanket conversion.

---

## Event 1 — vn-dai-co-viet-968

**Original record (verbatim):**
- title: `Đại Cồ Việt được thành lập`
- era: `ngo-dinh-le`; type: `political_change`; historical_status: `established`
- date: year 968, month 12, precision month, certainty approximate, calendar gregorian, display `tháng 12 năm 968`
- summary: `Năm 968, sau khi Đinh Bộ Lĩnh thống nhất các sứ quân, nhà nước Đại Cồ Việt chính thức ra đời với kinh đô Hoa Lư, mở đầu triều đại nhà Đinh.`
- tags: `politics`; citation: src-britannica-com-001; wiki: Đinh_dynasty; difficulty 5

**Sources consulted:** S1 (accessed — ĐVSKTT BK1 entry for Mậu Thìn 968: *"Vua lên ngôi, đặt quốc hiệu là Đại Cồ Việt, dời Kinh ấp về động Hoa Lư, bắt đầu dựng đô mới, đắp thành đào hào, xây cung điện, đặt triều nghi. Bầy tôi dâng tôn hiệu là Đại Thắng Minh Hoàng Đế"*); S11 (discovered only); S10 vi.wiki Đinh dynasty (discovery).

**Claim-level assessment:**
- Identity: correct — founding of Đại Cồ Việt under Đinh Bộ Lĩnh, 968.
- Chronology: year 968 is solid (ĐVSKTT + all secondary sources). **Month 12 has no basis** — ĐVSKTT records only the year. Recommend precision `year`, certainty `established`.
- Summary: accurate; "thống nhất các sứ quân" matches ĐVSKTT ("dẹp yên các sứ quân, tự lập làm đế"). Note ĐVSKTT dates unification prose-style to 967–968; the formal proclamation is 968.
- Type: `political_change` correct.
- historical_status: `established` — appropriate for a chronicle-attested dynastic founding (not merely legendary).

**Proposed changes:**
- date: `start.year 968` only; `precision: year`; `certainty: established`; `display: năm 968`
- Add citation to ĐVSKTT (BK1, Mậu Thìn 968 entry) as primary chronicle.
- No title/summary/type change needed.

**Status recommendation:** established. Confidence: high.

---

## Event 2 — vn-hoa-lu-capital-968

**Original record (verbatim):**
- title: `Hoa Lư trở thành kinh đô`
- type: `cultural_event`; historical_status: `established`
- date: year 968, month 11, precision month, certainty approximate, display `tháng 11 năm 968`
- summary: `Năm 968, Đinh Bộ Lĩnh chọn Hoa Lư làm kinh đô của nước Đại Cồ Việt — kinh đô đầu tiên của nhà nước độc lập sau hơn một thiên niên kỷ Bắc thuộc.`
- tags: `culture`; citation: Britannica; wiki: Hoa_Lư; difficulty 5

**Sources consulted:** S1 (accessed — same 968 passage: "dời Kinh ấp về động Hoa Lư, bắt đầu dựng đô mới, đắp thành đào hào…"; earlier passage notes he first wanted Đàm thôn but chose Hoa Lư for defensibility). S10 (Hoa Lư article — discovery).

**Claim-level assessment:**
- Identity/chronology: same passage as event 1 — **968, year precision only**. Month 11 unsupported.
- Summary: accurate; "kinh đô đầu tiên… sau Bắc thuộc" is standard historiography (though "hơn một thiên niên kỷ" ≈ 1000 years is loose — Bắc thuộc ended 938, so ~30 years after Ngô, ~1000+ years counting from Hồng Bàng/Âu Lạc; acceptable as rhetorical).
- Type: `cultural_event` is questionable — a capital/seat-of-government move is `political_change` (as used for vn-thang-long-1010). Recommend `political_change`.
- historical_status: `established`.

**Proposed changes:**
- date: `precision: year`; `certainty: established`; `display: năm 968`
- type: `political_change`; tags: `politics`
- Add ĐVSKTT citation.

**Status recommendation:** established. Confidence: high.

---

## Event 3 — vn-nha-dinh-ket-thuc-truyen-duoc-den-doi-thu-hai-tri-vi-12-968

**Original record (verbatim):**
- title: `Nhà Đinh kết thúc, truyền được đến đời thứ hai, trị vì 12 năm (968-980)`
- type: `political_change`; historical_status: `established`
- date: year 968, month 1, display `tháng 1 năm 968`
- summary: `Nước Việt Nam, với đường bờ biển dài, vùng nội địa nhiều dãy núi hiểm trở cùng hai vùng đồng bằng châu thổ lớn, đã trở thành cái nôi của nhiều nền văn hóa xuyên suốt chiều dài lịch sử. Vị trí địa chiến lược tại khu vực Đông Nam Á đã biến nơi đây thành ngã tư giao thương và tâm điểm của các cuộc xung đột, góp phần tạo nên một quá khứ đầy biến động và phức tạp.`
- tags: `politics`; citation: src-vi-wikipedia-org-005 (Lịch sử Việt Nam); wiki: History_of_Vietnam

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: "triều Đinh, hai vua, bắt đầu từ năm Mậu Thìn, chấm dứt vào năm Canh Thìn [968-980]"; Tiên Hoàng "ở ngôi 12 năm [968-979]"; Phế Đế Toàn "ở ngôi 8 tháng").

**Claim-level assessment:**
- Identity: the title encodes two facts — the Đinh dynasty's end (980, when Lê Hoàn usurped) and Tiên Hoàng's 12-year reign (968–979 lunar). As an "event" this is a **dynastic span, not a datable occurrence**; marginal as an event.
- Date: `968-01` is arbitrary — founding year only; no month basis.
- Summary: **completely unrelated boilerplate** about Vietnam's geography — a data-quality defect (likely an auto-generated placeholder).
- Type/status: `political_change`/`established` mechanically OK for a dynasty record, but see marginality note.

**Proposed changes:**
- title: `Nhà Đinh: hai đời vua, 968–980 (Đinh Bộ Lĩnh, Đinh Toàn)`
- summary: `Nhà Đinh trị vì Đại Cồ Việt từ 968 đến 980: Đinh Bộ Lĩnh (Tiên Hoàng) trị vì 12 năm (968–979 âm lịch) sau khi dẹp loạn 12 sứ quân; con thứ Đinh Toàn nối ngôi được 8 tháng thì bị Lê Hoàn phế truất. Toàn bộ niên đại theo Đại Việt sử ký toàn thư là âm lịch.`
- date: precision `year`; consider `start.year 968`, `end.year 980` if the schema supports ranges — otherwise keep single start and rely on summary.
- Flag to coordinator: candidate for reclassification as dynasty-span record or merge with vn-dai-co-viet-968; do not delete slug.

**Status recommendation:** established (dynasty span is chronicle-attested). Confidence: high on facts; the event-form is questionable.

---

## Event 4 — vn-dinh-bo-linh-cho-duc-thai-binh-hung-bao-dong-tien-dau-t-970

**Original record (verbatim):**
- title: `Đinh Bộ Lĩnh cho đúc Thái Bình hưng bảo, đồng tiền đầu tiên của Việt Nam`
- type: `scientific_event`; historical_status: `established`
- date: year 970, month 1, display `tháng 1 năm 970`
- summary: `Đinh Tiên Hoàng (chữ Hán: 丁先皇; 22 tháng 3 năm 924 – tháng 10 năm 979), tên húy là Đinh Bộ Lĩnh (丁部領)), là vị hoàng đế sáng lập triều đại nhà Đinh, nước Đại Cồ Việt trong lịch sử Việt Nam. Ông là người có công đánh dẹp loạn 12 sứ quân, thống nhất giang sơn và trở thành hoàng đế đầu tiên của Việt Nam sau thời Bắc thuộc.`
- tags: `technology`; citation: src-vi-wikipedia-org-004; wiki: Đinh_Bộ_Lĩnh

**Sources consulted:** S1 (accessed — ĐVSKTT Canh Ngọ 970 entry: "Mùa xuân, tháng giêng, đặt niên hiệu… Sai sứ sang nhà Tống giao hảo"; ĐVSKTT does **not** mention coin minting in the 970 entry; the chronicle's next coin entry is đúc tiền Thiên Phúc Bảo in 984). S10 vi.wiki Đinh Bộ Lĩnh (discovery — commonly states Thái Bình Hưng Bảo minted 970).

**Claim-level assessment:**
- Identity: the coin **Thái Bình Hưng Bảo** is attested archaeologically and in later historiography as the first Vietnamese coin series, conventionally dated to 970 (era name Thái Bình began 970). Reasonable.
- Chronology: year 970 supported by convention/era-name dating; month 1 unsupported.
- Summary: **does not describe the event at all** — it is a biography of Đinh Bộ Lĩnh (auto-generated placeholder). Defect.
- Type: `scientific_event` is wrong — coinage is `economic_event` (or `political_change`). Tags `technology` → `economy`.
- historical_status: `established` is defensible (coin specimens exist), though the exact minting year rests on era-name inference → could argue `traditional`; I'd keep `established` for the coin type existing, `uncertain` for exact year 970? Recommend `established` with note.

**Proposed changes:**
- title: `Đinh Tiên Hoàng cho đúc tiền Thái Bình Hưng Bảo` (keep, minor)
- summary: `Năm 970, sau khi đặt niên hiệu Thái Bình, triều Đinh cho đúc đồng tiền Thái Bình Hưng Bảo — được xem là loại tiền đồng đầu tiên của nhà nước Đại Cồ Việt.`
- type: `economic_event`; tags: `economy`
- date: precision `year`; display `năm 970`; certainty `approximate` (era-name inference).

**Status recommendation:** established (event); note dating is conventional. Confidence: medium-high.

---

## Event 5 — vn-le-hoan-980

**Original record (verbatim):**
- title: `Lê Hoàn đánh lui quân Tống`
- type: `military_campaign`; historical_status: `established`
- date: year 980, month 1, display `tháng 1 năm 980`
- summary: `Năm 980, trước cuộc xâm lược của nhà Tống, Lê Hoàn được suy tôn lên ngôi vua nhà Tiền Lê; ông tổ chức kháng chiến, đánh bại quân Tống trên sông Bạch Đằng năm 981.`
- tags: `war`; citation: Britannica; wiki: Lê_Hoàn

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: Song court learned of Đinh Toàn's murder and moved to invade; "Mùa thu… Thái hậu… mời lên ngôi Hoàng đế. Từ đó Hoàn lên ngôi Hoàng đế, đổi niên hiệu là Thiên Phúc năm đầu [980]"; Song's invasion army set out "tháng 8" lunar 980; the actual fighting is recorded under Tân Tỵ 981). 

**Claim-level assessment:**
- Identity: the 980 event per the chronicle is **Lê Hoàn's usurpation/enthronement**, not a battle. The Song defeat belongs to 981 (covered by vn-chien-tranh-tong-viet-981).
- Chronology: enthronement in lunar 980 (autumn, around months 8–10 per narrative order); "tháng 1 năm 980" has no basis.
- Summary: mixes accession (980) with the 981 victory — acceptable as narrative but the title overstates: nothing was "đánh lui" in 980 itself (Song troops were still mustering).
- Type: `military_campaign` → recommend `dynastic_transition` (usurpation).

**Proposed changes:**
- title: `Lê Hoàn lên ngôi hoàng đế, lập nhà Tiền Lê`
- summary: `Cuối năm 980 (âm lịch), trước tin quân Tống sắp sang xâm lược, tướng Lê Hoàn được quần thần và thái hậu nhà Đinh suy tôn lên ngôi hoàng đế, giáng Đinh Toàn làm Vệ Vương, lập niên hiệu Thiên Phúc — mở đầu nhà Tiền Lê. Cuộc kháng chiến chống Tống diễn ra năm 981.`
- type: `dynastic_transition`; tags: `politics`, `war`
- date: precision `year`; display `năm 980`; certainty `established` (lunar year).

**Status recommendation:** established. Confidence: high.

---

## Event 6 — vn-chien-tranh-tong-viet-981

**Original record (verbatim):**
- title: `Chiến tranh Tống–Việt lần thứ nhất`
- type: `military_campaign`; historical_status: `established`
- date: year 981, month 1, display `tháng 1 năm 981`
- summary: `Chiến tranh Tống–Việt lần thứ nhất là một cuộc chiến tranh giữa Nhà Tống thời Tống Thái Tông và Đại Cồ Việt thời Lê Đại Hành diễn ra từ tháng 1 đến tháng 4 năm 981 trên lãnh thổ Đại Cồ Việt. Kết quả, Đại Cồ Việt đã đánh bại quân đội nhà Tống. Sau cuộc chiến này, vào năm 986, Hoàng đế Đại Tống công nhận nhà Tiền Lê và ban chế phong cho Lê Đại Hành.`
- tags: `war`; citation: src-vi-wikipedia-org-004; wiki: Song–Đại_Cồ_Việt_war

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: Song appointed Hầu Nhân Bảo et al. in lunar month 7/980; army set out month 8/980; under Tân Tỵ 981: "Mùa xuân, tháng 2" Song detachments reached Lạng Sơn, Tây Kết, sông Bạch Đằng; Lê Hoàn ambushed and killed Hầu Nhân Bảo; "Từ đó trong nước rất yên"). S7 (Korean scholarship — discusses the war generally; accessed abstract).

**Claim-level assessment:**
- Identity: correct — first Tống–(Đại) Cồ Việt war, 981.
- Chronology: Song forces crossed in lunar late 980; fighting concentrated lunar spring 981 (month 2). Display "tháng 1 năm 981" is imprecise — recommend year precision or `tháng 2 năm 981 (âm lịch)` → Gregorian ~Mar/Apr 981.
- Summary: broadly accurate; "986 công nhận" — ĐVSKTT records Song bestowing extra titles ("Đặc tiến") in 986 lunar (Bính Tuất), consistent.
- Type/status: fine.

**Proposed changes:**
- date: `display: năm 981` (year precision) or lunar-month note.
- summary: minor — clarify that Song's invasion fleet/army mustered from lunar month 8/980 and the decisive fighting (Bạch Đằng/Chi Lăng area) occurred lunar spring 981; all lunar dates.
- Keep `military_campaign`, `established`.

**Status recommendation:** established. Confidence: high.

---

## Event 7 — vn-quan-tong-nhan-co-hoi-dem-quan-sang-muon-cuop-nuoc-981

**Original record (verbatim):**
- title: `Quân Tống nhân cơ hội đem quân sang muốn cướp nước`
- type: `military_campaign`; historical_status: `established`
- date: year 981, month 2, display `tháng 2 năm 981`
- summary: `Năm 981, quân Tống nhân cơ hội đem quân sang muốn cướp nước.`
- tags: `war`; citation: src-vi-wikipedia-org-005; wiki: 981

**Sources consulted:** S1 (same war narrative as event 6); S10 (981 article — discovery).

**Claim-level assessment:**
- Identity: this is the **same Song–Đại Cồ Việt war** as vn-chien-tranh-tong-viet-981, sliced differently (Song-side framing). Duplicate/overlapping event.
- Summary: tautological placeholder ("quân Tống… muốn cướp nước") — adds no information.
- Date 981-02 lunar roughly matches the main fighting month but is redundant.

**Proposed changes:**
- Recommend coordinator **merge into vn-chien-tranh-tong-viet-981** or re-scope this slug to a distinct sub-event (e.g., "quân Tống vượt biên giới đầu năm 981 âm lịch" / the Bạch Đằng engagement specifically). If kept: title → `Quân Tống vượt biên giới xâm lược Đại Cồ Việt (981)`; summary must name actors, routes (Lạng Sơn, Tây Kết, Bạch Đằng), and outcome.
- Do not delete slug per instructions.

**Status recommendation:** established as history, but flag as probable duplicate — needs coordinator decision. Confidence: high on duplication.

---

## Event 8 — vn-dinh-lien-qua-tuc-gian-nen-giet-chet-hang-lang-vao-mua-979

**Original record (verbatim):**
- title: `Đinh Liễn quá tức giận nên giết chết Hạng Lang vào mùa xuân năm 979`
- type: `political_change`; historical_status: `established`
- date: year 979, month 3, display `tháng 3 năm 979`
- summary: `Mùa xuân (tiếng Anh: spring) là một trong bốn mùa…` (Wikipedia "Spring (season)" boilerplate)
- tags: `politics`; citation: src-vi-wikipedia-org-005; wiki: Spring_(season)

**Sources consulted:** S1 (accessed — ĐVSKTT BK1, Kỷ Mão 979: "Mùa xuân, Nam Việt Vương Liệt giết hoàng thái tử Hạng Lang… Liễn vì vậy bất bình, sai người ngầm giết đi"; Ngô Sĩ Liên's commentary discusses primogeniture).

**Claim-level assessment:**
- Identity: correct per ĐVSKTT — Đinh Liễn (a.k.a. Liệt in the chronicle text) had crown prince Hạng Lang secretly killed in spring 979 lunar, out of resentment at being passed over.
- Chronology: ĐVSKTT says only "mùa xuân" of lunar 979 — **no month**. "tháng 3" unsupported → year precision or "mùa xuân 979 (âm lịch)".
- Summary: total boilerplate defect — must be rewritten.
- Type/status: `political_change`/`established` acceptable (chronicle-attested regicide), though it is a court intrigue detail — marginal as standalone event; flag.
- Note: ĐVSKTT calls him "Liệt"; modern name "Liễn" (Đinh Liễn/Đinh Khuông Liễn). Same person.

**Proposed changes:**
- summary: `Mùa xuân năm 979 (âm lịch), Nam Việt Vương Đinh Liễn — con trưởng bị phụ vương lập em út Hạng Lang làm thái tử — sai người ngầm giết Hạng Lang, mầm họa tranh ngôi trong hoàng thất.`
- date: precision `year` (or keep month with `display: mùa xuân năm 979 (âm lịch)`); certainty `approximate`.
- Flag marginality: succession-detail event.

**Status recommendation:** established per chronicle; traditional elements possible (the motive is the chronicler's gloss). Confidence: medium-high.

---

## Event 9 — vn-dinh-bo-linh-cung-con-trai-bi-sat-hai-979

**Original record (verbatim):**
- title: `Đinh Bộ Lĩnh cùng con trai bị sát hại`
- type: `political_change`; historical_status: `established`
- date: year 979, month 1, display `tháng 1 năm 979`
- summary: biography boilerplate of Đinh Bộ Lĩnh (same as event 4)
- tags: `politics`; citation: src-vi-wikipedia-org-004; wiki: Đinh_Bộ_Lĩnh

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: "Mùa đông, tháng mười, Chi hậu nội nhân Đỗ Thích giết vua ở sân cung… Thích bèn giết chết, lại giết luôn cả Nam Việt Vương Liễn"; this is Kỷ Mão **979** lunar, winter month 10).

**Claim-level assessment:**
- Identity: correct — Đỗ Thích assassinated Đinh Bộ Lĩnh and his eldest son Đinh Liễn in lunar month 10/979 (≈ Dec 979–Jan 980 Gregorian). **Hạng Lang was already dead** (killed earlier that spring), so "con trai" here = Liễn.
- Chronology: record says "tháng 1 năm 979" — **wrong**. Lunar 10/979 corresponds roughly to late 979/early 980 Gregorian. Recommend `year 979` with lunar note, or precision year + certainty approximate. Do NOT silently convert.
- Summary: placeholder defect — rewrite.
- Type/status: OK.

**Proposed changes:**
- title: `Đỗ Thích sát hại Đinh Bộ Lĩnh và con trai Đinh Liễn`
- summary: `Mùa đông, tháng 10 năm 979 (âm lịch), chi hậu nội nhân Đỗ Thích thừa lúc vua ăn yến say rượu giết Đinh Bộ Lĩnh tại sân cung, rồi giết luôn Nam Việt Vương Đinh Liễn. Vệ Vương Đinh Toàn (con thứ) lên ngôi được 8 tháng thì bị Lê Hoàn phế truất.`
- date: `display: tháng 10 năm 979 (âm lịch)`; keep year 979; certainty `approximate`; note lunar basis.

**Status recommendation:** established. Confidence: high.

---

## Event 10 — vn-sang-nam-1005-le-hoan-mat-cac-con-tranh-ngoi-trong-nuoc-1005

**Original record (verbatim):
- title: `Lê Hoàn qua đời, các con tranh ngôi` (slug text "sang nam" appears garbled vs title)
- type: `dynastic_transition`; historical_status: `established`
- date: year 1005, month 1, display `tháng 1 năm 1005`
- summary: biography boilerplate of Lê Đại Hành
- tags: `politics`; citation: src-vi-wikipedia-org-005; wiki: 1005

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: Ất Tỵ, Thiên Phúc năm thứ 12 [1005], "Mùa xuân, tháng 3… vua băng ở điện Trường Xuân"; then "vua cùng hai vương Đông Thành, Trung Quốc và em cùng mẹ là Khai Minh Vương tranh nhau lên ngôi, giằng co 8 tháng… Mùa đông, tháng 10, Đông Thành Vương thua chạy vào đất Cử Long… bị người châu Thạch Hà giết ở cửa biển Cơ La… Vua [Long Việt] lên ngôi được 3 ngày thì bị Long Đĩnh giết").

**Claim-level assessment:**
- Identity: correct — Lê Đại Hành died lunar spring month 3/1005 (≈ Apr 1005); a succession struggle among his sons followed.
- Chronology: "tháng 1 năm 1005" unsupported → lunar month 3/1005; recommend lunar note or year precision.
- Summary: boilerplate defect; also "các con tranh ngôi" is accurate (three+ princes contended ~8 months).
- Type/status: fine.

**Proposed changes:**
- title: `Lê Đại Hành băng, các hoàng tử tranh ngôi (1005)`
- summary: `Mùa xuân tháng 3 năm 1005 (âm lịch), Lê Đại Hành băng hà. Các hoàng tử Long Việt, Long Đĩnh, Đông Thành Vương và Trung Quốc Vương giằng co ngôi vị gần 8 tháng; Đông Thành Vương chạy vào Cử Long rồi bị giết ở cửa biển Cơ La. Cuối cùng Long Việt lên ngôi nhưng chỉ được 3 ngày.`
- date: `display: tháng 3 năm 1005 (âm lịch)`; certainty approximate.

**Status recommendation:** established. Confidence: high.

---

## Event 11 — vn-le-long-dinh-giet-anh-la-trung-tong-gianh-duoc-ngoi-vua-1006

**Original record (verbatim):**
- title: `Lê Long Đĩnh giết anh là Trung Tông giành được ngôi vua`
- type: `political_change`; historical_status: `established`
- date: year 1006, precision year, certainty established, display `năm 1006`
- summary: `Lê Long Đĩnh (… 15 tháng 11 năm 986 – 19 tháng 11 năm 1009) còn có tên gọi khác là: Lê Ngọa Triều là vị hoàng đế thứ 3 cũng là vị hoàng đế cuối cùng của nhà Tiền Lê… Ông lên ngôi sau khi ám sát người anh trai là Lê Trung Tông để giành ngôi.`
- tags: `politics`; citation: src-vi-wikipedia-org-005; wiki: 1006

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: Trung Tông (Long Việt) "Lên ngôi được 3 ngày thì bị em cùng mẹ là Long Đĩnh giết"; Ngô Sĩ Liên cites an alternate "Sách Dã sử" version in which Trung Tông spared Long Đĩnh and was later assassinated by hired killers — the chronicler disputes both versions).

**Claim-level assessment:**
- Identity: correct per main ĐVSKTT narrative — Long Đĩnh killed his brother Long Việt (posthumously Trung Tông) after a 3-day reign and took the throne (niên hiệu Ngọa Triều).
- Chronology: per ĐVSKTT this falls in lunar month 10/1005 (winter, right after the 8-month struggle) — i.e., **lunar 1005**, roughly Dec 1005–Jan 1006 Gregorian. Year 1006 is defensible in Gregorian terms but the lunar placement is 1005; flag the ambiguity.
- Summary: contains biographical dates (986–1009) that are conventional; "thứ 3 và cuối cùng" is correct for Tiền Lê. "ám sát" vs "giết" — ĐVSKTT says "giết"; the Dã sử variant has night-assassins. Keep `disputed` note on details.
- Type: `dynastic_transition` arguably better than `political_change`.
- historical_status: the killing is chronicle-attested but details disputed → `established` for the succession fact, note internal dispute.

**Proposed changes:**
- title: `Lê Long Đĩnh giết anh Long Việt (Trung Tông), lên ngôi Ngọa Triều`
- summary: `Cuối năm 1005 (âm lịch), sau cuộc tranh ngôi kéo dài 8 tháng, Long Việt (về sau truy tôn Trung Tông) lên ngôi được 3 ngày thì bị em cùng mẹ là Lê Long Đĩnh giết; Long Đĩnh tự lập làm vua, tức Ngọa Triều — vị vua cuối nhà Tiền Lê. Đại Việt sử ký toàn thư ghi cả một dị bản khác trong Sách Dã sử.`
- type: `dynastic_transition`
- date: keep `year` precision; consider 1005 vs 1006 note — recommend `display: cuối năm 1005 (âm lịch)` with certainty `approximate`, since lunar 10/1005 straddles the Gregorian boundary.

**Status recommendation:** established (event), details disputed. Confidence: medium-high.

---

## Event 12 — vn-ly-cong-uan-1009

**Original record (verbatim):**
- title: `Lý Công Uẩn sáng lập nhà Lý`
- type: `political_change`; historical_status: `established`
- date: year 1009, month 11, display `tháng 11 năm 1009`
- summary: `Lý Công Uẩn lên ngôi và thành lập triều đại nhà Lý sau biến động triều chính.`
- tags: `politics`; citation: Britannica; wiki: Lý_Thái_Tổ

**Sources consulted:** S1 (accessed — ĐVSKTT BK1: "Khi Ngọa Triều băng, tự lập làm vua, đóng đô ở thành Thăng Long… đổi niên hiệu là Thuận Thiên"; Ngọa Triều reigned 4 years, died 1009 per header "986-1009"). S2 (accessed — ĐVSKTT BK2: "Khi Ngọa Triều băng, bèn lên ngôi hoàng đế, đổi niên hiệu là Thuận Thiên, đại xá thiên hạ"; Thái Tổ bio: "ở ngôi 18 năm [1010-1028]").

**Claim-level assessment:**
- Identity: correct — accession of Lý Công Uẩn (Lý Thái Tổ) after Long Đĩnh's death, founding the Lý dynasty.
- Chronology: year 1009 correct per both chronicles (lunar Kỷ Dậu 1009; Thuận Thiên 1 = 1010). **Month 11 unsupported** — recommend year precision.
- Summary: accurate but thin; could note peaceful transition (no battle) and capital initially Thăng Long.
- Type/status: fine.

**Proposed changes:**
- date: `precision: year`; `display: năm 1009`; certainty `established`.
- summary (optional improvement): `Cuối năm 1009 (âm lịch), sau khi Ngọa Triều Lê Long Đĩnh băng hà, Lý Công Uẩn — Điện tiền chỉ huy sứ xuất thân từ công thần nhà Tiền Lê — được suy tôn lên ngôi, đổi niên hiệu Thuận Thiên, mở đầu nhà Lý.`
- Add ĐVSKTT citations (BK1 tail + BK2 head).

**Status recommendation:** established. Confidence: high.

---

## Event 13 — vn-thang-long-1010

**Original record (verbatim):**
- title: `Thăng Long trở thành kinh đô`
- type: `political_change`; historical_status: `established`
- date: year 1010, month 7, display `tháng 7 năm 1010`
- summary: `Năm 1010, vua Lý Công Uẩn dời đô từ Hoa Lư về Thăng Long (nay là Hà Nội), mở đầu thời kỳ phát triển thịnh trị của Đại Việt.`
- tags: `politics`; citation: Britannica; wiki: Hanoi

**Sources consulted:** S2 (accessed — ĐVSKTT BK2, Canh Tuất Thuận Thiên 1 [1010]: "Mùa thu, tháng 7, vua từ thành Hoa Lư, dời đô ra kinh phủ ở thành Đại La… nhân đó đổi tên thành gọi là thành Thăng Long. Đổi châu Cổ Pháp gọi là phủ Thiên Đức, thành Hoa Lư gọi là phủ Trường Yên…"; preceded by the famous self-written edict on moving the capital).

**Claim-level assessment:**
- Identity/chronology: correct — lunar month 7/1010 (≈ Aug 1010 Gregorian). Record's `calendar: gregorian` + "tháng 7" is a lunar month mislabeled; recommend display `tháng 7 năm 1010 (âm lịch)` or convert to August.
- Summary: accurate; "Đại Việt" anachronism check — in 1010 the state was still **Đại Cồ Việt** (Đại Việt name dates from 1054). The summary says "phát triển thịnh trị của Đại Việt" — mild anachronism; recommend "của nước Đại Cồ Việt" or neutral phrasing.
- Type/status: fine.

**Proposed changes:**
- summary: `Mùa thu tháng 7 năm 1010 (âm lịch), Lý Công Uẩn ban chiếu dời đô từ Hoa Lư về thành Đại La, đổi tên là Thăng Long — quyết định được ca ngợi trong chiếu thư do chính vua viết.`
- date display: `tháng 7 năm 1010 (âm lịch)`; note calendar basis.

**Status recommendation:** established. Confidence: high.

---

## Event 14 — vn-ly-thanh-tong-1054

**Original record (verbatim):
- title: `Đổi quốc hiệu thành Đại Việt`
- type: `political_change`; historical_status: `established`
- date: year 1054, month 10, certainty `established`, display `tháng 10 năm 1054`
- summary: `Năm 1054, Lý Thánh Tông đổi quốc hiệu từ Đại Cồ Việt sang Đại Việt, mở đầu giai đoạn phát triển lâu dài của triều Lý.`
- tags: `politics`; citation: Britannica; wiki: Lý_Thánh_Tông

**Sources consulted:** S2 (accessed — ĐVSKTT BK2 tail, Giáp Ngọ Sùng Hưng Đại Bảo 6 [1054]: "Mùa đông, tháng 10, ngày mồng một, vua [Thái Tông] băng… Thái tử lên ngôi… Đổi niên hiệu là Long Thụy Thái Bình năm thứ 1. Truy tôn… Thái Tổ… Đặt quốc hiệu là Đại Việt.").

**Claim-level assessment:**
- Identity: correct but incomplete — the đổi quốc hiệu is recorded at the **accession of Lý Thái Tông** (Nhật Tôn), immediately after Thánh Tông's death lunar month 10/1054 (≈ Nov 1054 Gregorian). Attributing it simply to "Lý Thánh Tông" is conventional shorthand; the decree was issued under the new reign.
- Chronology: lunar month 10/1054; display month OK if labeled lunar.
- Summary: acceptable; "mở đầu giai đoạn phát triển lâu dài" fine.
- Status: `established` — chronicle-attested, and Đại Việt name thereafter is consistent across sources.

**Proposed changes:**
- summary: `Mùa đông tháng 10 năm 1054 (âm lịch), sau khi Lý Thánh Tông băng hà, thái tử Nhật Tôn lên ngôi (Lý Thái Tông) và đặt quốc hiệu Đại Việt, thay Đại Cồ Việt — quốc hiệu dùng đến cuối triều Lý.`
- date display: `tháng 10 năm 1054 (âm lịch)`.

**Status recommendation:** established. Confidence: high.

---

## Event 15 — vn-khoa-thi-dau-tien-duoc-mo-vao-nam-1075-va-trang-nguyen-1075

**Original record (verbatim):**
- title: `Khoa thi đầu tiên được mở vào năm 1075, và Trạng nguyên đầu tiên là Lê Văn Thịnh`
- type: `cultural_event`; historical_status: `established`
- date: year 1075, month 3, display `tháng 3 năm 1075`
- summary: `Lê Văn Thịnh (chữ Hán: 黎文盛; 1038–1096) là người đỗ đầu trong khoa thi đầu tiên của Nho học Việt Nam, được bổ làm quan, dần trải đến chức Thái sư triều Lý. Năm 1084, ông thành công trong việc bàn nghị về việc cương giới với quan nhà Tống, khiến nước này phải trả lại 6 huyện 3 động thuộc châu Quảng Nguyên cho An Nam.`
- tags: `culture`; citation: src-vi-wikipedia-org-005; wiki: 1075

**Sources consulted:** S3 (accessed — ĐVSKTT BK3, Ất Mão Thái Ninh 4 [1075]: "Mùa xuân, tháng 2, xuống chiếu tuyển Minh kinh bác học và thi Nho học tam trường. Lê Văn Thịnh trúng tuyển, cho vào hầu vua học"; Giáp Thân 1084: Lê Văn Thịnh negotiates border with Song, "Nhà Tống trả lại cho ta 6 huyện 3 động"); ĐVSKTT Đinh Tỵ 1077 "thi lại viện" noted.

**Claim-level assessment:**
- Identity: correct — 1075 examination under Lý Nhân Tông is conventionally the first Vietnamese civil-service exam; Lê Văn Thịnh is conventionally the first "trạng nguyên".
- Chronology: ĐVSKTT places the exam edict in **lunar month 2/1075** (≈ Mar–Apr 1075), not month 3. Recommend lunar note.
- Summary: the 1084 cương giới detail matches ĐVSKTT (Giáp Thân 1084 entry). The "trạng nguyên"/"đỗ đầu" phrasing is **later tradition** — ĐVSKTT only says "trúng tuyển, cho vào hầu vua học". Flag as traditional embellishment, not error.
- Type: `cultural_event` acceptable (could be `political_change`); fine.

**Proposed changes:**
- date: `display: tháng 2 năm 1075 (âm lịch)`; certainty approximate.
- summary: prepend exam description; keep biography but mark "trạng nguyên đầu tiên" as conventional/traditional attribution.
- Status: `established` for exam + candidate; note trạng-nguyên title is traditional.

**Status recommendation:** established (with traditional note). Confidence: high.

---

## Event 16 — vn-chien-tranh-tong-viet-1075

**Original record (verbatim):**
- title: `Chiến tranh Tống–Việt lần thứ hai`
- type: `military_campaign`; historical_status: `established`
- date: year 1075, month 1, display `tháng 1 năm 1075`
- summary: `Chiến tranh Tống–Việt lần thứ hai diễn ra từ năm 1075 đến năm 1077 là cuộc chiến tranh giữa nhà Lý nước Đại Việt và nhà Tống của Trung Quốc. Giai đoạn đầu, trong các năm 1075-1076, tướng nhà Lý là Lý Thường Kiệt đã chủ động đánh phủ đầu sang đất Tống với 10 vạn quân, phá thành Ung Châu.`
- tags: `war`; citation: src-vi-wikipedia-org-004; wiki: Song–Đại_Việt_war

**Sources consulted:** S3 (accessed — ĐVSKTT BK3, Ất Mão 1075: Song's Vương An Thạch memorial → Song prepares; "Vua biết tin, sai Lý Thường Kiệt, Tông Đản đem hơn 10 vạn binh đi đánh. Quân thủy, quân bộ đều tiến. Thường Kiệt đánh các châu Khâm, Liêm; Đản vây châu Ưng…"; Ung Châu stormed after 40+ days, Tô Giám self-immolated). S3 translator's notes citing CMCB/Chinese sources: campaign began **winter Ất Mão (lunar month 11/1075)**, took Khâm/Liêm month 11, Ung Châu **lunar month giêng Bính Thìn (1076)**. S7 (Korean scholarship — Song entered Vietnam month 10/1076, Phu Lương river battle lunar 12/1076 ≈ Jan 1077).

**Claim-level assessment:**
- Identity: correct — Lý's preemptive war on Song, 1075–1077.
- Chronology: **contested**. ĐVSKTT compresses into 1075; Song-derived records (CMCB notes, Songshi) spread it: invasion began lunar winter 1075, Ung Châu fell lunar Jan 1076, Song counterattack 1076–1077. Record "tháng 1 năm 1075" is unsupported either way → recommend year precision `1075` for campaign start.
- Summary: "10 vạn quân" matches ĐVSKTT "hơn 10 vạn binh". "phá thành Ung Châu" correct. Range 1075–1077 consistent with conventional dating.
- Type/status: fine.

**Proposed changes:**
- date: `precision: year`; display `năm 1075`; certainty `approximate`; add note on lunar/dual-calendar dating dispute.
- summary: add that per Song-side records the fall of Ung Châu belongs to lunar early 1076 — this is the crux shared with vn-su-kien-…-1075 and vn-sang-dau-nam-1076-…-1076.

**Status recommendation:** established (war), chronology `disputed` at month level. Confidence: high on event, medium on exact dates.

---

## Event 17 — vn-su-kien-noi-bat-nhat-dien-ra-tren-dat-quang-tay-vao-cuo-1075

**Original record (verbatim):**
- title: `Lý Thường Kiệt đánh chiếm Ung Châu (Quảng Tây)`
- type: `military_campaign`; historical_status: `established`
- date: year 1075, month 2, display `tháng 2 năm 1075`
- summary: `Cuối năm 1075, trong chiến dịch chủ động tiến công nhà Tống, quân Đại Cồ Việt do Lý Thường Kiệt chỉ huy đánh chiếm thành Ung Châu ở đất Quảng Tây.`
- tags: `politics` (odd — should be `war`); citation: src-vi-wikipedia-org-005; wiki: Guangxi

**Sources consulted:** S3 (accessed — ĐVSKTT places the Ung Châu assault within the Ất Mão 1075 entry; translator's CMCB note: per Chinese records Ung Châu fell **lunar month giêng Bính Thìn = 1076**). S7 (Song-side chronology confirms Song counterattack structure).

**Claim-level assessment:**
- Identity: correct event — fall of Ung Châu to Lý Thường Kiệt.
- Chronology: **directly disputed**: ĐVSKTT narrative year 1075 vs Song/CMCB-derived lunar Jan 1076. The sibling slug vn-sang-dau-nam-1076-…-ung-chau-1076 encodes the latter.
- Summary: "quân Đại Cồ Việt" — correct for 1075–76 (Đại Việt name begins 1054! wait — Đại Việt began 1054, so by 1075 it IS Đại Việt, not Đại Cồ Việt). **Anachronism check**: in 1075 the state name was Đại Việt (since 1054). Summary saying "Đại Cồ Việt" is wrong → fix to "Đại Việt".
- Tags: `politics` → `war`.
- Type: military_campaign OK.

**Proposed changes:**
- summary: `Trong chiến dịch chủ động tiến công nhà Tống (1075–1076), quân Đại Việt do Lý Thường Kiệt chỉ huy vây hãm thành Ung Châu (Quảng Tây) hơn 40 ngày; tướng giữ thành Tô Giám tự sát, Ung Châu thất thủ. Niên đại âm lịch theo sử Tống là đầu năm 1076.`
- tags: `war`
- date: keep 1075 or align with sibling; flag dispute.

**Status recommendation:** established event; chronology disputed. Confidence: high on event, medium on year.

---

## Event 18 — vn-sang-dau-nam-1076-quan-ly-ha-thanh-ung-chau-1076

**Original record (verbatim):**
- title: `Sang đầu năm 1076, quân Lý hạ thành Ung châu`
- type: `military_campaign`; historical_status: `established`
- date: year 1076, month 2, display `tháng 2 năm 1076`
- summary: `Chiến dịch đánh Tống 1075–1076 là chiến dịch quân sự do Đại Việt phát động tấn công vào Đại Tống vào năm 1075, do tướng nhà Lý của Đại Việt là Lý Thường Kiệt chỉ huy với lực lượng 100.000 người. Chiến sự diễn ra ở 3 châu của Tống dọc theo biên giới Tống - Việt.`
- tags: `war`; citation: src-vi-wikipedia-org-005; wiki: 1076

**Sources consulted:** S3 + its CMCB-based notes (accessed — explicitly dates Ung Châu's fall to lunar month giêng 1076); S7.

**Claim-level assessment:**
- Identity: **same event as vn-su-kien-…-ung-chau-1075** under the Song/CMCB dating (lunar Jan 1076 ≈ Gregorian Feb 1076 — the record's "tháng 2 năm 1076" Gregorian is actually a reasonable conversion!).
- Summary: describes the whole campaign, not specifically the fall of Ung Châu — mismatch between title and summary.
- Type/status: fine.

**Proposed changes:**
- Coordinator decision needed: either (a) merge with vn-su-kien-…-1075 keeping one canonical record with a dating-dispute note, or (b) keep both but cross-reference and give this one the Song-side dating explicitly (`display: tháng giêng năm 1076 (âm lịch), tức khoảng tháng 2 dương lịch`).
- If kept: title `Quân Lý hạ thành Ung Châu (theo niên đại sử Tống: đầu năm 1076 âm lịch)`; summary should focus on the siege/fall, not the whole campaign.
- tags already `war` — OK.

**Status recommendation:** established event; flag as duplicate-of/variant-of vn-su-kien-…-1075. Confidence: high.

---

## Event 19 — vn-vua-ly-nhan-tong-lap-ra-quoc-tu-giam-1076

**Original record (verbatim):**
- title: `Vua Lý Nhân Tông lập ra Quốc Tử Giám`
- type: `cultural_event`; historical_status: `established`
- date: year 1076, month 3, display `tháng 3 năm 1076`
- summary: `Văn Miếu – Quốc Tử Giám là quần thể di tích đa dạng, phong phú hàng đầu của thành phố Hà Nội… trường đại học đầu tiên của Việt Nam.`
- tags: `culture`; citation: src-vi-wikipedia-org-005; wiki: 1076

**Sources consulted:** S3 (accessed — Văn Miếu built lunar autumn 1070 under Lý Thánh Tông: "Mùa thu, tháng 8, làm Văn Miếu, đắp tượng Khổng Tử…"; in the Bính Thìn 1076 entry: "Chọn quan viên văn chức, người nào biết chữ cho vào Quốc tử giám" — implying Quốc Tử Giám already operating by 1076; no explicit "lập Quốc Tử Giám" foundation statement found in ĐVSKTT).

**Claim-level assessment:**
- Identity: conventional date for Quốc Tử Giám founding is **1076 under Lý Nhân Tông** (Văn Miếu 1070 under Thánh Tông). ĐVSKTT is consistent (first explicit mention in 1076 entry) but does not narrate a foundation ceremony.
- Chronology: year 1076 conventional; month 3 unsupported → year precision.
- Summary: describes the modern site complex, not the founding act — rewrite to describe the institution.
- Status: `established` is conventional; strictly the foundation rests on later synthesis — could argue `traditional`. I'd keep `established` with note that ĐVSKTT attests operation by 1076, not a dated founding edict.

**Proposed changes:**
- summary: `Năm 1076, triều Lý Nhân Tông tổ chức Quốc Tử Giám — cơ quan giáo dục và bồi dưỡng quan lại theo mô hình Nho học, gắn với Văn Miếu lập năm 1070; được xem là trường đại học đầu tiên của Việt Nam.`
- date: precision `year`; display `năm 1076`.
- type `cultural_event` acceptable.

**Status recommendation:** established (conventional). Confidence: medium-high.

---

## Event 20 — vn-ly-nhan-tong-ra-lenh-dap-de-song-nhu-nguyet-dai-67-380-1077

**Original record (verbatim):**
- title: `Lý Nhân Tông ra lệnh đắp đê sông Như Nguyệt dài 67.380 bộ`
- type: `political_change`; historical_status: `established`
- date: year 1077, month 1, display `tháng 1 năm 1077`
- summary: biography boilerplate of Lý Nhân Tông
- tags: `politics`; citation: src-vi-wikipedia-org-005; wiki: Lý_Nhân_Tông

**Sources consulted:** S5 (accessed — Tuổi Trẻ citing **Việt sử lược**: "năm 1077, nhà Lý cho đắp đê sông Như Nguyệt – sông Cầu dài 67.380 bộ"); S10 vi.wiki "Kinh tế Đại Việt thời Lý" (same claim); S6 (scholarly context). ĐVSKTT BK3 does not contain this entry in the accessed text — the datum comes from Việt sử lược (13th c., earlier than ĐVSKTT).

**Claim-level assessment:**
- Identity: correct — post-war dike construction on the Như Nguyệt/Cầu river, ordered under Lý Nhân Tông, 1077, length 67,380 bộ.
- Chronology: year 1077 supported; month 1 unsupported → year precision. (One secondary source says "tháng 9 năm 1077" — unverified.)
- Summary: boilerplate defect — rewrite.
- Type: `political_change` — could be `economic_event`/infrastructure; keep or suggest `economic_event`? Dike-building is economic/infrastructure; I'd suggest keeping `political_change` acceptable, or `economic_event`. I'll propose `economic_event` optional.
- Status: `established` (Việt sử lược attestation).

**Proposed changes:**
- summary: `Năm 1077, sau chiến thắng chống Tống, Lý Nhân Tông ra lệnh đắp đê dọc sông Như Nguyệt (sông Cầu) dài 67.380 bộ — công trình trị thủy quy mô lớn đầu tiên của nhà Lý, ghi trong Việt sử lược.`
- date: precision `year`; display `năm 1077`.

**Status recommendation:** established. Confidence: medium-high (single chronicle lineage — Việt sử lược).

---

## Event 21 — vn-nhu-nguyet-1077

**Original record (verbatim):**
- title: `Trận sông Như Nguyệt`
- type: `battle`; historical_status: `established`
- date: year 1077, month 2, display `tháng 2 năm 1077`
- summary: `Lý Thường Kiệt chặn đứng cuộc xâm lược của nhà Tống trên sông Như Nguyệt.`
- tags: `war`; citation: Britannica; wiki: Battle_of_Như_Nguyệt_River_(1077)

**Sources consulted:** S3 (accessed — ĐVSKTT places the engagement in **Bính Thìn 1076, lunar month 3**: Song's Quách Quỳ + 9 generals + Champa + Chenla invade; Lý Thường Kiệt meets them "đến sông Như Nguyệt đánh tan được. Quân Tống chết hơn 1 nghìn người"); S7 (Korean scholarship: Song army reached Phú Lương Giang — identified with Như Nguyệt/Cầu — on lunar 21/12/1076, i.e., ~Jan 1077; Song records claim victory, Vietnamese claim victory — **outcome itself disputed in Song records**); S6 (scholarly article treating the campaign as 1075–1077).

**Claim-level assessment:**
- Identity: correct — the defensive battle on the Như Nguyệt (Cầu) river.
- Chronology: lunar dating straddles 1076/1077 — lunar Dec 1076/Jan 1077 per Song records → Gregorian early 1077, so `1077` is defensible; ĐVSKTT's internal placement (lunar 3/1076) conflicts. Month 2 unsupported → year precision or lunar note.
- Summary: accurate but thin; could note Lý Thường Kiệt's command, the flooded-river/ambush tactics, and that Song sources claim a Song victory (outcome disputed across traditions).
- Type `battle` — fine (dataset has `battle` type).
- Status: `established` for the battle's occurrence; **outcome disputed** in Song records (洪眞太子 전사 claim). Recommend keeping established + dispute note, or `disputed`? The battle happened; who won is contested. I'd keep `established` with dispute note.

**Proposed changes:**
- summary: `Đầu năm 1077 (dương lịch; âm lịch cuối 1076–đầu 1077), Lý Thường Kiệt chỉ huy quân Đại Việt chặn đứng đạo quân Tống (Quách Quỳ) trên phòng tuyến sông Như Nguyệt (sông Cầu); sử Việt ghi là thắng lợi quyết định, sử Tống ghi ngược lại — kết quả trận đánh còn tranh luận.`
- date: precision `year`; display `năm 1077`; certainty `approximate`.

**Status recommendation:** established (occurrence); outcome disputed. Confidence: medium-high.

---

## Event 22 — vn-nam-quoc-son-ha-1077

**Original record (verbatim):
- title: `Bản tuyên ngôn độc lập đầu tiên`
- type: `political_change`; historical_status: `established`
- date: year 1077, month 5, display `tháng 5 năm 1077`
- summary: `Bài thơ Nam Quốc Sơn Hà của Lý Thường Kiệt khẳng định chủ quyền của Đại Việt.`
- tags: `culture`; citation: Britannica; wiki: Lý_Thường_Kiệt

**Sources consulted:** S3 (accessed — ĐVSKTT records the poem **inside the Bính Thìn 1076 entry** as hearsay: "người đời truyền rằng Thường Kiệt làm hàng rào theo dọc sông để cố thủ. Một đêm quân sĩ chợt nghe ở trong đền Trương tướng quân có tiếng đọc to rằng: Nam quốc sơn hà…"; translator's note: the poem exists in Việt Điện U Linh, Trương tôn thần sự tích, Thiên Nam vân lục liệt truyện, Hoàng Việt thi tuyển in variants).

**Claim-level assessment:**
- Identity: correct — the poem attributed to Lý Thường Kiệt during the anti-Song war.
- Chronology: **traditional**. ĐVSKTT itself presents it as legend tied to the Như Nguyệt campaign; month 5/1077 has no basis → year precision at best; the war context is 1076–1077 lunar.
- Summary: fine but "tuyên ngôn độc lập đầu tiên" is a modern characterization — acceptable but note it's interpretive.
- Type: `political_change` — a poem is more `cultural_event`; suggest `cultural_event`.
- historical_status: the poem's attribution/composition context is **traditional** (later literary attestation + chronicle legend). Recommend `traditional` or keep `established` with explicit note. I'll recommend `traditional` for the dated composition claim.

**Proposed changes:**
- title: `Bài thơ Nam quốc sơn hà của Lý Thường Kiệt` (drop "tuyên ngôn độc lập đầu tiên" or keep as subtitle)
- summary: `Bài thơ bốn câu "Nam quốc sơn hà…" được truyền tụng là của Lý Thường Kiệt, đọc trong đêm trước trận sông Như Nguyệt trong cuộc kháng chiến chống Tống; được xem là bản tuyên ngôn độc lập sớm nhất của Việt Nam. Văn bản chỉ được ghi lại trong các sách đời sau (Việt Điện U Linh, Hoàng Việt thi tuyển…).`
- type: `cultural_event`
- date: precision `year`; display `khoảng năm 1077 (truyền thuyết)`; certainty `approximate`.
- historical_status recommendation: `traditional`.

**Status recommendation:** traditional (dating/composition context). Confidence: medium.

---

## Event 23 — vn-ban-hanh-hoi-dien-quy-dinh-cac-phep-tac-chinh-tri-1097

**Original record (verbatim):**
- title: `Ban hành Hội Điển quy định các phép tắc chính trị`
- type: `political_change`; historical_status: `established`
- date: year 1097, precision year, display `năm 1097`
- summary: `Năm 1097, ban hành Hội Điển quy định các phép tắc chính trị.`
- tags: `politics`; citation: src-vi-wikipedia-org-005; wiki: 1097

**Sources consulted:** S3 (accessed — ĐVSKTT BK3, Đinh Sửu Hội Phong 6 [1097]: "Mùa xuân, tháng giêng, xuống chiếu kiểm định các lệ, đều phỏng theo các điển cũ"); S4 (accessed — CMCB Chính Biên quyển IV, same year: "Tháng giêng, mùa xuân. Xuống chiếu định ra hội điển… biên tập và quy định lại rồi cho thi hành" — explicitly names Hội Điển).

**Claim-level assessment:**
- Identity: correct — codification/reform of administrative statutes under Lý Nhân Tông, lunar month 1/1097. CMCB explicitly calls it "hội điển"; ĐVSKTT describes the content.
- Chronology: year 1097 solid; lunar month 1 — could add lunar note.
- Summary: thin but accurate; could name the compiler tradition (later sources attribute compilation to Nguyễn Độ — verify before asserting; not confirmed in accessed texts → leave out or mark uncertain).
- Type/status: fine.

**Proposed changes:**
- summary: `Mùa xuân tháng giêng năm 1097 (âm lịch), Lý Nhân Tông xuống chiếu cho các quan kiểm điểm, hiệu đính và quy định lại các phép tắc điển chương cũ — tức biên soạn và ban hành Hội Điển.`
- date display: `tháng giêng năm 1097 (âm lịch)` optional.

**Status recommendation:** established. Confidence: high.

---

## Event 24 — vn-chien-tranh-viet-chiem-dai-viet-chiem-duoc-3-chau-cua-c-1069

**Original record (verbatim):**
- title: `Chiến tranh Việt-Chiêm, Đại Việt chiếm được 3 châu của Chiêm Thành`
- type: `military_campaign`; historical_status: `established`
- date: year 1069, month 1, display `tháng 1 năm 1069`
- summary: `Năm 1069, vua Lý Thánh Tông thân chinh đánh Chiêm Thành, chinh phục ba châu Của, Địa Lý, Ma Linh (nay thuộc Quảng Trị, Thừa Thiên Huế) đưa về Đại Việt.`
- tags: `war`; citation: src-vi-wikipedia-org-004; wiki: History_of_Vietnam

**Sources consulted:** S3 (accessed — ĐVSKTT BK3, Kỷ Dậu Thiên Huống Bảo Tượng 2 [1069]: "Mùa xuân, tháng 2, vua thân đi đánh Chiêm Thành, bắt được vua nước ấy là Chế Củ và dân chúng 5 vạn người… Mùa hạ, tháng 6 đem quân về. Mùa thu, tháng 7… Chế Củ xin dâng ba châu Địa Lý, Ma Linh, Bố Chính để chuộc tội. Vua bằng lòng, tha cho Chế Củ về nước"). S10 vi.wiki Lý Thường Kiệt/Chiêm Thành (discovery — consistent).

**Claim-level assessment:**
- Identity: correct — 1069 Lý–Champa war, capture of Chế Củ (Rudravarman IV), cession of three châu.
- **Summary error**: record says "ba châu **Của**, Địa Lý, Ma Linh (nay thuộc Quảng Trị, Thừa Thiên Huế)". ĐVSKTT names **Địa Lý, Ma Linh, Bố Chính**. "Của" is wrong — likely corruption of "Bố Chính". Modern locations per ĐVSKTT notes: Địa Lý → later Lâm Bình (Quảng Nam area), Ma Linh → Minh Linh (Bến Hải, Quảng Trị), Bố Chính → (later Thuận Hóa/Quảng Trị region). Record's parenthetical is inaccurate.
- Chronology: lunar month 2–7/1069 for the campaign; cession at lunar month 7/1069. "tháng 1 năm 1069" unsupported → year precision.
- Note nuance: the three châu were **ceded by Chế Củ as ransom**, not simply "chiếm được" — more precise.
- Type/status: fine.

**Proposed changes:**
- title: `Đại Việt đánh Chiêm Thành, được dâng 3 châu Địa Lý, Ma Linh, Bố Chính (1069)`
- summary: `Mùa xuân–hạ năm 1069 (âm lịch), Lý Thánh Tông thân chinh đánh Chiêm Thành, bắt vua Chế Củ (Rudravarman IV) và hàng vạn dân chúng. Chế Củ dâng ba châu Địa Lý, Ma Linh, Bố Chính để chuộc tội — mở rộng lãnh thổ Đại Việt vào đất Chiêm.`
- date: precision `year`; display `năm 1069`.

**Status recommendation:** established. Confidence: high.

---

## Event 25 — vn-ho-tan-cong-vijaya-va-mien-trung-cham-pa-1080

**Original record (verbatim):**
- title: `Họ tấn công Vijaya và miền trung Chăm Pa`
- type: `political_change`; historical_status: `established`
- date: year 1080, precision year, certainty established, display `năm 1080`
- summary: `Champa (tiếng Phạn: चम्पा…) hay Chiêm Thành (占城) là một quốc gia cổ từng tồn tại độc lập liên tục qua các thời kỳ từ năm 192 đến năm 1832…` (generic Champa overview)
- tags: `politics`; citation: src-vi-wikipedia-org-005; wiki: History_of_Vietnam

**Sources consulted:** S8 (accessed — champa.one article: "Năm 1080, một hoàng thân Khmer là Sri Nandanavarmadeva, tấn công Vijaya và các trung tâm khác ở miền bắc Champa… chiếm luôn Panduranga. Quân đội Champa dưới quyền vua Harivarman IV đã đánh bại quân xâm lược… truy đuổi và tiêu diệt… tại Somesvara (Biên Hòa)… Harivarman IV nhường ngôi cho con… Jaya Indravarman II (Chế Ma Na) trị vì 1080–1081"); S9 (Vietnamthuquan chapter — consistent narrative); S3 (ĐVSKTT BK3 **silent** on 1080 — the Canh Thân 1080 entry records only bell-casting and boat races; no Champa war).

**Claim-level assessment:**
- Identity: the 1080 event = **Khmer (Angkor-affiliated) prince Sri Nandanavarmadeva's invasion of Vijaya/northern–central Champa, repelled by Harivarman IV**. Title "Họ tấn công" is garbled — "họ" = người Khmer. This is Champa/Khmer history, only marginally Vietnamese.
- Evidence: rests on Champa/Chinese-derived scholarship (inscriptions, Chinese records); **no Vietnamese chronicle coverage** in ĐVSKTT. Confidence in the event itself: moderate (specialist sources agree).
- Summary: generic Champa boilerplate — does not describe the event. Rewrite.
- Type: `military_campaign` or `political_change` (invasion + succession context); `political_change` acceptable.
- Scope flag: dataset is Vietnamese history; a Champa–Khmer war with no Đại Việt actor is marginal — recommend coordinator consider reclassification flag (not deletion).
- historical_status: `established` is too strong given non-Vietnamese-only attestation → recommend `uncertain` or `traditional`; I'd say `uncertain` pending Vietnamese-source check, or `traditional` if treated as recorded tradition. Recommend `uncertain`.

**Proposed changes:**
- title: `Quân Khmer tấn công Vijaya, Harivarman IV đánh bại (1080)`
- summary: `Năm 1080, hoàng thân Khmer Sri Nandanavarmadeva đem quân tấn công kinh đô Vijaya và các trung tâm miền bắc–trung Chăm Pa, chiếm Panduranga. Vua Harivarman IV phản công, đánh tan quân Khmer và truy đuổi đến tận Somesvara (vùng Biên Hòa); cùng năm Harivarman IV nhường ngôi cho con là Chế Ma Na (Jaya Indravarman II). Sự kiện được ghi trong sử liệu Champa và Trung Quốc; Đại Việt sử ký toàn thư không chép.`
- historical_status: `uncertain` (pending stronger attestation); type `military_campaign`.

**Status recommendation:** uncertain/marginal scope. Confidence: medium on event, low-medium on Vietnamese relevance.

---

## Summary table

| # | Slug | Verdict | Key issue |
| --- | --- | --- | --- |
| 1 | vn-dai-co-viet-968 | established; date→year precision | month 12 unsupported |
| 2 | vn-hoa-lu-capital-968 | established; date→year; type→political_change | month 11 unsupported |
| 3 | vn-nha-dinh-ket-thuc-…-968 | established; marginal span-event; title+summary rewrite | boilerplate summary |
| 4 | vn-dinh-bo-linh-cho-duc-…-970 | established; type→economic_event; summary rewrite | boilerplate summary; month unsupported |
| 5 | vn-le-hoan-980 | established; retitle to accession; type→dynastic_transition | title conflates 981 battle |
| 6 | vn-chien-tranh-tong-viet-981 | established; date→year precision | lunar dating |
| 7 | vn-quan-tong-nhan-…-981 | probable duplicate of #6 | boilerplate summary |
| 8 | vn-dinh-lien-…-979 | established; marginal; summary rewrite; date→year/"mùa xuân" | month 3 unsupported |
| 9 | vn-dinh-bo-linh-cung-con-trai-979 | established; **date wrong** (lunar 10/979 ≈ late 979/early 980, not Jan 979); retitle | month error |
| 10 | vn-sang-nam-1005-…-1005 | established; lunar month 3/1005; summary rewrite | boilerplate summary |
| 11 | vn-le-long-dinh-…-1006 | established w/ disputed details; lunar 10/1005 ≈ 1006 boundary; type→dynastic_transition | dating straddles year boundary |
| 12 | vn-ly-cong-uan-1009 | established; date→year precision | month 11 unsupported |
| 13 | vn-thang-long-1010 | established; lunar month 7/1010; fix "Đại Việt"→Đại Cồ Việt anachronism | lunar label |
| 14 | vn-ly-thanh-tong-1054 | established; lunar month 10/1054; clarify decree issued under new reign | attribution nuance |
| 15 | vn-khoa-thi-…-1075 | established; lunar month 2/1075; "trạng nguyên" is traditional | precision |
| 16 | vn-chien-tranh-tong-viet-1075 | established; date→year; chronology disputed at month level | dual-calendar dispute |
| 17 | vn-su-kien-…-ung-chau-1075 | established; fix "Đại Cồ Việt"→"Đại Việt" anachronism; tags politics→war | overlaps #18 |
| 18 | vn-sang-dau-nam-1076-…-ung-chau-1076 | established; duplicate/variant of #17 (Song-side dating); summary/title mismatch | merge decision needed |
| 19 | vn-vua-ly-nhan-tong-lap-ra-quoc-tu-giam-1076 | established (conventional); date→year; summary rewrite | foundation not explicitly narrated |
| 20 | vn-ly-nhan-tong-ra-lenh-dap-de-…-1077 | established (Việt sử lược); date→year; summary rewrite | boilerplate summary |
| 21 | vn-nhu-nguyet-1077 | established occurrence; outcome disputed in Song records; date→year | lunar dating straddles 1076/77 |
| 22 | vn-nam-quoc-son-ha-1077 | recommend **traditional**; type→cultural_event; date→year | composition context legendary |
| 23 | vn-ban-hanh-hoi-dien-…-1097 | established; lunar month 1/1097 | fine; enrich summary |
| 24 | vn-chien-tranh-viet-chiem-…-1069 | established; fix châu names (Bố Chính not "Của"); note cession-not-conquest | factual error in summary |
| 25 | vn-ho-tan-cong-vijaya-…-1080 | recommend **uncertain** + marginal scope; title/summary rewrite | no Vietnamese chronicle coverage |

## Cross-cutting findings for the coordinator

1. **Boilerplate summaries** (auto-generated Wikipedia text unrelated to the event) found in at least 8 records: events 3, 4, 8, 9, 10, 11, 20, 25 — all need rewritten summaries; proposed texts above.
2. **Calendar mislabeling**: many `calendar: gregorian` month values are actually lunar months from ĐVSKTT/CMCB. Either relabel display strings with "(âm lịch)" or reduce precision to year. Per guidelines §6, lunar dates must not be silently converted.
3. **Duplicate pair**: vn-su-kien-…-ung-chau-1075 and vn-sang-dau-nam-1076-…-ung-chau-1076 describe the same event under two dating conventions (ĐVSKTT 1075 vs Song/CMCB lunar Jan 1076). Recommend merge or explicit cross-reference.
4. **Probable duplicate**: vn-quan-tong-nhan-…-981 vs vn-chien-tranh-tong-viet-981.
5. **Anachronism**: "Đại Cồ Việt" used for 1075 in event 17's summary — the state was Đại Việt from 1054. Event 13's summary uses "Đại Việt" for 1010 — should be Đại Cồ Việt.
6. **Factual error**: event 24 summary names "châu Của" — ĐVSKTT says Bố Chính.
7. **Date error**: event 9's "tháng 1 năm 979" contradicts ĐVSKTT (lunar month 10/979).
8. **Marginal events** (royal deaths, succession details, single missions, dynastic span): events 3, 8, 10, 11, 22, 25 — flagged; recommend reclassification review, not deletion.
9. **Source registry gap**: current citations are mostly Britannica/Wikipedia. ĐVSKTT (BK1–3) and CMCB should be registered as sources for this period; Việt sử lược for the dike order.

## Unresearched / partially researched

- All 25 slugs were researched at identity+chronology level against ĐVSKTT/CMCB or specialist secondary sources. None left completely unresearched.
- Shallower coverage: event 25 (1080 Khmer–Champa) rests on two secondary compilations; a check of Champa inscriptions (Po Nagar/Po Klong Garai corpus) or French scholarship (Maspéro, Finot) would strengthen it.
- Event 20's 67,380-bộ figure verified only via Việt sử lược as quoted by Tuổi Trẻ/Voer — the Việt sử lược text itself was not opened directly.
- Event 4 (Thái Bình Hưng Bảo): archaeological catalog (e.g., Bảo tàng Lịch sử / NUMIS-type references) not consulted; year 970 rests on era-name convention.
- Event 15's "trạng nguyên" primacy and event 19's Quốc Tử Giám founding year would benefit from a dedicated scholarly check (e.g., Viện Sử học publications) beyond ĐVSKTT.
