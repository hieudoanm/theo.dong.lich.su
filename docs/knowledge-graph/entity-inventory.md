# Phase 8 entity inventory

Measured directly from `packages/data/knowledge-graph/vietnam.yaml` in the
current working tree. This is an inventory of what is present, not a claim
that the entities or relationships are complete.

The initial graph contains **51 entities** and **50 relationships**. Entity
identity statuses are **48 approved** and **3 provisional**. All 50
relationships currently have edge status `supported`; that is a traceability
status, not human historical certification.

> Count note: `phase-8-readiness.md` anticipated 15 represented canonical
> events. The actual YAML now contains **16** `type: event` entities. This
> inventory follows the YAML, not the earlier estimate.

Additional measured graph facts:

- relationship types: `participated_in` 15, `occurred_at` 10,
  `fought_against` 6, `resulted_in` 5, `ruled` 4, `led_by` 2, `founded` 2,
  and one each of `capital_of`, `commanded`, `contributed_to`, `controlled`,
  `moved_capital_to`, and `overthrew`;
- evidence entries: **53**, all currently `assessment_status: supports` and all
  marked automated (`reviewer: devin-cli`, `reviewer_type: automated`,
  `assessed_at: 2026-12-25`); 24 evidence entries have a `claim_id`, covering
  22 distinct relationships; 52 entries have an explicit `locator`, while the
  Mê Linh location edge relies on a note about the reviewed canonical summary
  instead;
- cited source ids: **15** distinct source-registry entries;
- canonical slugs in the export's event index: **19** — the 16 event entities
  plus evidence-only references to `vn-thang-long-1010`,
  `vn-hoa-lu-capital-968`, and
  `vn-dinh-bo-linh-cung-con-trai-bi-sat-hai-979`;
- only **9 of the 16** event entities currently have structured claim arrays in
  the canonical event dataset; the other seven rely on event/citation-level
  evidence rather than claim-level wiring;
- direct validation of the current graph against the canonical bundle reports
  **0 graph errors and 0 graph warnings**. The canonical event bundle itself
  still emits many non-fatal quality warnings; those are upstream data-quality
  signals, not graph structural errors.

## Counts by type and identity status

| Entity type | Approved | Provisional | Total |
|---|---:|---:|---:|
| `person` | 10 | 0 | 10 |
| `polity` | 6 | 1 | 7 |
| `dynasty` | 2 | 0 | 2 |
| `organization` | 4 | 2 | 6 |
| `place` | 10 | 0 | 10 |
| `event` | 16 | 0 | 16 |
| `institution` | 0 | 0 | 0 |
| `concept` | 0 | 0 | 0 |
| **Total** | **48** | **3** | **51** |

`institution` and `concept` are allowed by the taxonomy but are not used in
the initial graph.

## How canonical event slugs were derived

The canonical-event column lists:

1. for an event entity, its own `event_slug`; plus
2. every `event_slug` appearing in evidence on a relationship where the
   entity is either the source or target endpoint.

This is an evidence/association index only. It does **not** mean that the
entity participated in every listed event; for example, evidence for an
event-to-event edge can associate both endpoint events with the cited slug.
Relationship semantics remain in the edge type, direction, and notes.

## People

| ID | Display name | Type | Variants | Associated canonical event slugs | Identity status | Resolution notes |
|---|---|---|---|---|---|---|
| `person-trung-trac` | Trưng Trắc | `person` | 徵側; Zheng Ce | `vn-hai-ba-trung-40` | approved | Co-leader participant in the 40 uprising and direct opponent of Đông Hán in the 40–43 scope. |
| `person-trung-nhi` | Trưng Nhị | `person` | 徵貳; Zheng Er | `vn-hai-ba-trung-40` | approved | Co-leader participant with Trưng Trắc and direct opponent of Đông Hán in the same scoped conflict. |
| `person-ma-vien` | Mã Viện | `person` | 馬援; Ma Yuan | `vn-ma-vien-43` | approved | Commander named by the `led_by` edge for the 43 suppression campaign; no broader biography is modeled. |
| `person-dinh-bo-linh` | Đinh Bộ Lĩnh | `person` | Đinh Tiên Hoàng; 丁部領 | `vn-dai-co-viet-968`; `vn-dinh-bo-linh-cung-con-trai-bi-sat-hai-979` | approved | Founder and ruler endpoint for early Đại Cồ Việt/Đại Việt edges. The 979 evidence slug supplies the endpoint of the scoped rule edge; that death event is not itself represented as an event entity. |
| `person-ly-cong-uan` | Lý Công Uẩn | `person` | Lý Thái Tổ; 李公蘊 | `vn-ly-cong-uan-1009`; `vn-thang-long-1010` | approved | Personal-name display node; regnal name is a variant. Linked as founder of nhà Lý, ruler of Đại Việt from 1009 with no encoded end point, and mover of the capital. |
| `person-nguyen-hue` | Nguyễn Huệ | `person` | Quang Trung; 阮惠 | `vn-dong-da-1789` | approved | Personal-name display node; Quang Trung is a variant. Command is deliberately scoped to the 1789 campaign only. |
| `person-ho-chi-minh` | Hồ Chí Minh | `person` | Nguyễn Ái Quốc; 阮必成 | `vn-ho-chi-minh-keu-goi-toan-quoc-khang-chien-1946`; `vn-independence-declaration-1945`; `vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | approved | One identity across the declaration, preliminary accord, and resistance-call events. The alias list is not exhaustive; 阮必成 belongs to the Nguyễn Tất Thành alias chain, whose Latin-script form is not currently recorded. |
| `person-jean-sainteny` | Jean Sainteny | `person` | — | `vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | approved | Included because he was the French signatory/negotiating participant in the 1946 preliminary accord. |
| `person-bao-dai` | Bảo Đại | `person` | Nguyễn Phúc Vĩnh Thụy; 保大 | `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`; `vn-phap-lap-nen-quoc-gia-viet-nam-quoc-truong-bao-dai-thu-1949`; `vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955` | approved | Head of Quốc gia Việt Nam for the evidenced 1949–1955 range and a referendum principal; not merged with the office or state. |
| `person-ngo-dinh-diem` | Ngô Đình Diệm | `person` | — | `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963`; `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`; `vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955` | approved | Referendum principal, first ruler of Việt Nam Cộng hòa in the evidenced range, and target of the 1963 overthrow edge. |

## Polities

| ID | Display name | Type | Variants | Associated canonical event slugs | Identity status | Resolution notes |
|---|---|---|---|---|---|---|
| `polity-dong-han` | Nhà Đông Hán | `polity` | Eastern Han; 東漢 | `vn-hai-ba-trung-40`; `vn-ma-vien-43` | approved | Foreign belligerent included only because it was the direct ruling power/opponent in the Hai Bà Trưng and Mã Viện events. |
| `polity-dai-viet` | Đại Việt | `polity` | Đại Cồ Việt; 大越; 大瞿越 | `vn-dai-co-viet-968`; `vn-dinh-bo-linh-cung-con-trai-bi-sat-hai-979`; `vn-hoa-lu-capital-968`; `vn-ly-cong-uan-1009` | provisional | Deliberately continuous node for Đại Cồ Việt/Đại Việt rather than two separate states; continuity is a naming/modeling decision and remains provisional. |
| `polity-drv` | Việt Nam Dân chủ Cộng hòa | `polity` | Việt Nam Dân chủ Cộng hoà; Democratic Republic of Vietnam; Bắc Việt Nam | `vn-chien-dich-dien-bien-phu-tren-khong-1972`; `vn-independence-declaration-1945`; `vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | approved | State proclaimed in 1945, negotiating party in 1946, and direct opponent of Hoa Kỳ in the scoped Linebacker II edge. “Bắc Việt Nam” is a period/regional shorthand lookup variant, not a lifelong formal name. |
| `polity-france` | Pháp | `polity` | French Republic; Đệ tứ Cộng hòa Pháp | `vn-dien-bien-phu-1954`; `vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | approved | Foreign polity included as a direct negotiating party and belligerent. The broad display name compresses changing French constitutional regimes; “Đệ tứ Cộng hòa Pháp” is an unscoped lookup variant and is not exact for the March 1946 context. |
| `polity-state-vietnam` | Quốc gia Việt Nam | `polity` | State of Vietnam; Quốc gia Việt Nam (1949–1955) | `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`; `vn-phap-lap-nen-quoc-gia-viet-nam-quoc-truong-bao-dai-thu-1949` | approved | French-backed associated state headed by Bảo Đại; distinct from the later republic. |
| `polity-rvn` | Việt Nam Cộng hòa | `polity` | Republic of Vietnam; Nam Việt Nam | `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963`; `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955` | approved | Chính thể proclaimed by Ngô Đình Diệm on 26 October 1955; not an alias of Quốc gia Việt Nam. “Nam Việt Nam” is a period/regional shorthand lookup variant, not the formal state name. |
| `polity-us` | Hoa Kỳ | `polity` | United States; Mỹ; Hợp chúng quốc Hoa Kỳ | `vn-chien-dich-dien-bien-phu-tren-khong-1972` | approved | Foreign belligerent included only for the direct, scoped Linebacker II relationship. |

## Dynasties

| ID | Display name | Type | Variants | Associated canonical event slugs | Identity status | Resolution notes |
|---|---|---|---|---|---|---|
| `dynasty-dinh` | Nhà Đinh | `dynasty` | Đinh dynasty; nhà Đinh | `vn-dai-co-viet-968` | approved | Dynastic outcome of the 968 founding event; distinct from both Đinh Bộ Lĩnh and the polity. |
| `dynasty-ly` | Nhà Lý | `dynasty` | Lý dynasty; triều Lý | `vn-ly-cong-uan-1009` | approved | Dynastic house founded by Lý Công Uẩn and produced by the 1009 accession event. |

## Organizations

| ID | Display name | Type | Variants | Associated canonical event slugs | Identity status | Resolution notes |
|---|---|---|---|---|---|---|
| `organization-viet-minh` | Việt Minh | `organization` | Việt Nam Độc lập Đồng minh | `vn-dien-bien-phu-1954` | approved | Political–military force represented as participant in and direct opponent of Pháp in the Điện Biên Phủ scope; the initial graph does not yet separate the broader front from specific armed formations. |
| `organization-qdndvn` | Quân đội nhân dân Việt Nam | `organization` | People's Army of Vietnam; PAVN | `vn-khe-sanh-1968` | approved | Armed force participating in and fighting the Khe Sanh siege; no generic war-wide edge is asserted. |
| `organization-usmc` | Thủy quân lục chiến Hoa Kỳ | `organization` | United States Marine Corps; USMC | `vn-khe-sanh-1968` | approved | Foreign armed service included because it held the directly besieged Khe Sanh combat base. |
| `organization-quan-tay-son` | Quân Tây Sơn | `organization` | Tây Sơn army | `vn-dong-da-1789` | approved | Campaign army commanded by Nguyễn Huệ/Quang Trung in the scoped 1789 edge. |
| `organization-quan-thanh` | Đạo viện binh nhà Thanh | `organization` | Qing expeditionary force; 清軍 | `vn-dong-da-1789` | provisional | Campaign force, not a normalized permanent Qing army entity; retained as provisional because the exact organizational identity needs deeper reconciliation. |
| `organization-coup-generals-1963` | Nhóm tướng lĩnh đảo chính 1963 | `organization` | 1963 coup generals | `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963` | provisional | Role-scoped group of coup generals. Included to represent collective agency without assigning individual responsibility or inventing a formal organization name. |

## Places

| ID | Display name | Type | Variants | Associated canonical event slugs | Identity status | Resolution notes |
|---|---|---|---|---|---|---|
| `place-me-linh` | Mê Linh | `place` | — | `vn-hai-ba-trung-40` | approved | Place where the uprising is recorded as beginning. |
| `place-giao-chi` | Giao Chỉ | `place` | Jiaozhi; 交趾 | `vn-ma-vien-43` | approved | Broader region used for the Đông Hán control edge; this replaced the narrower Long Biên formulation because the evidence supports restored control of Giao Chỉ more directly. |
| `place-hoa-lu` | Hoa Lư | `place` | — | `vn-hoa-lu-capital-968` | approved | Capital of the early polity from 968; the edge does not assert a precise end date. |
| `place-ha-noi` | Hà Nội | `place` | Thăng Long; Đại La; Hanoi; 昇龍 | `vn-chien-dich-dien-bien-phu-tren-khong-1972`; `vn-hanoi-liberated-1954`; `vn-thang-long-1010`; `vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | approved | Single geographical/urban entity carrying historical and modern names. It is used both for the 1010 move to Đại La/Thăng Long and for modern Hà Nội events; the distinction is temporal naming, not separate duplicate places. This is an integration convenience and a candidate for future periodized modeling. |
| `place-dong-da` | Đống Đa | `place` | Khương Thượng | `vn-dong-da-1789` | approved | Battle area covering the Khương Thượng/Đống Đa position in the 1789 event. |
| `place-quang-truong-ba-dinh` | Quảng trường Ba Đình | `place` | Ba Đình Square | `vn-independence-declaration-1945` | approved | Specific location of the 1945 declaration. |
| `place-dien-bien-phu` | Điện Biên Phủ | `place` | — | `vn-dien-bien-phu-1954` | approved | Location of the 1954 campaign. |
| `place-sai-gon` | Sài Gòn | `place` | Saigon; Thành phố Hồ Chí Minh | `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963` | approved | Coup location in 1963; the modern renaming is an unscoped lookup variant, not a claim that the 1963 event occurred under that later name. No post-1975 identity edge is asserted. |
| `place-khe-sanh` | Khe Sanh | `place` | Khe Sanh Combat Base | `vn-khe-sanh-1968` | approved | Base and surrounding combat area for the 1968 siege. |
| `place-hai-phong` | Hải Phòng | `place` | Haiphong | `vn-chien-dich-dien-bien-phu-tren-khong-1972` | approved | One of the target areas evidenced for Linebacker II. |

## Event-reference entities

These nodes are lightweight graph references to canonical events. They do not
replace or duplicate the canonical event dataset; `event_slug` is the joining
key back to `packages/data/events/vietnam.yaml`.

| ID | Display name | Type | Variants | Associated canonical event slugs | Identity status | Resolution notes |
|---|---|---|---|---|---|---|
| `event-vn-hai-ba-trung-40` | Khởi nghĩa Hai Bà Trưng | `event` | — | `vn-hai-ba-trung-40` | approved | Reference node for the uprising; endpoint for participant, location, and conflict-context edges. |
| `event-vn-ma-vien-43` | Mã Viện dẹp loạn Hai Bà Trưng | `event` | — | `vn-ma-vien-43` | approved | Reference node for the 43 campaign; linked to Mã Viện as commander. |
| `event-vn-dai-co-viet-968` | Đại Cồ Việt được thành lập | `event` | — | `vn-dai-co-viet-968` | approved | Reference node for the 968 founding; linked to the emergence of nhà Đinh. |
| `event-vn-ly-cong-uan-1009` | Lý Công Uẩn sáng lập nhà Lý | `event` | — | `vn-ly-cong-uan-1009` | approved | Reference node for the 1009 accession/founding transition. |
| `event-vn-dong-da-1789` | Trận Ngọc Hồi – Đống Đa | `event` | — | `vn-dong-da-1789` | approved | Reference node for the 1789 battle/campaign scope. |
| `event-vn-independence-declaration-1945` | Tuyên ngôn độc lập | `event` | — | `vn-independence-declaration-1945` | approved | Reference node for the declaration and resulting proclamation of the DRV. |
| `event-vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | Hiệp định sơ bộ ngày 6 tháng 3 năm 1946 | `event` | — | `vn-viet-nam-dan-chu-cong-hoa-va-phap-ky-hiep-dinh-so-bo-ch-1946` | approved | Reference node for the 1946 accord and its two personal and two polity participants. |
| `event-vn-ho-chi-minh-keu-goi-toan-quoc-khang-chien-1946` | Hồ Chí Minh kêu gọi Toàn quốc kháng chiến | `event` | — | `vn-ho-chi-minh-keu-goi-toan-quoc-khang-chien-1946` | approved | Reference node for the 19 December 1946 call. |
| `event-vn-phap-lap-nen-quoc-gia-viet-nam-quoc-truong-bao-dai-thu-1949` | Quốc gia Việt Nam hình thành | `event` | — | `vn-phap-lap-nen-quoc-gia-viet-nam-quoc-truong-bao-dai-thu-1949` | approved | Reference node for the formation process of Quốc gia Việt Nam and its `resulted_in` edge. |
| `event-vn-dien-bien-phu-1954` | Chiến dịch Điện Biên Phủ | `event` | — | `vn-dien-bien-phu-1954` | approved | Reference node for the 1954 campaign, participant edges, and location. |
| `event-vn-hanoi-liberated-1954` | Tiếp quản Hà Nội năm 1954 | `event` | — | `vn-hanoi-liberated-1954` | approved | Reference node for the 1954 transfer of control in Hà Nội. |
| `event-vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955` | Trưng cầu dân ý Bảo Đại–Diệm | `event` | — | `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955`; `vn-trung-cau-dan-y-tai-mien-nam-viet-nam-ngo-dinh-diem-vuo-1955` | approved | Reference node for the referendum. The extra associated slug comes from evidence on the edge connecting the referendum to the republic proclamation. |
| `event-vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955` | Thành lập Việt Nam Cộng hòa | `event` | — | `vn-ngo-dinh-diem-phe-truat-bao-dai-len-lam-tong-thong-lap-1955` | approved | Reference node for the 26 October 1955 proclamation and resulting republic. |
| `event-vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963` | Đảo chính năm 1963 | `event` | — | `vn-dao-chinh-lat-do-chinh-quyen-ngo-dinh-diem-1963` | approved | Reference node for the coup, its Sài Gòn location, participating generals, and overthrow of Diệm. |
| `event-vn-khe-sanh-1968` | Cuộc vây hãm Khe Sanh | `event` | — | `vn-khe-sanh-1968` | approved | Reference node for the siege, location, and participating forces. |
| `event-vn-chien-dich-dien-bien-phu-tren-khong-1972` | Chiến dịch Linebacker II | `event` | — | `vn-chien-dich-dien-bien-phu-tren-khong-1972` | approved | Reference node for the 1972 air campaign, its belligerent edge, and target-area locations. |

## Conservative coverage warning

This inventory is intentionally small. The canonical dataset has 467 events,
but only 16 are represented as graph event entities and only 19 appear in the
graph export's evidence-aware event index. Absence of a person, place,
organization, institution, concept, or relationship from this file is not
evidence that it is historically unimportant; it usually means that the
initial evidence-linked graph integration has not yet covered it.
