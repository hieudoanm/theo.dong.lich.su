# Phase 2 migration report — v2 → v3

Date: 2025-12-24 · Tool: `tdls-data migrate` (`migration.py`) ·
Input: `events/vietnam.yaml` @ schema_version 2 (505 events) ·
Output: schema_version 3, same file (deterministic, idempotent-safe:
re-running on v3 raises an error).

## Statistics

| Metric | Count |
|---|---|
| Events migrated | 505 (all slugs preserved, none renamed/removed) |
| Source registry entries | 7 (from unique URLs; all `verification: pending`) |
| Citations created | ~560 `{source: id}` refs, no fabricated `supports`/locators |
| `date.precision` | month: 292, year: 213 |
| `date.certainty` | established: 219, approximate: 283, traditional: 2, disputed: 1 |
| `historical_status` | established: 502, traditional: 2, disputed: 1 |

## Type distribution (heuristic classifier)

political_change 185 · military_campaign 152 · cultural_event 35 ·
administrative_change 31 · dynastic_transition 27 · revolt 18 ·
battle 16 · scientific_event 10 · treaty 8 · social_movement 7 ·
economic_event 6 · law 3 · disaster 3 · diplomatic_event 2 · other 2

## Migration rules applied

1. `year`/`month`/`date_label` → `date.{start,precision,certainty,
   calendar,display}`; `display` = old `date_label` verbatim.
2. **Months**: single-event-year months → `certainty: established`.
   Multi-event-year months → kept as data but `certainty: approximate`
   (they existed for v2 ordering and cannot be verified post-hoc),
   **except** a 10-slug allowlist of textbook-documented months
   (`ESTABLISHED_MONTH_SLUGS` in `migration.py`: Tết Offensive, Điện
   Biên Phủ, Geneva, Hanoi liberation, Gulf of Tonkin, Fall of Saigon,
   Japanese coup, August Revolution, Independence Declaration,
   Treaty of Saigon).
3. Prehistoric (`tien-su`) + early (`van-lang-au-lac`) eras →
   `certainty: approximate` (archaeological estimates).
4. Legendary chronology (`vn-van-lang-2879`, `vn-au-lac-257`) →
   `historical_status: traditional` + `status_note`.
5. `vn-nguyen-anh-xung-vuong-1780` → `historical_status: disputed` +
   `status_note` (1777 vs 1780 sources conflict).
6. URLs → registry `src-<host>-<nnn>` ids; encyclopedias get
   `source_type: reference` + `language`; **no titles, authors,
   locators, or verification claims were fabricated** — everything is
   `verification: pending`.
7. `type` assigned by keyword classifier over title+tags; `other`
   fallback.

## Events requiring manual review

- **2 events** fell back to `type: other` (`vn-u23-asian-cup-2018`,
  `vn-seagames-31-2022` — sports events; taxonomy has no `sports`
  type, consider adding or mapping to `cultural_event`).
- **~283 events** carry `certainty: approximate` dates — mostly
  ordering-derived months on shared years. Some are actually correct
  (e.g. well-documented battles) but lack per-event verification;
  Phase 3 should promote verified months to `established`.
- **7 sources** all `verification: pending` — the dataset relies on
  only 7 unique URLs (3 encyclopedias, ASEAN, WTO, Britannica);
  per-claim `supports`/`locator` attribution is future work.
- **`political_change` (185) and `military_campaign` (152)** dominate —
  classifier is coarse; a manual type-review pass is recommended before
  any UI surfaces `type`.
- 12 events still link `wiki` to year articles; `citations` do not yet
  encode *which* claims each source supports.

## Before/after example

```yaml
# v2
- slug: vn-tet-offensive-1968
  title: Tổng tiến công Tết Mậu Thân
  year: 1968
  month: 1
  date_label: tháng 1 năm 1968
  era: khang-chien
  summary: …
  tags: [war]
  sources: [https://www.britannica.com/place/Vietnam]
  wiki: https://en.wikipedia.org/wiki/Tet_Offensive
  difficulty: 2

# v3
- slug: vn-tet-offensive-1968
  title: Tổng tiến công Tết Mậu Thân
  era: khang-chien
  type: military_campaign
  historical_status: established
  date:
    start: {year: 1968, month: 1}
    end: null
    precision: month
    certainty: approximate        # ordering-derived month, unverified
    calendar: gregorian
    display: tháng 1 năm 1968
  summary: …
  tags: [war]
  citations:
  - source: src-britannica-com-001
  wiki: https://en.wikipedia.org/wiki/Tet_Offensive
  difficulty: 2
```

The generated JSON still emits `year: 1968`, `month: 1`,
`date_label`, and `sources: [url]` so the frontend contract is
unchanged.
