# Phase 8 entity-resolution decisions

This document records the normalization choices embodied in
`packages/data/knowledge-graph/vietnam.yaml`. It is a decision log for the
initial hand-integrated graph, not a comprehensive authority file and not a
claim of independent scholarly review.

`identity_status: approved` means **approved for use in this graph after
editorial integration**. It does not mean human expert peer review. All
structured claim assessments currently available in the canonical dataset are
automated; graph `supported` statuses likewise mean evidence-linked and
structurally traceable, not historically certified.

## Normalization decisions

### 1. Lý Công Uẩn / Lý Thái Tổ

Decision: use one person entity, `person-ly-cong-uan`, with display name
**Lý Công Uẩn** and variant **Lý Thái Tổ**.

Rationale: the same historical individual appears in the 1009 accession and
1010 capital-move events. Using the personal name as the display node avoids
implying that the regnal title existed before accession, while retaining the
regnal name for lookup and later references. The graph does not create two
people for pre-accession and post-accession names.

Current scope: founder of `dynasty-ly`, actor in `moved_capital_to`
`place-ha-noi` (whose variants include Đại La/Thăng Long), and ruler of
`polity-dai-viet` from 1009 with no encoded end point. No full biography or
complete reign chronology is asserted; the missing end point is a modeling
limitation, not a claim that the reign never ended.

### 2. Nguyễn Huệ / Quang Trung

Decision: use one person entity, `person-nguyen-hue`, with display name
**Nguyễn Huệ** and variant **Quang Trung**.

Rationale: Quang Trung is the regnal/era name by which the commander is most
commonly known in the Đống Đa context, but Nguyễn Huệ is the personal-name
identity that can also cover pre-accession and post-accession references.
The graph notes may say “Quang Trung” where that is the historically natural
event wording.

Current scope: `event-vn-dong-da-1789 -> led_by -> person-nguyen-hue` and
`person-nguyen-hue -> commanded -> organization-quan-tay-son`. No generalized
claim about all Tây Sơn armies or all stages of his career is made.

### 3. Quang Trung command scope is limited to 1789

Decision: the `commanded` edge is valid only for **28–30 January 1789
(Gregorian)**, matching the campaign scope described in the canonical event
summary as mồng 3–5 tháng Giêng Kỷ Dậu / 28–30 January 1789.

Rationale: the evidence currently integrated into the graph covers direct
command in the Ngọc Hồi–Đống Đa campaign. It does not justify a career-long
command interval, a formal military office, or command over every Tây Sơn
formation. Narrow temporal scope is preferable to a broad plausible-sounding
edge.

### 4. Đại Cồ Việt / Đại Việt continuity is one provisional polity

Decision: use one polity entity, `polity-dai-viet`, display name **Đại Việt**,
with **Đại Cồ Việt** as a variant. Mark it `identity_status: provisional`.

Rationale: the 968 event uses Đại Cồ Việt and later medieval continuity uses
Đại Việt. Treating these as wholly separate states would manufacture a false
state succession; silently erasing the name change would also be misleading.
The single node represents continuity for graph purposes while the provisional
status marks the unresolved historiographical/modeling boundary.

Limitation: the initial graph does not encode the 1054 renaming event
(`vn-ly-thanh-tong-1054`) or any detailed chronology of when the quốc hiệu
changed. That event is currently excluded because its canonical summary has an
internally suspect succession sentence identifying Nhật Tôn as Lý Thái Tông.

### 5. Thăng Long / Hà Nội distinction is temporal naming on one place node

Decision: the current YAML uses one geographical entity, `place-ha-noi`, with
variants **Thăng Long**, **Đại La**, **Hanoi**, and **昇龍**. It does not create
separate duplicate place nodes for the medieval and modern names.

Rationale: Đại La/Thăng Long and Hà Nội name the same broad urban place in the
edges currently represented. The 1010 edge still uses the historical wording in
its note (“về Đại La và đổi tên Thăng Long”), while the entity display name is
the modern familiar form Hà Nội. This avoids duplicate graph nodes that would
otherwise need an unsupported equivalence/renaming edge.

Important limitation: this is a graph-resolution convenience, not a claim that
the names were administratively interchangeable across periods. The temporal
name distinction must remain visible in edge notes, dates, and UI copy. If a
future phase needs precise administrative-history modeling, separate periodized
place/institutional nodes plus an evidenced continuity relationship may be
preferable. No such relationship exists in the initial schema.

### 6. Quốc gia Việt Nam and Việt Nam Cộng hòa are not aliases

Decision: keep `polity-state-vietnam` and `polity-rvn` as separate entities.

Rationale: Quốc gia Việt Nam was the French-backed associated state headed by
Bảo Đại in the evidenced 1949–1955 scope. Việt Nam Cộng hòa was proclaimed by
Ngô Đình Diệm on 26 October 1955 after the referendum. They are institutionally
connected but not the same entity label and not interchangeable in evidence.

Current graph expression:

- Bảo Đại `ruled` Quốc gia Việt Nam, 1 July 1949–26 October 1955;
- the referendum `contributed_to` the republic proclamation;
- the proclamation `resulted_in` Việt Nam Cộng hòa;
- Ngô Đình Diệm `ruled` Việt Nam Cộng hòa, 26 October 1955–1 November 1963.

The graph deliberately does not use a generic “same as” or unqualified
succession assertion.

Variant limitation: `polity-drv` currently includes **Bắc Việt Nam** and
`polity-rvn` includes **Nam Việt Nam** as lookup variants. These are wartime or
regional shorthand labels in the represented 1954–1975 context, not formal
state names valid for the whole lifetime of either polity. The schema has no
per-alias temporal scope, so this limitation must be documented rather than
hidden. A future schema revision should either support scoped aliases or remove
those labels from unscoped `name_variants`.

### 7. Foreign entities are included only in direct relational scope

Decision: foreign people, polities, and organizations are included only when
they are direct belligerents, negotiating/signing parties, or otherwise direct
participants in a represented Vietnamese-history event.

Current examples:

- Nhà Đông Hán — direct ruling power/opponent in 40–43;
- Pháp — negotiating party in 1946 and belligerent at Điện Biên Phủ;
- Jean Sainteny — French signatory of the 1946 preliminary accord;
- Hoa Kỳ — direct belligerent in Linebacker II;
- Thủy quân lục chiến Hoa Kỳ — force holding the Khe Sanh base;
- Đạo viện binh nhà Thanh — direct opposing force in 1789.

This is not an attempt to model the full history of Han China, France, Qing
China, or the United States. Foreign entities are scoped supporting nodes in a
Vietnamese-history graph.

### 8. `organization-quan-thanh` remains provisional

Decision: represent the 1789 force as **Đạo viện binh nhà Thanh** rather than
as a normalized permanent “Qing army” institution, and mark it provisional.

Rationale: the evidence supports a specific expeditionary force commanded by
Tôn Sĩ Nghị in this campaign. The graph does not yet reconcile that force with
larger Qing military organization, banners, or command structures. The narrow
label avoids inventing institutional continuity.

### 9. Giao Chỉ is broader and better evidenced than the rejected Long Biên control edge

Decision: use `place-giao-chi` for the post-43 Đông Hán control relationship.
The earlier narrower Long Biên formulation is not present in the current YAML.

Rationale: Hậu Hán thư supports restoration of Đông Hán authority in Giao Chỉ
more directly than a precise place-specific claim about Long Biên. Re-scoping
the edge away from the unsupported precise locality and toward the
better-attested region allows it to be supported rather than retained as a
partial inference.

### 10. The 1963 coup group is role-scoped and provisional

Decision: include `organization-coup-generals-1963` as **Nhóm tướng lĩnh đảo
chính 1963**, marked provisional.

Rationale: the evidence supports collective military agency in the coup, but
the graph does not yet reconcile individual participants, chain of command, or
responsibility for the killing of Diệm and Nhu. The role-scoped label avoids
inventing a formal organization name. It also avoids attributing the overthrow
directly to an event as though events themselves were actors: the current edge
is `organization-coup-generals-1963 -> overthrew -> person-ngo-dinh-diem`.

### 11. Event entities are references, not replacement canonical events

Decision: `type: event` graph entities are lightweight references keyed by
`event_slug` to `packages/data/events/vietnam.yaml`.

Rationale: the canonical event remains the authoritative source for title,
summary, date, type, citations, claims, review status, and difficulty. Graph
event nodes exist so relationships can have event endpoints without copying
event payloads into entity records. They must not become a parallel event
database.

Consequence: an evidence `event_slug` need not correspond to a graph event
entity. For example, the 1010 capital-move edge cites `vn-thang-long-1010`, but
the current graph has no `event-vn-thang-long-1010` endpoint node. Likewise the
Hoa Lư capital edge cites `vn-hoa-lu-capital-968`, and the end date of Đinh Bộ
Lĩnh's rule cites `vn-dinh-bo-linh-cung-con-trai-bi-sat-hai-979`; neither is an
event endpoint node. This is valid because evidence references canonical
events, while event entities exist only where the graph needs an event
endpoint.

### 12. Display variants are lookup aids, not exhaustive authority control

Decision: `name_variants` records variants needed for the represented evidence
and common resolution, not every possible transliteration, reign title, or
orthographic form.

Examples of incompleteness:

- Hồ Chí Minh has many aliases; the graph currently records only Nguyễn Ái
  Quốc and the chữ Hán form 阮必成 in addition to the display name. This is an
  intentionally incomplete lookup set, but it also exposes a normalization
  limitation: 阮必成 is the chữ Hán form associated with Nguyễn Tất Thành,
  while the Latin-script variant Nguyễn Tất Thành itself is not currently
  recorded. A future resolution pass should either complete that alias chain or
  narrow the variant list to forms actually needed by represented evidence.
- Empty variant lists are normal where no distinct variant is needed. A variant
  that merely repeats the display name should not be treated as another
  identity; validators may warn on exact self-duplicates.

## Cross-cutting resolution limitations

1. **Aliases are unscoped.** `name_variants` has no temporal or register
   metadata. Consequently formal names, colloquial labels, exonyms, chữ Hán
   forms, and period-specific shorthand can appear in one flat list. Examples
   requiring care are Bắc Việt Nam/Nam Việt Nam, Đệ tứ Cộng hòa Pháp, Thành
   phố Hồ Chí Minh as a variant of Sài Gòn, and Thăng Long/Đại La as variants
   of Hà Nội. They are lookup aids in represented scopes, not assertions that
   every name was interchangeable at every date.
2. **French constitutional continuity is compressed.** `polity-france` is used
   for the direct French party in both the 1946 accord and the 1954 battle.
   The display name Pháp is deliberately broad, but the unscoped variant “Đệ
   tứ Cộng hòa Pháp” is not an exact constitutional label for the March 1946
   negotiating context. A future alias-time model or regime-specific entities
   would be more precise.
3. **Nhà Đông Hán is typed as a polity**, not a dynasty entity, because the
   represented relationships concern sovereignty, belligerence, and control
   rather than lineage or dynastic succession. This does not deny that it was
   also a ruling house; entity type is chosen by relational use.
4. **Việt Minh is compressed into one political–military organization.** The
   Điện Biên Phủ edges do not yet distinguish the broader Việt Minh front from
   specific armed formations. This is an evidence-scoping simplification that
   should be revisited before adding detailed command or organizational edges.
5. **`place-ha-noi` is approved even though the one-node temporal-name choice
   is a modeling convenience.** In this schema `approved` means accepted for
   the present graph integration, not that the historiographical problem is
   permanently settled. If stricter use of identity status is adopted, this
   entity is a candidate for `provisional` or for a more precise periodized
   place model.

## Evidence and status interpretation

1. A `supported` edge means the YAML records at least one evidence entry whose
   assessment is `supports`; it does not mean a historian has certified the
   edge. All 53 current graph evidence entries are automated assessments with
   `reviewer: devin-cli`, `reviewer_type: automated`, and
   `assessed_at: 2026-12-25`.
2. All 50 current edges are marked `supported`. This reflects the deliberately
   narrowed graph after replacing the former Long Biên inference with the
   better-attested Giao Chỉ control edge; it must not be read as “all relevant
   historical questions are settled.” Future edges may and often should be
   `partial`, `traditional`, `disputed`, or `unresolved`.
3. Graph evidence references may be more precise than the canonical event's
   broad citation list. For example, 1789 edges cite
   `src-baotanglichsutphcm-040`, while the canonical `vn-dong-da-1789` event
   currently still carries only its older broad Britannica citation. The museum
   source is present in the source registry and is `content_accessed`, but the
   canonical event-to-citation wiring should be improved rather than assuming
   the graph fixes the canonical record.
4. Pending generic encyclopedia sources (`src-*-001` through `src-*-007`) must
   not provide positive graph support.
5. Fifty-two of the 53 evidence entries have explicit locators. The exception is
   the Mê Linh `occurred_at` evidence, which cites `src-hhs-nahf-038` but uses a
   note saying the reviewed canonical summary identifies Mê Linh. That is
   structurally valid because `locator` is optional, but it is weaker evidence
   presentation than a direct Hậu Hán thư passage locator and should be improved.
6. One graph-to-structured-claim wiring mismatch is known:
   `rel-coup-overthrew-ngo-dinh-diem` cites `claim_id: event-identity` with
   `src-history-state-gov-063`, but the canonical `event-identity` assessment is
   attached to `src-history-state-gov-044`. Source 063 supports later death/
   outcome details. Current validation checks only that the claim exists; it does
   not yet enforce exact source/status reconciliation, so this mismatch is visible
   here rather than silently treated as verified.
7. Edge status is separate from editorial review status. A `fully_reviewed`
   canonical event does not automatically make every possible graph edge
   supported.

## Deferred or unreconciled entities

The following are deliberately absent from the initial graph. This list is
representative, not exhaustive.

| Candidate / record | Why deferred |
|---|---|
| **Trần Hưng Đạo** | Appears in `vn-bach-dang-1288`, but a production entity requires reconciliation of the honorific Trần Hưng Đạo with personal names such as Trần Quốc Tuấn, plus event-scoped evidence for command in the 1288 battle versus the wider 1287–1288 campaign. Phase 7 did not wire most pre-modern citations into per-claim assessments. |
| **Lê Lợi / Lê Thái Tổ** | Appears across `vn-lam-son-1418`, `vn-nguyen-trai-1427`, `vn-chi-lang-1427`, `vn-binh-ngo-dai-cao-1428`, and other records. The personal/regnal identity is easy to state broadly but difficult to scope honestly across rebel leader, proclaimed emperor, dynasty founder, and overlapping/duplicate canonical records. No edge was added without claim-level reconciliation. |
| **Văn Miếu / Quốc Tử Giám** | The dataset has `vn-temple-of-literature-1070` and `vn-vua-ly-nhan-tong-lap-ra-quoc-tu-giam-1076`, but the graph taxonomy distinguishes `place` from `institution`. The initial graph has no institution entities, and the current 1070 summary is largely descriptive/touristic rather than a precise evidence-linked foundation claim. |
| **Nguyễn Phúc Ánh / Nguyễn Ánh / Gia Long** | Readiness identified this as a regnal/personal-name problem. The dataset contains multiple overlapping Nguyễn Ánh/Gia Long records, including separate consolidation, accession, naming, citadel, and law events. Identity resolution needs a temporal model of personal name, title, reign name, and polity transition before a single node is used. |
| **Bà Triệu** | `vn-lady-trieu-248` is `historical_status: traditional`; the protagonist is known through later tradition. A future edge should use `traditional` status and precise wording rather than `supported`. |
| **Phùng Hưng** | `vn-khoi-nghia-phung-hung-776` is traditional and its slug preserves a wrong year after correction to 791. Both identity and chronology require careful preservation of uncertainty. |
| **Tôn Sĩ Nghị** | Named in the 1789 event as commander of the Qing force, but no person entity was created because the initial integration focused on the direct force-to-force and Quang Trung command edges. A future edge needs source-specific evidence for his command role. |
| **Lý Thường Kiệt** | Central to Tống–Việt events, but those events are entangled with preserved disputes over chronology and outcome (including Ung Châu and Như Nguyệt). Deferred rather than normalized into a simplified military graph. |
| **Nguyễn Trãi** | Appears in the 1426/1428 records; `vn-nguyen-trai-1427` itself was re-identified and retains a misleading slug. Needs event-scope and authorship/advice evidence before graph integration. |
| **Individual 1963 coup generals** | The role-scoped provisional group exists, but individual participants and responsibility allocations are not yet modeled. Adding named generals requires person-level evidence and careful separation of coup participation, command, and later killing responsibility. |
| **Văn Lang / Âu Lạc rulers and polities** | Chronology and state formation are preserved as traditional/disputed archaeological-historiographical problems. They require explicit traditional/disputed modeling rather than ordinary approved entities. |
| **Corrupt year-100 records** | `vn-to-ruong-moi-mau-nop-100-thang-thoc-100`, `vn-ky-binh-co-hon-2-000-chien-ma-tuong-binh-co-hon-100-tho-100`, and `vn-tuong-nha-tong-bat-hon-100-nguoi-lam-loan-tra-lai-cho-d-100` remain `historical_status: uncertain`, cite only pending generic reference entries, and carry status notes saying the original “năm 100 Bắc thuộc” assignment is corrupt. They are excluded from graph extraction. |
| **`vn-ly-thanh-tong-1054` entities** | The event is excluded because its summary says Lý Thánh Tông died and then identifies successor Nhật Tôn as Lý Thái Tông; Nhật Tôn is conventionally associated with Lý Thánh Tông. No entity or renaming edge should be derived until the canonical record is corrected. |
| **Broad concepts such as independence, colonialism, Confucianism, or monarchy** | The taxonomy permits `concept`, but no concept entities are currently present. Concept edges would be broad interpretive claims and need a separate evidence design. |

## Rules for future resolution work

1. Resolve names in the scope of a documented event or relationship; do not
   create authority records in the abstract.
2. Prefer personal-name nodes with regnal/honorific variants when one continuous
   individual is clearly supported, but preserve the event's natural wording in
   notes.
3. Split polities when institutions are genuinely distinct; do not split merely
   because a quốc hiệu changed, and do not merge merely because modern names are
   related.
4. Keep uncertain, traditional, partial, and disputed states visible. Never
   normalize them to `supported` to improve graph completeness.
5. Add an entity only when at least one typed, evidence-linked edge needs it.
   An important person or place can remain absent from the initial graph without
   implying unimportance.
