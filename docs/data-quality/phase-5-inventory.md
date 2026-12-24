# Phase 5 — Inventory

This inventory recalculates the actual dataset state rather than copying the
Phase 4 inventory.

## Dataset totals after batch 1

| Measure                                   |   Count |
| ----------------------------------------- | ------: |
| Events                                    |     473 |
| Eras                                      |      13 |
| Review records                            | 473/473 |
| Registry sources                          |      30 |
| Sources `content_accessed`                |      23 |
| Sources `pending`                         |       7 |
| Vietnamese-language registry entries      |      20 |
| Total citations                           |     496 |
| Assessed citations                        |      23 |
| Claim-level supports                      |     100 |
| Claim-level partial assessments           |       9 |
| Claim-level contradictions                |       0 |
| Claims marked `cannot_assess`             |       0 |
| Events with all important claims assessed |      20 |

Dataset-wide review statuses after batch 1:

| Status               | Count |
| -------------------- | ----: |
| `fully_reviewed`     |    18 |
| `partially_reviewed` |     9 |
| `disputed`           |     3 |
| `content_reviewed`   |   207 |
| `date_reviewed`      |    32 |
| `needs_source`       |    82 |
| `not_reviewed`       |   122 |

These statuses are editorial workflow states, not measures of historical truth.
The overall totals include pre-Phase-5 records outside batch 1.

## Batch 1 selection inventory

| Slug                                     | Before batch                | After batch                               | Review             | Assessed evidence                              |
| ---------------------------------------- | --------------------------- | ----------------------------------------- | ------------------ | ---------------------------------------------- |
| `vn-japanese-coup-1945`                  | 1945-03 (month/established) | 1945-03-09 (day/established)              | fully_reviewed     | `src-jacar-archives-go-jp-008`                 |
| `vn-august-revolution-1945`              | 1945-08 (month/established) | 1945-08 (month/established)               | fully_reviewed     | `src-luutru-gov-vn-009`                        |
| `vn-independence-declaration-1945`       | 1945-09 (month/established) | 1945-09-02 (day/established)              | fully_reviewed     | `src-chinhphu-vn-010`                          |
| `vn-national-assembly-1946`              | 1946-01 (month/approximate) | 1946-03-02 (day/established)              | fully_reviewed     | `src-luutru-gov-vn-011`                        |
| `vn-first-indochina-war-1946`            | 1946-12 (month/approximate) | 1946-12-19 (day/established)              | fully_reviewed     | `src-luutru-gov-vn-024`                        |
| `vn-dien-bien-phu-1954`                  | 1954-05 (month/established) | 1954-03-13–1954-05-07 (range/established) | fully_reviewed     | `src-baochinhphu-vn-025`                       |
| `vn-geneva-accords-1954`                 | 1954-07 (month/established) | 1954-07-20 (day/established)              | fully_reviewed     | `src-mofa-treaty-vn-026`                       |
| `vn-ho-chi-minh-trail-1959`              | 1959-01 (month/approximate) | 1959-05-19 (day/established)              | fully_reviewed     | `src-qdnd-vn-027`                              |
| `vn-nlf-founded-1960`                    | 1960-12 (month/approximate) | 1960-12-20 (day/established)              | fully_reviewed     | `src-luutru-gov-vn-018`                        |
| `vn-agent-orange-1961`                   | 1961-12 (month/approximate) | 1961-12 (month/approximate)               | partially_reviewed | `src-history-state-gov-019`                    |
| `vn-gulf-of-tonkin-1964`                 | 1964-08 (month/established) | 1964-08-02–1964-08-04 (range/disputed)    | disputed           | `src-archives-gov-012`                         |
| `vn-rolling-thunder-1965`                | 1965-03 (month/approximate) | 1965-03-02 (day/established)              | fully_reviewed     | `src-history-state-gov-015`                    |
| `vn-tet-offensive-1968`                  | 1968-01 (month/established) | 1968-01-31 (day/established)              | fully_reviewed     | `src-baochinhphu-vn-028`                       |
| `vn-my-lai-1968`                         | 1968-03 (month/approximate) | 1968-03-16 (day/established)              | fully_reviewed     | `src-qdnd-vn-031`, `src-loc-gov-016`           |
| `vn-paris-accords-1973`                  | 1973-01 (month/approximate) | 1973-01-27 (day/established)              | fully_reviewed     | `src-baochinhphu-vn-029`                       |
| `vn-fall-of-saigon-1975`                 | 1975-04 (month/established) | 1975-04-30 (day/established)              | fully_reviewed     | `src-baochinhphu-vn-030`                       |
| `vn-reunification-1976`                  | 1976-07 (month/established) | 1976-07-02 (day/established)              | fully_reviewed     | `src-vbpl-vn-020`                              |
| `vn-cambodia-invasion-1978`              | 1978-12 (month/approximate) | 1978-12-25 (day/established)              | fully_reviewed     | `src-qdnd-vn-033`, `src-history-state-gov-021` |
| `vn-chien-tranh-bien-gioi-phia-bac-1979` | 1979 (year/established)     | 1979-02-17–1979-03-16 (range/established) | fully_reviewed     | `src-baochinhphu-vn-032`, `src-hoover-org-022` |
| `vn-doi-moi-1986`                        | 1986-12 (month/established) | 1986-12-15–1986-12-18 (range/established) | fully_reviewed     | `src-tulieuvankien-dangcongsan-vn-023`         |

Batch status counts:

- 18 `fully_reviewed`
- 1 `partially_reviewed`
- 1 `disputed`
- 0 unassessed within the selected batch

## Selection rationale by event

| Slug                                     | Reason for selection                                                   | Main gap before assessment                        |
| ---------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------- |
| `vn-japanese-coup-1945`                  | major 1945 turning point; primary Japanese archival evidence available | exact operation identity/date needed evidence     |
| `vn-august-revolution-1945`              | foundational revolution; Vietnamese archives available                 | broad month claim lacked claim-level evidence     |
| `vn-independence-declaration-1945`       | foundational state event; official text available                      | needed exact claim support                        |
| `vn-national-assembly-1946`              | state formation; election/session distinction risk                     | identity/date conflation                          |
| `vn-first-indochina-war-1946`            | start of First Indochina War                                           | exact outbreak date needed authoritative evidence |
| `vn-dien-bien-phu-1954`                  | decisive military campaign                                             | exact range and outcome needed evidence           |
| `vn-geneva-accords-1954`                 | treaty reshaping Vietnam                                               | agreement/final declaration distinction           |
| `vn-ho-chi-minh-trail-1959`              | strategic logistics system; existing date uncertain                    | month/year precision and founding mechanism       |
| `vn-nlf-founded-1960`                    | central political-military organization                                | incorrect legacy classification risk              |
| `vn-agent-orange-1961`                   | major war legacy; terminology often conflated                          | defoliant authorization vs first Agent Orange use |
| `vn-gulf-of-tonkin-1964`                 | escalation trigger with documented disagreement                        | second-incident dispute                           |
| `vn-rolling-thunder-1965`                | major air campaign                                                     | exact first operation date                        |
| `vn-tet-offensive-1968`                  | major war turning point                                                | exact opening and unsupported scale details       |
| `vn-my-lai-1968`                         | major atrocity and investigation                                       | exact date and investigative evidence             |
| `vn-paris-accords-1973`                  | decisive diplomatic agreement                                          | exact signing date and parties                    |
| `vn-fall-of-saigon-1975`                 | end of the war/state collapse                                          | terminology across historical traditions          |
| `vn-reunification-1976`                  | formal state reunification                                             | exact legal instrument/date                       |
| `vn-cambodia-invasion-1978`              | regional war involving Vietnam; contested framing                      | exact start date and terminology                  |
| `vn-chien-tranh-bien-gioi-phia-bac-1979` | major post-reunification war                                           | exact range and Vietnamese-source coverage        |
| `vn-doi-moi-1986`                        | major economic-political turning point                                 | congress dates vs longer reform process           |

## Remaining unresolved inventory

The evidence report still lists most events outside batch 1 as unresolved for
all important claims. That is expected: Phase 5 deliberately limited genuine
verification to the first 20-event batch. The unresolved list is generated by
`tdls-data review-report` and should guide future batch selection rather than
be treated as a defect introduced by this phase.
