# Phase 7 — Historical Evidence Verification: Earlier Vietnamese History

Phase 7 extends the claim-level evidence verification programme of Phase 5
to earlier Vietnamese history: prehistoric cultures, early states, Chinese
domination, resistance movements, and dynastic history through the Nguyễn
transition.

The dataset is exclusively Vietnamese history. Foreign sources are acceptable
evidence only when they are the strongest available primary or official
records for a Vietnamese claim; Vietnamese institutional sources are
preferred first (see `source-verification-guidelines.md` §1).

## Scope and allocation

116 of 473 events are allocated to four research agents
(`phase-7-allocation.yaml`):

| Agent | Scope | Events |
| --- | --- | --- |
| `ancient-vietnam` | Prehistoric cultures, Văn Lang, Âu Lạc, Cổ Loa, Triệu Đà/Nam Việt, Óc Eo/Lâm Ấp, early neighbouring-state relations | 21 |
| `chinese-domination` | Bắc thuộc periods, Trưng Sisters, Bà Triệu, Lý Bí/Vạn Xuân, Triệu Việt Vương, Phùng Hưng, other uprisings, Khúc/Ngô Quyền transition | 34 |
| `early-independent` | Ngô–Đinh–early Lê, Lý dynasty: succession, consolidation, Đại Cồ Việt→Đại Việt, Tống/Chiêm wars | 25 |
| `later-medieval` | Later Trần, Hồ, Ming occupation/Lam Sơn, Lê sơ, Mạc, Lê–Trịnh, Nguyễn lords, Tây Sơn, Gia Long | 36 |

The remaining 337 earlier-history events are `excluded` (deferred to future
phases — the 60–100 target prioritises evidence quality over coverage) and
the 20 Phase-5-verified modern events are `already_reviewed`.

## Method

Each agent works independently and produces an isolated report under
`docs/data-quality/phase-7/`. Agents do not edit canonical files
(`events/vietnam.yaml`, `reviews/vietnam.yaml`, source registries). The
coordinator validates every proposal, resolves conflicts, integrates
accepted changes, updates review records, and runs the full pipeline.

## Evidence standards

- Sources are assessed per the Phase 4–5 lifecycle: discovered →
  metadata_verified → content_accessed; claim outcomes live on citations
  (`referenced`/`accessed`/`supports`/`partial`/`contradicts`/
  `cannot_assess`).
- For ancient and early medieval events, agents must distinguish:
  archaeologically supported evidence, near-contemporary written records,
  later chronicles (Đại Việt sử ký toàn thư, Khâm định Việt sử Thông giám
  cương mục), traditional/legendary accounts, and modern scholarly
  interpretation.
- Traditional chronicle dates are not automatically established; legendary
  rulers are not presented as securely documented individuals.
- No fabricated authors, dates, page numbers, quotations, or archaeological
  findings. Uncertainty is a valid research outcome.

## Integration rules

- Only existing slugs may be researched; no new events.
- Proposed title/summary/date/type/status changes are recorded per event in
  each agent report and applied by the coordinator after cross-agent review.
- `historical_status` uses the existing vocabulary (`established`,
  `disputed`, `traditional`, `uncertain`); `traditional` is the correct
  status for events known mainly through later chronicle tradition.
- Review records are updated to reflect actual assessments; automated
  reviewer identities remain distinguishable from human reviewers.

## Non-goals

No new events, no other countries, no knowledge graph, no frontend changes,
no wholesale rewriting without evidence, no forcing traditional chronology
into false precision.
