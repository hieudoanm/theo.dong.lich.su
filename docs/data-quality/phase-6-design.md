# Phase 6 — Historical Evidence Verification: Design

Phase 6 extends the Vietnam-only evidence programme to Batch 2: 24 existing
events from 1946–1975. Its central design change is a **structured factual
claim model**. The broad Phase 5 citation dimensions remain for compatibility,
but they are no longer the most precise evidence trail.

The objective is evidentiary reliability, not maximising the number of events
labelled `fully_reviewed`.

## 1. Scope

Batch 2 covers existing events only. No events were added and no non-Vietnamese
history was introduced. The phase also corrected the two principal unresolved
Phase 5 cases:

- `vn-agent-orange-1961`;
- `vn-gulf-of-tonkin-1964` and the overlapping 4 August record.

The concurrently integrated Phase 7 work reduced the canonical dataset from
473 to 467 events by removing six duplicate pre-modern records. Phase 6
inventory therefore uses **467** as the current dataset total; it does not
restore those duplicates.

## 2. Structured claims

Phase 5 citations could say that a source supported broad dimensions such as
`date`, `summary`, or `historical_status`. That was insufficient when a summary
contained several factual statements or when a source supported one part of an
event but contradicted another.

Phase 6 adds optional `claims` to each event:

```yaml
claims:
  - id: chronology
    category: date
    text: Chiến dịch diễn ra từ 16 tháng 9 đến 14 tháng 10 năm 1950.
    assessments:
      - source: src-qdnd-vn-038
        locator: Đoạn mở đầu về chiến dịch 16/9–14/10/1950
        status: supports
        reviewer: devin-cli
        reviewer_type: automated
        assessed_at: '2026-12-24'
        note: Nguồn xác nhận khoảng thời gian chiến dịch.
```

A claim is independently assessable. Multiple assessments may be attached to
the same claim, including contradictory assessments. The model deliberately
remains YAML data rather than a database or knowledge graph.

### Claim fields

- `id` — lowercase kebab-case identifier unique within the event;
- `category` — one of `event_identity`, `date`, `location`, `participants`,
  `actions`, `outcome`, `historical_interpretation`, or `terminology`;
- `text` — the factual statement being assessed;
- `assessments` — source-level evaluations of that exact statement.

### Assessment fields

- `source` — registered source identifier;
- `locator` — actual document, section, passage, page, or archival locator when
  known;
- `status` — `supports`, `partial`, `contradicts`, or `cannot_assess`;
- `reviewer` — actual review identity;
- `reviewer_type` — `automated` or `human`;
- `assessed_at` — real ISO calendar date;
- `note` — limitation or explanation.

A structured assessment requires the referenced source to be
`content_accessed`. Automated-looking identities cannot be marked as human
review.

## 3. Relationship to legacy citations

Citations remain useful as event-to-source provenance and for the broad Phase 5
claim dimensions. They are not removed or mass-migrated. New Batch 2 research
uses both layers:

1. a broad citation records that the source was assessed for the event;
2. structured claims record which exact factual statements the source supports,
   partly supports, contradicts, or cannot assess.

This avoids a large migration performed only for architectural elegance. Older
events can adopt structured claims incrementally as they are researched.

## 4. Evidence confidence reporting

`evidence_report()` now distinguishes research coverage from positive support.
A claim with an assessment is covered, but it is not positively supported unless
its conservative rollup is `supported`.

Rollup rules:

- `supports` only: `supported`;
- any `partial` without contradiction: `partially_supported`;
- any `contradicts` without direct positive conflict: `contradicted`;
- both `supports` and `contradicts`: `conflicting`;
- only `cannot_assess`: `cannot_assess`;
- no assessments: `unassessed`.

`partial`, `contradicts`, `conflicting`, and `cannot_assess` are **not**
counted as positively supported claims. They remain visible as unresolved
evidence rather than being hidden behind a favourable assessment.

`tdls-data review-report` now exposes:

- dataset-wide structured-claim statistics;
- assessment counts by outcome;
- automated versus human assessment provenance;
- missing-locator counts;
- unresolved claim identifiers by event;
- per-research-batch evidence statistics using `research_batch` in review
  records.

## 5. Review provenance

`devin-cli` denotes automated research and editorial work. It is not a human
historian. No claim in Batch 2 is labelled human-reviewed. If human review is
later performed, it must be added explicitly with a real human reviewer identity
and assessment date; it must not be inferred from automated records.

## 6. Batch 2 editorial rules

For each selected event, research assessed:

- whether the record represented one distinct historical occurrence;
- whether the date precision and range referred to that same occurrence;
- whether title and terminology were accurate and neutral enough for the
  timeline;
- whether the summary separated facts from interpretation;
- whether the type vocabulary was appropriate;
- whether disagreement required `historical_status: disputed` or
  `date.certainty: disputed`;
- whether each source was temporally capable of supporting the claim for which
  it was cited. In particular, a document written before an outcome occurred
  cannot by itself support that outcome; process endpoints use evidence from
  the endpoint period or later.

Slugs were preserved even where the title changed substantially.

## 7. Treatment of the Phase 5 unresolved cases

### Agent Orange

The evidence supports a December 1961 decision/preparation for the first phase
of defoliant operations. It does **not** establish that December 1961 was the
first use specifically of the formulation later called Agent Orange. The event
was therefore re-identified as preparation for initial defoliant operations.
Operation Ranch Hand's January 1962 start is recorded as a distinct contextual
claim. The original “first Agent Orange use” question remains open.

### Gulf of Tonkin

The 2 August 1964 engagement and the reported 4 August incident are not
evidentiarily equivalent. The parent record preserves both claims explicitly:
the first engagement is supported; the occurrence of the second attack is
`cannot_assess`. The overlapping 4 August record was retitled as a **reported**
attack rather than an established attack. The overlap is documented rather than
merged away.

## 8. Source policy

The dataset remains Vietnam-only. Vietnamese government, archival, military,
legal, museum, academic, and specialist sources were preferred. Foreign primary
or official sources were used where they directly evidence events in Vietnam or
operations affecting Vietnam, especially FRUS, NARA, and US service historical
offices. This does not change dataset scope.

Wikipedia remains discovery-only and is not the sole support for important
Batch 2 claims.

## 9. Validation and regression tests

Validation now rejects malformed structured claims, unknown fields, unsupported
categories/statuses, unknown sources, non-`content_accessed` evidence sources,
invalid assessment dates, missing reviewer provenance, and automated identities
mislabelled as human.

Regression coverage includes:

- valid structured claim evidence;
- impossible assessment dates;
- content-access requirements;
- human versus automated provenance;
- contradictory assessments and missing locators;
- partial outcomes not counted as positive support;
- multiple claims supported by different sources;
- overlapping Gulf of Tonkin records with distinct evidentiary roles;
- batch-specific structured-evidence reporting;
- disputed chronology ordering;
- regression fixtures for the Vịnh Hạ Long declaration, Hà Nội takeover
  process, Diệm coup aftermath, Huế casualty-count disagreement, and month-level
  1966 crisis endpoint.

## 10. Non-goals

Phase 6 does not:

- add events;
- expand into other countries;
- build a knowledge graph or database;
- rewrite all events;
- automatically verify citations;
- infer human review;
- force contested interpretations into one narrative;
- measure success by the number of `fully_reviewed` records.
