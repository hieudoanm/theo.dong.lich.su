# Phase 5 — Historical Evidence Verification: Design

Phase 5 begins genuine claim-level historical verification. Its central rule
is that **a citation is evidence only for the specific claims actually
assessed**. Editorial review, source verification, and claim support remain
three separate concepts.

The dataset itself remains **Vietnam-only**: events are selected because they
are part of Vietnamese history. Foreign archives may be used as evidence when
they are the strongest available primary or official evidence for a Vietnamese
historical claim, but Vietnamese institutional sources are preferred first.

## 1. Scope and non-goals

Phase 5 verifies a first research batch of 20 modern Vietnamese events,
1945–1986. It does not attempt to verify all 473 events.

Deliberate non-goals:

- no new events;
- no expansion into other countries;
- no wholesale rewriting of the dataset;
- no automatic promotion of dates or citations;
- no treatment of AI-generated prose as evidence;
- no removal of unresolved historical disagreement for convenience.

## 2. Review-system corrections

The Phase 4 review ledger is now enforced as data infrastructure rather than
as an optional report.

### Completeness validation

`validate_reviews()` verifies that:

- every event has exactly one review record;
- no review record references an unknown event;
- duplicate records are rejected;
- statuses and per-dimension assessments use controlled vocabularies;
- unknown fields are rejected;
- reviewer and date metadata have valid shapes;
- empty reviewer provenance is preserved instead of fabricated.

`tdls-data review-check` is executed in CI together with data validation and
pytest, so missing records fail automatically.

### Assessment mapping

Explicit reviewer assessments take precedence over heuristics:

- `confirmed` means a reviewer confirmed the content;
- `rewritten` means a reviewer rewrote the content;
- `flagged` means a reviewer found an unresolved editorial issue;
- heuristics only fill dimensions with no explicit assessment.

Editorial review does not imply historical verification. In particular:

- `content_reviewed` does not mean source-verified;
- `date_reviewed` does not mean the date is established;
- `fully_reviewed` means all relevant dimensions were assessed and evidence
  gaps were resolved or documented;
- `disputed` means a documented historical disagreement is being preserved;
- `unverifiable` is an assessment outcome, not merely absence of sources.

### Reviewer provenance

Existing `devin-phase3` and `devin-cli` identities are automated review
operations, not human historians. They are preserved as provenance for the
operations that actually occurred. They must not be presented as independent
historical expertise.

## 3. Chronology validation and ordering

### Calendar validation

Gregorian month/day combinations are checked against real calendar dates,
including leap years. Invalid dates such as 31 February or 29 February in a
non-leap year are rejected. The project keeps its historical year convention:
no year zero and negative years represent BCE.

### Certainty-aware ordering

Sorting uses month and day components only when they are justified as
established Gregorian chronology. Approximate, disputed, traditional, and
uncertain components are preserved in the data but do not automatically become
authoritative ordering components. Events sharing the same chronological
position receive a deterministic slug tie-breaker.

The legacy frontend contract is preserved: the export continues to expose the
older `year`, optional `month`, `date_label`, and `sources` fields, while the
structured `date` object carries precision and certainty.

## 4. Research workflow

The repeatable workflow is one source and one claim at a time.

### 4.1 Source discovery

Record a candidate source without treating it as verified. A search result,
citation in another work, or Wikipedia reference can justify discovery only.

### 4.2 Metadata verification

Establish as much as is actually available:

- title;
- author or responsible institution;
- publisher or archive;
- publication year or document year;
- source type;
- language;
- stable URL, DOI, ISBN, or archival identifier.

Missing metadata is left absent or documented; it is never invented.

### 4.3 Content access

Open the source and locate the relevant passage, document, section, archival
identifier, or treaty record. Only then may the source use
`verification: content_accessed`. Locators are recorded only when actually
known.

### 4.4 Claim assessment

Assess claims separately:

- `date`
- `title`
- `summary`
- `context`
- `type`
- `historical_status`

Use the citation outcomes:

- `referenced`
- `accessed`
- `supports`
- `partial`
- `contradicts`
- `cannot_assess`

A source supporting an event date does not automatically support the title,
summary, classification, or historical status.

### 4.5 Conflicting evidence

When credible sources disagree, preserve the disagreement. Record what differs,
which sources are involved, and whether the conflict concerns facts, dating,
terminology, or interpretation. Use `historical_status: disputed` or
`date.certainty: disputed` only for a documented disagreement.

## 5. Evidence-source policy for Vietnam

Vietnamese institutional sources are preferred first, especially:

1. Vietnamese archival institutions;
2. Vietnamese government treaty and legal databases;
3. official Vietnamese historical institutions and museums;
4. Vietnamese peer-reviewed or academic publications;
5. reputable Vietnamese specialist publications.

Foreign primary and official archives remain acceptable where they are the
strongest evidence for a Vietnamese historical claim — for example Japanese
archival records for the 9 March 1945 coup, US FRUS records for Rolling
Thunder or the December 1961 defoliant authorization, and the US Army Peers
report for Mỹ Lai. Their use does not expand the dataset into other national
histories; the events remain Vietnamese-history events.

Wikipedia and general encyclopedias are discovery/context aids, not sole
verification sources for important claims.

## 6. Batch selection method

Batch 1 contains 20 existing events from 1945–1986 selected for:

- significance in modern Vietnamese history;
- availability of primary or authoritative evidence;
- existing date or identity uncertainty;
- possibility of documented disagreement;
- importance to understanding the modern timeline;
- quality problems in the existing title or summary.

No records were chosen randomly. No event was added or removed because its
evidence was convenient or inconvenient.

## 7. Evidence reporting

`review-report` now includes a dedicated evidence section distinguishing:

- sources discovered;
- sources with verified metadata;
- sources whose content was accessed;
- unverifiable sources;
- total citations;
- assessed citations;
- claim-level outcomes;
- events whose important claims have been assessed;
- events and claims still unresolved.

Source counts, citation counts, and claim counts are intentionally different
measurements. A source is not reported as verified merely because a citation
using it was assessed.

## 8. Acceptance criteria

Phase 5 accepts a smaller, defensible evidence trail over broad unsupported
coverage. A batch event is not marked fully reviewed merely to improve counts.
Where evidence remains incomplete, the review status, citation
`claim_status`, notes, and open questions must say so.
