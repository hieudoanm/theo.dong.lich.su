# Phase 2 design — Historical Data Model v2 (schema_version 3)

Status: approved-for-implementation · Supersedes ad-hoc v2 dating in
`packages/data/events/vietnam.yaml`.

## 1. Current model limitations

- `year` + optional `month` + `date_label` cannot express approximate,
  disputed, traditional, ranged, or unknown dates.
- The "shared year ⇒ distinct months" rule forces invented month
  precision purely for ordering.
- `sources: string[]` is a bag of URLs with no title, type, language,
  locator, or statement of *what* each source supports.
- `summary` mixes event description with biography/background.
- No event-type semantics (`tags` are topic labels, not event kinds).
- `schema_version: 2` is declared but not enforced.

## 2. Proposed event schema (v3)

```yaml
schema_version: 3

sources:                       # top-level registry, shared across events
  - id: src-vi-niên-biểu
    title: Niên biểu lịch sử Việt Nam        # optional; never fabricated
    url: https://vi.wikipedia.org/wiki/…
    source_type: reference                   # primary|secondary|reference|archival|academic|other
    language: vi                             # optional, ISO-639-1
    verification: pending                    # pending|partial|verified

eras: [ …unchanged… ]

events:
  - slug: vn-bach-dang-938                  # stable, kebab-case
    title: Trận Bạch Đằng năm 938
    era: ngo-dinh-le
    type: battle                             # controlled taxonomy (§5)
    historical_status: established           # established|disputed|traditional|uncertain
    status_note: null                        # optional free text
    date:
      start: {year: 938, month: 4}          # year required unless precision=unknown
      end: null                             # {year,month?,day?} for ranges
      precision: month                       # day|month|year|decade|century|range|unknown
      certainty: established                 # established|approximate|disputed|traditional|uncertain
      calendar: gregorian                    # gregorian|lunar|traditional
      display: "tháng 4 năm 938"            # human label; drives legacy date_label
    summary: …                               # describes the event itself
    context:                                 # optional; never required
      background: …
      outcome: …
      significance: …
    tags: [war]
    citations:
      - source: src-vi-niên-biểu
        supports: [date, summary]           # optional; absent = unverified reference
        locator: "mục năm 938"              # optional
        note: …                              # optional
    wiki: https://en.wikipedia.org/wiki/…    # discovery link, not a citation
    difficulty: 3
```

Removed from v3 YAML: top-level `year`, `month`, `date_label`,
`sources` (URL list). All survive in the *generated* JSON as derived
legacy fields (§7).

## 3. Date representation

- `date.start.year`: integer, **never 0**. Negative = BCE (astronomical
  convention is *not* used: −1 = 1 BCE … there is no year 0; the UI
  already renders `N TCN`).
- `month`/`day` allowed only when `precision` permits (`month` ⇒
  precision ∈ {month, day}; `day` ⇒ precision = day).
- `precision` = finest granularity the evidence supports:
  `day` < `month` < `year` < `decade` < `century`; `range` when `end`
  is set; `unknown` when chronology cannot be fixed (then `start` may
  be `null` and legacy `year` exports as `null`).
- `certainty` qualifies *how* the date is known:
  `established` (documented), `approximate` ("khoảng", ordering hints),
  `disputed` (competing dates), `traditional` (legendary/annalistic
  chronology, e.g. Văn Lang −2879), `uncertain`.
- `calendar`: `gregorian` default; `lunar`/`traditional` reserved for
  explicitly attested non-Gregorian expressions; `display` preserves
  the original wording when conversion is uncertain.
- `end` set ⇒ `precision: range`; ordering uses `start` for the sort
  anchor, `end` is display/provenance only.

### Chronological ordering

Three layers kept separate:

1. **Historical date** — `date.*` as recorded.
2. **Sort anchor** — computed at export: `start.year` plus a fractional
   month component only when an *established* month exists. No field in
   YAML exists solely for ordering.
3. **Presentation order** — deterministic `(sort_key, slug)`.

Events with identical sort keys are treated by the game as an
interchangeable placement range (current behaviour already does this:
`findInsertionRange` groups by `year` only). Same-year events no longer
need distinct months.

## 4. Event semantics

`type` (required, controlled vocabulary):

`battle`, `military_campaign`, `political_change`, `dynastic_transition`,
`revolt`, `diplomatic_event`, `treaty`, `law`, `cultural_event`,
`scientific_event`, `economic_event`, `social_movement`,
`administrative_change`, `disaster`, `other`

`tags` remain topic labels and stay orthogonal (type `battle` + tag
`war`/`politics` is normal). `historical_status` qualifies the *event*;
`date.certainty` qualifies only the *date* — an event can be
`established` with a `disputed` date.

`context` is optional and holds background/outcome/significance so
`summary` can stay event-focused. Nothing is back-filled
automatically.

## 5. Provenance

- `sources` registry: `id`, `url` (required, valid http(s)), optional
  `title`, `source_type` (`primary|secondary|reference|archival|
  academic|other`), `language`, `verification`
  (`pending|partial|verified`).
- `citations[]` on events reference `source` ids; `supports` lists the
  claims (`date`, `title`, `summary`, `context`, `type`,
  `historical_status`) the source is *asserted* to back; `locator` and
  `note` optional. A citation without `supports` is legal but warns —
  it means "referenced, support unverified".
- `wiki` remains a top-level discovery link, **not** a citation.
- Migration never fabricates titles/authors/locators: URLs keep their
  registry entries with `verification: pending`.

## 6. Validation (v3)

`schema_version` dispatch in `validate_bundle`:

- `2` → legacy rules (unchanged, still tested).
- `3` → new rules; anything else → fatal "unsupported schema_version".

Fatal errors: bad YAML, unsupported version, duplicate slugs/source
ids, missing required fields, invalid enum values, year 0, invalid
date component/precision combinations, `end < start`, citations to
unknown source ids, invalid URLs, invalid era refs, bad tags.

Warnings (non-fatal): citations without `supports`/`locator`,
`verification: pending` sources, `certainty != established`,
`historical_status != established`, `summary == title`, shared
boilerplate summaries, year-outside-era, wiki→year-article, generic
chronology source over-use.

## 7. Backward compatibility

The generated `vietnam-events.json` keeps every legacy field:

| Legacy field | Derived from |
|---|---|
| `year` | `date.start.year` (`null` if unknown) |
| `month` | `date.start.month` only when precision ≥ month |
| `date_label` | `date.display` |
| `sources` | flattened `url`s of the registry |
| `summary`, `tags`, `wiki`, `difficulty`, `era`, `slug`, `title` | unchanged |

plus new optional fields: `date`, `type`, `historical_status`,
`status_note`, `context`, `citations`, and top-level `sources`
(registry). Landing's `HistoricalEvent` gains these as optional;
`formatYear(null)` → `'????'`; sorting falls back to `year ?? +∞`.
The game UI is unchanged — richer data is available to detail pages
later without a breaking migration.

CSV gains columns: `type`, `historical_status`, `date_precision`,
`date_certainty`, `date_display`, `citations` (source ids `; `-joined).
Legacy columns unchanged.

## 8. Migration strategy

`tdls-data migrate` (module `migration.py`, deterministic, idempotent):

1. `year`→`date.start.year`; `month`→`date.start.month` **only** when
   the month is historically attested — detected via `date_label`/
   title containing the month, plus a small reviewed allowlist.
   Ordering-only months (Phase-1 shared-year assignments without
   documentary evidence) migrate as `precision: month,
   certainty: approximate`.
2. `date_label`→`date.display`; `precision` inferred
   (month present→month else year); `certainty: established` default.
3. URLs→registry entries (`src-` + slugified domain/path),
   `verification: pending`, `source_type: reference` for known
   encyclopedias else omitted; per-event `citations: [{source: id}]`
   (no fabricated `supports`).
4. `type` assigned by a conservative keyword classifier over
   title+tags; fallback `other`; every assignment lands in the
   migration report's review list.
5. `historical_status`/`certainty` overrides for documented cases:
   Văn Lang/Âu Lạc legendary chronology → `traditional`; Nguyễn Ánh
   xưng vương 1780 → `disputed`; prehistoric archaeology →
   `certainty: approximate`.
6. Emits `phase-2-migration.md` statistics + review list; preserves
   all slugs; round-trip test proves no field loss.

Pilot: the 8 archetypes from the spec are migrated first and
hand-checked before the full run.

## 9. Risks / open decisions

- **Month provenance is partially unknowable** post-Phase-1: months in
  `date_label`/title are treated as attested; the rest become
  `approximate`. Documented in the migration report.
- **`type` classifier accuracy** — heuristic; `other` fallback and a
  review list rather than pretending precision.
- **Registry `title`s** stay empty where unknown — display falls back
  to hostname in UI.
- **`unknown` dates** are schema-supported but unused by the current
  dataset; `year: null` handling is future-proofing only.
- **Era bounds** unchanged; era-level dating stays year-granular.
