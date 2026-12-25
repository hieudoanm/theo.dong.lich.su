# Phase 6 — Changelog

## Evidence model

- Added optional structured `claims` to schema v3 events.
- Added controlled claim categories: `event_identity`, `date`, `location`,
  `participants`, `actions`, `outcome`, `historical_interpretation`, and
  `terminology`.
- Added structured assessments with source, locator, outcome, reviewer,
  reviewer type, assessment date, and note.
- Required structured-assessment sources to be `content_accessed`.
- Preserved legacy broad citations for backward compatibility.

## Reporting and validation

- Extended evidence reporting to distinguish research coverage from positive
  evidentiary support.
- Added conservative claim rollups for supported, partially supported,
  contradicted, conflicting, cannot-assess, and unassessed claims.
- Added automated/human assessment counts and missing-locator counts.
- Added per-research-batch evidence reporting through `research_batch` review
  metadata.
- Added regression tests for structured claims, contradictory evidence,
  partial support, missing locators, multiple sources, overlapping Gulf of
  Tonkin records, reviewer provenance, and batch-specific reporting.

## Batch 2 corrections

24 events from 1946–1975 were researched and corrected where evidence
justified it. Major chronology corrections include:

- Hiệp định sơ bộ: July 1946 → **6 March 1946**;
- Toàn quốc kháng chiến call: February 1946 → **19 December 1946**;
- Việt Bắc Thu–Đông: January 1947 → **7 October–20 December 1947**;
- Vịnh Hạ Long: December 1948 → **5 June 1948**;
- State of Vietnam formation: year-only 1949 → **8 March–1 July 1949**;
- Biên giới: September 1950 → **16 September–14 October 1950**;
- French occupation/base construction at Điện Biên Phủ: year-only 1953 →
  **20 November 1953**;
- Hà Nội takeover: October 1954 → **10 October 1954**, with the staged takeover
  before the main-force entry documented separately;
- post-Geneva migration: August 1954 → approximate **August 1954–May 1955**
  because Navy sources differ at day precision;
- Bảo Đại–Diệm referendum: October 1955 → **23 October 1955**;
- proclamation of Việt Nam Cộng hòa: October 1955 → **26 October 1955**;
- Đồng khởi Bến Tre: January 1960 → **17 January 1960**;
- Diệm coup: November 1963 → **1 November 1963**, with capture and killing
  distinguished from the coup start;
- Huế Phật đản incident: May 1963 → **8 May 1963**; casualty-count disagreement
  is preserved rather than harmonised;
- Ấp Bắc: March 1963 → **2 January 1963**;
- Gulf of Tonkin Resolution: August 1964 → **7 August 1964**;
- Starlite: August 1965 → **18–24 August 1965**;
- Khe Sanh siege: approximate February 1968 → **21 January–8 April 1968**;
- Hồ Chí Minh's death: year-only 1969 → **2 September 1969**;
- Lam Sơn 719/Đường 9–Nam Lào: year-only 1971 → **8 February–23 March 1971**;
- Linebacker II: December 1972 → **18–29 December 1972**;
- Chiến dịch Hồ Chí Minh: April 1975 → **26–30 April 1975**.

## Title, type, and status corrections

- The Vịnh Hạ Long record is retitled as a joint declaration, with cautious
  participant wording because Bảo Đại’s exact signing capacity is not clear in
  the cited evidence. The related State of Vietnam record distinguishes the
  March 1949 accords, implementation, and formation process rather than
  compressing them into one date.
- The October 1955 referendum and republic proclamation are now distinct
  political acts.
- `vn-quoc-hoi-my-thong-qua-nghi-quyet-vinh-bac-bo-cho-phep-t-1964` changed
  from `military_campaign` to `law`.
- `vn-ho-chi-minh-keu-goi-toan-quoc-khang-chien-1946` changed from
  `military_campaign` to `political_change`.
- `vn-thang-8-1954-den-thang-5-1955-cuoc-di-cu-viet-nam-1954-1954` changed
  from `political_change` to `social_movement`.
- `vn-su-kien-phat-dan-tai-hue-1963` changed from `political_change` to
  `social_movement`.
- `vn-thang-3-thang-6-khung-hoang-phat-giao-nam-viet-nam-1966-1966` changed
  from `political_change` to `social_movement`.
- The 1955 referendum and 1963 Huế incident are marked `disputed` where the
  disagreement concerns interpretation or causation, not the existence of the
  event.

## Phase 5 unresolved cases

- `vn-agent-orange-1961` was re-identified as preparation for initial
  defoliant operations on 14 December 1961. The unsupported “first use of
  Agent Orange” claim was removed from the title and summary.
- `vn-gulf-of-tonkin-1964` now separates the supported 2 August engagement
  from the reported 4 August attack.
- `vn-va-4-thang-8-my-dung-nen-su-kien-vinh-bac-bo-cho-rang-t-1964` was
  retitled as a reported second attack and remains disputed.

## Evidence-quality tightening after the first Batch 2 pass

- Added supplementary primary/official documentation for the Vịnh Hạ Long
  declaration, the 1949 accords, the Hà Nội takeover process, the Diệm coup's
  aftermath, the 1963 Huế casualty-count discrepancy, the Buddhist movement's
  immediate aftermath, and the late-June 1966 restoration of government
  control.
- Added structured participant and casualty-count claims where one broad claim
  had hidden several independently assessable facts.
- Reduced post-Geneva migration chronology to month precision because exact
  start/end days differ across Navy accounts.
- Corrected review-record semantics so date/type assessments describe what was
  actually corrected. In particular, the established 8 May 1963 date is not
  mislabelled as a disputed date; the dispute concerns responsibility and
  casualty accounting, while the date itself was corrected from month to day
  precision.
- Added explicit unresolved questions for Bảo Đại’s signing capacity, the
  Diệm–Nhu chain of responsibility, Huế casualty counts, and the 1966 crisis
  terminal date.

## Sources

33 source-registry entries were inserted during the Batch 2 editing pass.
32 distinct assessed sources support the 24 Batch 2 events; 15 of those are
Vietnamese-language sources. Vietnamese institutional sources are used wherever
they evidence the relevant claims, while FRUS/NARA/US service histories remain
for operational and documentary claims where they are currently strongest.

## Data integrity note

At the start of this continuation, the working tree appeared to contain 467
events although earlier Phase 5 notes referred to 473. Inspection of the newly
integrated Phase 7 commit showed that six duplicate pre-modern records had
been deliberately removed there. Phase 6 therefore treats **467 events** as the
correct current total and does not restore duplicates.
