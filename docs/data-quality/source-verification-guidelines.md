# Source Verification Guidelines

How sources are assessed in Phase 3. These are guidelines for human and
agent reviewers; they are not mechanically enforced beyond structural
validation.

## 1. Source hierarchy

Prefer, roughly in order:

1. **Primary sources** — inscriptions (e.g. stele inscriptions),
   contemporary chronicles (`Đại Việt sử ký toàn thư`, `Khâm định Việt sử
   Thông giám cương mục`), treaties, official archives, contemporary
   accounts.
2. **Peer-reviewed historical research** and academic publications.
3. **University presses and scholarly monographs.**
4. **Reputable historical reference works** — established encyclopaedias
   (Britannica), national historical institutes.
5. **Official museums, archives, cultural institutions** (e.g. National
   Museum of Vietnamese History, UNESCO listings for heritage sites).
6. **Reputable journalism** for recent historical events.
7. **General encyclopaedias and Wikipedia** — for discovery and
   supplementary context only.

This is a guide, not a mechanical ranking. A primary source can be biased
or misunderstood; a scholarly secondary source may interpret it better.

**Wikipedia is not authoritative verification.** A Wikipedia article
may justify a `verification: discovered` state at most — it is a pointer
to claims, not evidence for them.

## 2. Source metadata assessment

For every registry entry, assess and record (do not fabricate):

| Field | Question |
|---|---|
| URL resolves | Does the link load? |
| Identifiable | Can the work/item be named unambiguously? |
| Title/author | Established, or marked unknown? |
| Publisher/institution | Identified? |
| Publication date | Available? |
| Primary/secondary | Classified via `source_type` |
| Relevant to Vietnamese history | Yes/no |
| Content locatable | Can the relevant passage actually be found? |

## 3. Verification states

The `verification` field expresses **how far verification has progressed**,
not source quality:

| Value | Meaning |
|---|---|
| `pending` | Registered; not yet assessed |
| `discovered` | Located; metadata partially known |
| `metadata_verified` | Title/author/publisher confirmed |
| `content_accessed` | Relevant content actually read |
| `claim_supported` | Source text supports the specific claims cited |
| `contradicted` | Source conflicts with the dataset's claims |
| `unverifiable` | Could not be accessed or assessed |

A URL resolving does **not** imply content was accessed or claims
supported.

## 4. Claim-level citations

Each citation may carry:

- `supports` — list of claim keys this source backs for this event
  (e.g. `date`, `summary`, `context.background`, `significance`).
- `locator` — chapter/section/page **only if actually known**; never
  invented.
- `note` — reviewer note on what the source says.
- `claim_status` — per-claim assessment:
  `referenced` (cited, not checked) · `supports` (checked, backs the
  claim) · `partial` (backs part) · `contradicts` (conflicts).

Rules:

- Every citation must reference a registered source.
- `supports` must name the actual claims supported — a source may back
  the date but not the significance.
- Conflicting sources must remain distinguishable; do not merge them.
- A citation without `supports`/`claim_status` is `referenced_only` in
  the review ledger — it asserts nothing verified.

## 5. Date verification rules

For each event under date review:

1. Find the best available evidence.
2. Determine earliest/latest defensible dates.
3. Determine the finest precision the evidence supports.
4. Correct the date if justified; reduce precision if not.
5. Preserve original expressions where conversion is uncertain
   (lunar/traditional dates).
6. Record unresolved disagreements in `status_note`/ledger notes.

Never infer a month merely because an event is alone in its year.
Never convert lunar dates to Gregorian without documenting the basis.
No year zero; negative years are BCE; ranges sort correctly.
