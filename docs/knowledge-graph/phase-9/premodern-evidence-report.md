# Phase 9 pre-modern evidence report

Date: 2026-12-25

## Work completed

### Hai Bà Trưng and Mã Viện

`vn-hai-ba-trung-40` now has independently assessable claims for event
identity, chronology, participants, and location. `vn-ma-vien-43` now has
identity, chronology, and actions claims. The actions assessment is `partial`
because the registered Hậu Hán thư section supports the outcome of the campaign
but not every battlefield detail in the modern summary.

### Đại Cồ Việt, Hoa Lư, and the early Lý transition

`vn-dai-co-viet-968`, `vn-hoa-lu-capital-968`, `vn-ly-cong-uan-1009`, and
`vn-thang-long-1010` now have structured claims grounded in Đại Việt sử ký
toàn thư Bản kỷ 1–2. The claims deliberately preserve year-only and lunar
precision. No traditional chronology was promoted to exact modern dating.

The Hoa Lư record's canonical type was corrected from `cultural_event` to
`political_change`, matching the Phase 7 recommendation and the political act
of establishing a capital.

### Đống Đa 1789

`vn-dong-da-1789` now has structured claims for identity, chronology,
participants, principal actions, and outcome. The already registered museum
source `src-baotanglichsutphcm-040` was added to the canonical event citation
list with a scoped note. This resolves the Phase 8 canonical-wiring debt for
the four graph relationships that already relied on the museum source.

## Assessment provenance

All new assessments are automated editorial assessments:

```yaml
reviewer: devin-cli
reviewer_type: automated
assessed_at: '2026-12-25'
```

They are not represented as independent human expert review.

## Canonical integration

- No new events were created.
- No new sources were registered.
- Existing source IDs were reused.
- The museum source was wired into the canonical Đống Đa citations.
- Bản kỷ 3 was wired into canonical citations for `vn-nhu-nguyet-1077` and
  `vn-temple-of-literature-1070` because graph expansion relied on that
  registered source.
- Review records for the seven selected events now mark
  `assessments.sources: claim_assessed` while retaining their original
  automated review provenance.
