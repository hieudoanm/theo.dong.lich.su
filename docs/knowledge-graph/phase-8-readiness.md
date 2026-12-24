# Phase 8 readiness assessment — Vietnamese historical knowledge graph

Date: 2026-12-24. This report is based on direct inspection of
`packages/data/events/vietnam.yaml`, `packages/data/reviews/vietnam.yaml`,
the Python validation package, the landing application, Phase 5–7 reports,
and the CI workflow.

## Measured dataset state

| Measure | Count / state |
|---|---:|
| Canonical historical events | **467** |
| Historical eras | **13** |
| Review records | **467/467** |
| Source-registry entries | **70** |
| Sources with `content_accessed` verification | **63** |
| Sources still `pending` | **7** |
| Events with structured claim-level evidence | **27** |
| Structured factual claims | **123** |
| Structured claim assessments | **125** |
| Positively supporting structured assessments | **121** |
| Events with at least one positively supported structured claim | **27** |
| Events whose structured claims are all positively supported | **24** |
| Events with only partial, disputed, or unresolved structured-claim outcomes | **3** |
| Events with identity assessment present | **343** |
| Events with date assessment present | **203** |
| Events with content/summary assessment present | **321** |
| Events with source assessment present | **343** |
| Review records with non-empty open questions | **75** |

The count "events with at least one positively supported structured claim" is
larger than the count of events whose complete claim set is positive. The
three mixed/unresolved structured-evidence events are the two Gulf of Tonkin
records and Linebacker II.

## Review-status distribution

`fully_reviewed` 41; `content_reviewed` 266; `date_reviewed` 21;
`partially_reviewed` 11; `disputed` 4; `needs_source` 63; `not_reviewed` 61.
These are editorial workflow states, not historical-truth states.

`historical_status` in the event data is `established` 452, `traditional` 6,
`disputed` 4, and `uncertain` 5.

## Evidence limitations relevant to graph construction

1. Structured claim-level evidence is concentrated in modern history
   (1946–1975, plus one later event). Phase 7 reviewed earlier history but did
   not wire most pre-modern citations into per-claim assessment records.
2. The generic encyclopedia/wiki source entries `src-*-001` through
   `src-*-007` remain `pending`; they must not be treated as positive support
   for production relationships.
3. Several pre-modern events cite only those pending reference entries even
   where their editorial review is otherwise useful.
4. `vn-ly-thanh-tong-1054` contains an internally suspect succession sentence:
   it says Lý Thánh Tông died and then identifies the successor Nhật Tôn as
   Lý Thái Tông. Nhật Tôn is conventionally associated with Lý Thánh Tông,
   so this event is excluded from the first graph pending correction.
5. The three corrupt "year 100" records remain questionable/uncertain.
6. Phase 7 preserved disputes include Văn Lang/Âu Lạc chronology, Ung Châu
   dual dating, Như Nguyệt outcome, Trịnh–Nguyễn first-strike responsibility,
   the Hồng Đức code year, and the dating of the twelve sứ quân.
7. All existing structured claim assessments are automated; none are human
   historical peer review. Graph statuses therefore describe traceability to
   assessed evidence, not independent scholarly certification.

## Existing entity-like material

The canonical event schema has no participant or relation fields. Reusable
entity-like information exists in titles, summaries, structured participant
claims, places named in summaries, dynasty/event titles, and reviewed source
records. Important normalization problems include:

- regnal names versus personal names (for example Lý Công Uẩn/Lý Thái Tổ;
  Nguyễn Huệ/Quang Trung; Nguyễn Phúc Ánh/Gia Long);
- polity renaming and continuity (Đại Cồ Việt/Đại Việt/Việt Nam);
- modern versus historical place names (Thăng Long/Hà Nội; Sài Gòn/Thành phố
  Hồ Chí Minh);
- organizations described by role rather than formal name (the 1963 coup
  generals, Vietnamese/French force groupings);
- foreign belligerents that matter only in relation to Vietnamese history;
- traditional figures whose identity is inseparable from legend.

## Inclusion criteria for the initial graph

An initial production relationship may be included only when all of the
following hold:

1. Its endpoints are approved or explicitly provisional/ambiguous graph
   entities.
2. It uses a controlled relationship type.
3. It references at least one existing canonical event slug and one existing
   source-registry ID.
4. Any positively supported evidence references a `content_accessed` source.
5. Where a structured claim or assessed citation directly covers the edge, the
   reference includes that claim/citation context; otherwise the limitation is
   explicit in the edge note.
6. Traditional, disputed, partial, and unresolved states are preserved rather
   than normalized into `supported`.
7. No edge is inferred merely from entity co-occurrence.

## Eligible evidence-backed subset

The first graph intentionally uses a conservative subset rather than maximum
coverage:

- **Modern anchor:** independence, the 1946 negotiations/resistance,
  State of Vietnam, the 1955 referendum/proclamation, Điện Biên Phủ, Hà Nội
  1954, the 1963 coup context, Khe Sanh, and Linebacker II.
- **Pre-modern anchor:** Hai Bà Trưng/Mã Viện evidence from Hậu Hán thư;
  Đại Cồ Việt/Hoa Lư and the Lý dynastic transition/capital move evidence
  from Đại Việt sử ký toàn thư; Ngọc Hồi–Đống Đa evidence from the museum
  source already in the registry.

Exactly **24 modern events** have clean structured claim support, but not
every clean event yields a specific typed relationship without additional
interpretation. The conservative pre-modern anchor set contains **7 events**:
`vn-hai-ba-trung-40`, `vn-ma-vien-43`, `vn-dai-co-viet-968`,
`vn-hoa-lu-capital-968`, `vn-ly-cong-uan-1009`, `vn-thang-long-1010`, and
`vn-dong-da-1789`. Three additional events (`vn-independence-declaration-1945`,
`vn-dien-bien-phu-1954`, and `vn-chien-dich-dien-bien-phu-tren-khong-1972`) are
usable for narrowly scoped edges even though they are outside the strict
"all structured claims positive" modern subset. Under that explicit initial
eligibility definition there are **34 eligible events**. The first integrated
graph uses **16 canonical events** as represented event entities; the remaining
eligible events are documented as future expansion rather than force-fitted.

## Readiness decision

The repository is ready for an **initial conservative graph layer**, not for
automatic extraction or dataset-wide graph completion. The first graph must be
hand-integrated, evidence-linked, and explicitly incomplete. Automatic entity
extraction may propose candidates but must not merge identities or create
historical edges without human-reviewed evidence references.
