# Phase 8 relationship taxonomy

Schema version: `knowledge-graph/v1`.

All relationships are directional historical claims. Direction is part of the
meaning; reversing an edge is not valid unless the reversed claim is separately
evidenced. `valid_time` reuses the canonical date primitives: `start`, `end`,
`precision`, `certainty`, and optional `calendar`. Unlike an event date range,
`end` here means the end of the time during which the relationship was true;
it is allowed with `year`, `month`, or `day` precision. `precision` describes
the granularity of those boundaries. The graph does not silently convert lunar
or traditional dates to Gregorian dates.

## Entity types

| Type | Meaning |
|---|---|
| `person` | A historical individual, including a traditional figure when explicitly marked |
| `polity` | A state, kingdom, government, or political entity |
| `dynasty` | A ruling house or dynastic period |
| `place` | A historical place, settlement, battlefield area, or geographical location |
| `organization` | An army, movement, organized group, or armed service |
| `event` | A canonical event entity whose `event_slug` references the canonical dataset |
| `institution` | A school, religious body, or administrative institution |
| `concept` | A historically significant political, cultural, religious, or social concept |

## Evidence assessment vocabulary

Evidence entries use the existing claim-assessment outcomes:

- `supports` — evidence supports the relationship as stated.
- `partial` — evidence supports only part of the relationship.
- `contradicts` — evidence conflicts with the relationship as stated.
- `cannot_assess` — the source was assessed but cannot determine support.

The edge-level historical status is separate: `supported`, `partial`,
`disputed`, `traditional`, or `unresolved`. A `supported` edge requires at
least one `supports` evidence entry against a `content_accessed` source and no
unresolved contradiction. A `traditional` edge explicitly represents an account
transmitted by tradition rather than a claim established as modern factual
consensus.

## Relationship types

| Type | Direction and meaning | Allowed source → target | Temporal qualifier |
|---|---|---|---|
| `participated_in` | The entity directly participated in the event in the role described by the note; use only when no more specific role is supported | `person`/`polity`/`organization`/`dynasty` → `event` | optional |
| `led_by` | The event or organized action was led/commanded by the target person | `event` → `person` | optional |
| `founded` | The source established the target polity, dynasty, organization, or institution | `person`/`polity`/`organization` → `polity`/`dynasty`/`organization`/`institution` | usually start date |
| `succeeded` | The source directly replaced or followed the target in the same institutional or dynastic role | `dynasty`/`polity`/`person` → same type | optional transition date |
| `ruled` | The person held sovereign or head-of-state authority over the polity | `person` → `polity` | normally required |
| `commanded` | The person exercised direct military command over the organization or forces in scope | `person` → `organization` | normally required |
| `fought_against` | The source and target were direct opposing belligerents in the evidenced conflict or event | `person`/`polity`/`organization` → `person`/`polity`/`organization` | required when event-scoped |
| `occurred_at` | The event occurred at the target place | `event` → `place` | inherited from event; normally omit |
| `located_at` | The source entity is or was located at the target place | `place`/`institution`/`organization` → `place` | optional |
| `capital_of` | The place served as capital of the polity | `place` → `polity` | normally required |
| `moved_capital_to` | The person or polity moved the seat of government to the target place | `person`/`polity` → `place` | required |
| `controlled` | The polity or organization exercised effective control over the place | `polity`/`organization` → `place` | required |
| `resulted_in` | The event directly produced the target event, polity, dynasty, institution, or political arrangement | `event` → `event`/`polity`/`dynasty`/`institution` | inherited from event; normally omit |
| `contributed_to` | The event materially contributed to the target event or outcome without being its sole cause | `event` → `event` | inherited from event; normally omit |
| `overthrew` | The source overthrew the target ruler, government, dynasty, or polity | `person`/`organization`/`polity`/`event` → `person`/`polity`/`dynasty` | required |

Types deliberately omitted from the initial graph: generic `related_to`,
`connected_to`, `associated_with`, and broad causal assertions that cannot be
localized to evidence. `preceded` and `followed` are not needed because
chronology is already represented by event dates.

## Compatibility rule

Validation rejects a relationship when either endpoint type is outside the
registered compatibility set. This is structural validation only: compatibility
never constitutes historical evidence.
