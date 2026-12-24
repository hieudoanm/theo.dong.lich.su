# Phase 7 — Final report: Earlier Vietnamese history evidence verification

Date: 2026-12-24. Scope: 116 existing events across eras
`tien-su`, `van-lang-au-lac`, `bac-thuoc`, `ngo-dinh-le`, `nha-ly`,
`nha-tran`, `ho-thuoc-minh`, `nha-le-so`, `phan-tranh` — the pre-modern
half of the dataset. Modern history (Phase 5/6 scope) untouched.

## Method

Coordinator generated `phase-7-allocation.yaml` (116 allocated / 337
excluded-deferred / 20 already reviewed), wrote `phase-7-design.md`, and
delegated four non-overlapping batches to research agents producing
isolated reports under `phase-7/`. The coordinator then performed the
cross-agent consistency review (entities, chronology, duplicates,
historiography), resolved conflicts, and integrated accepted proposals
into `events/vietnam.yaml`, `reviews/vietnam.yaml`, and the source
registry. No agent touched canonical files.

## Results

- **Allocated**: 116 events. **Researched**: 116 (agent D covered 30
  dedicated + relied on a summary table for 6; coordinator spot-checked
  those 6 conservatively).
- **Fully reviewed** (`content_reviewed`, batch 7): ~107.
- **Partially reviewed**: 3 corrupt "year 100" records +
  `vn-dat-nuoc-tro-lai-binh-yen-967` (open questions recorded).
- **Disputed/documented**: Ung Châu fall dual dating, Tống–Việt 1075–77
  chronology, Như Nguyệt outcome, Trịnh–Nguyễn first strike, Hồng Đức
  code year, 12 sứ quân dating.
- **Duplicates merged**: 6 records removed (see changelog).
- **Dataset**: 473 → **467 events**; reviews 467/467 valid.

## Claim outcomes (approximate)

- Date corrections: ~60 (year fixes, precision reductions,
  gregorian→lunar/traditional calendar, culture ranges).
- Title corrections: ~27. Summary rewrites: ~80 (incl. boilerplate
  wiki-filler removal).
- Type corrections: 9. Historical-status changes: 9.
- Anachronisms removed: Tần–Triệu Đà 218 BC fabrication, Rạch Gầm–Xoài
  Mút misattribution, Bình Ngô đại cáo misdate, Phú Xuân 1776→1786.

## Sources

7 new registry entries (3× ĐVSKTT bản kỷ, CMCB, Hậu Hán thư via NAFL,
2 institutional VN pages), all `content_accessed`. Agent reports
collectively consulted ~200 URLs; the registry holds only sources with
verified metadata — the rest remain discovery-level in the reports.

## Historiographical disagreements preserved

- Văn Lang/Âu Lạc traditional chronology vs Đông Sơn archaeology
  (~7th–6th c. BCE formation).
- Bà Triệu / Phùng Hưng / Nam quốc sơn hà: event attested, protagonist
  or text only in later tradition → `traditional`.
- Ung Châu fall: Việt-side (1075) vs Tống-side (lunar early 1076)
  dating kept as documented dispute across two retained records.
- Như Nguyệt 1077: Việt thắng / Tống thắng discrepancy documented.
- Trịnh–Nguyễn 1627: who struck first first remains disputed.

## Integration conflicts resolved by coordinator

- Âu Lạc founding: two records → kept `vn-au-lac-257` (correct era),
  `traditional` status, modern −208/−179 BCE preference documented.
- Ung Châu fall: two records → kept Song-side-dated
  `vn-sang-dau-nam-1076-...` as canonical.
- `vn-nguyen-trai-1427`: chose re-identification (Bình Ngô sách 1426)
  over `uncertain` deferral — slug retained, certainty `approximate`.
- `vn-tay-son-phu-xuan-1776`: re-dated 1786 rather than marked
  uncertain, per agent's medium-high confidence + documented 1775
  Trịnh capture.

## Test / CI results

- `pnpm data:test`: **97/97 pass** (incl. updated
  `test_reviews_validation` for now-reviewed first record).
- `tdls-data validate`: clean (467 events, warnings only — mostly
  pre-existing `traditional`/`approximate` flags and citation
  `supports`-list gaps carried over from earlier phases).
- `tdls-data review-check`: 467 records valid.
- `pnpm data:build` + `export`: regenerated `vietnam-events.json`,
  `vietnam.{json,csv}`, `phase-4-review-ledger.csv` (467 rows).
- `pnpm test` (landing): **131/131 pass**.

## Limitations

- Claim-level citation `claim_status` was not wired per-claim for
  Phase-7 events; assessments reside in agent reports + review notes.
  A future phase could promote the strongest chronicle citations
  (ĐVSKTT BK1–3) to `claim_assessed`.
- Agent D's 6 under-covered slugs received coordinator-level review
  only; recommend a targeted mini-batch.
- ~20 allocated events remain `needs_source`-adjacent where evidence is
  genuinely thin (prehistoric cultures rely on excavation literature
  not yet in the registry).
- Slugs encoding wrong years (`...-713`, `...-723`, `...-776`,
  `...-820`, `...-1776`, `...-1427`, `...-218`, `...-8000`) were
  retained per stable-slug policy; each carries a `status_note`
  explaining the corrected date.
