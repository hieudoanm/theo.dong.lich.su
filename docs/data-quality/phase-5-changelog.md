# Phase 5 — Changelog

## Review-system integrity

- Strengthened `validate_reviews()` completeness and metadata validation.
- Added regression tests for missing, duplicated, and unknown review records.
- Integrated `tdls-data review-check` into CI.
- Corrected explicit content-assessment mapping so reviewer decisions are not
  replaced by heuristics.
- Documented automated reviewer provenance for `devin-phase3` and
  `devin-cli`.
- Added regression coverage for review metadata, controlled vocabularies, and
  assessment states.

## Chronology and validation

- Added real calendar validation for Gregorian month/day combinations,
  including leap years.
- Added certainty-aware chronological sorting: only established Gregorian
  precision contributes month/day ordering components.
- Added deterministic slug tie-breaking for equal chronological positions.
- Added chronology regression tests for established, approximate, disputed,
  traditional, BCE, range, same-year, same-month, and unknown-precision dates.
- Preserved legacy export compatibility while keeping structured certainty in
  the v3 model.

## Evidence reporting

- Extended `review-report` with source lifecycle counts, citation counts,
  claim-level counts, events with all important claims assessed, and unresolved
  evidence gaps.
- Added regression tests for source/citation lifecycle combinations and
  evidence-report accuracy.

## Source registry

The registry grew from 7 broadly scoped references to 30 entries:

- 23 sources are `content_accessed`;
- 7 legacy broad references remain `pending`;
- 20 registry entries are Vietnamese-language sources;
- 16 of the 23 assessed batch citations use Vietnamese-language sources.

Unused foreign references introduced during research were removed rather than
kept for registry inflation. Foreign official/primary evidence was retained
only where it is currently the strongest evidence for a Vietnamese historical
claim.

## Batch 1 evidence changes

Twenty existing modern Vietnamese events received claim-level evidence
assessment. Sixteen of the twenty have at least one assessed Vietnamese source.

Notable corrections:

- `vn-national-assembly-1946` now identifies 2 March 1946 as the first session
  of Quốc hội khóa I rather than conflating it with the 6 January election.
- `vn-ho-chi-minh-trail-1959` was upgraded from month precision to 19 May 1959
  using the Vietnamese military-press account of Đoàn 559.
- `vn-tet-offensive-1968` no longer repeats force and target counts when the
  preferred Vietnamese source supports the opening timing but not those exact
  figures.
- `vn-geneva-accords-1954` now uses the Vietnamese Ministry of Foreign Affairs
  treaty database for the 20 July cessation-of-hostilities agreement and keeps
  the separate 21 July final declaration distinct.
- `vn-first-indochina-war-1946`, `vn-dien-bien-phu-1954`,
  `vn-paris-accords-1973`, and `vn-fall-of-saigon-1975` now rely on Vietnamese
  institutional sources instead of foreign exhibition chronologies.
- `vn-my-lai-1968` has Vietnamese corroboration plus the foreign investigative
  Peers report.
- `vn-chien-tranh-bien-gioi-phia-bac-1979` has a Vietnamese source for the
  17 February outbreak and foreign specialist evidence for the exact 16 March
  end date.
- `vn-cambodia-invasion-1978` preserves the difference between the foreign
  exact-date evidence and the Vietnamese framing of the southwestern border
  war.

## Documented unresolved cases

- `vn-agent-orange-1961` remains `partially_reviewed`: FRUS confirms December
  1961 authorization/preparation for initial defoliant operations but does not
  establish that this was the first use specifically of Agent Orange.
- `vn-gulf-of-tonkin-1964` remains `disputed`: the 2 August incident and the
  reported/alleged 4 August incident are not evidentially equivalent.

## Validation state

At the documentation point:

- 473 events in 13 eras validate successfully;
- 473/473 review records validate successfully;
- 89/89 data pytest tests pass;
- 131/131 frontend Vitest tests pass;
- the production static build succeeds with 494 pages;
- no added event or country expansion was introduced.
