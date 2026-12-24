# Phase 5 — Batch 1 Research Report

## Executive summary

Batch 1 contains 20 existing Vietnamese-history events from 1945–1986. Every
selected event received genuine claim-level evidence assessment. The dataset
remains Vietnam-only; foreign sources are evidence for Vietnamese events, not
new non-Vietnamese data.

Results:

- 18 events `fully_reviewed`;
- 1 event `partially_reviewed` (`vn-agent-orange-1961`);
- 1 event `disputed` (`vn-gulf-of-tonkin-1964`);
- 20 events have all important claims assessed;
- 23 batch citations are assessed;
- 16 assessed citations use Vietnamese-language sources;
- 16 of the 20 events have at least one assessed Vietnamese source;
- claim outcomes across assessed citations: 100 supports and 9 partial;
- no contradicted or `cannot_assess` claims in batch 1.

## Source-use policy outcome

Vietnamese sources were preferred first and now supply the primary assessed
evidence for most of the batch. Foreign evidence remains where it is currently
the strongest available evidence:

- JACAR for the Japanese coup of 9 March 1945;
- NARA's Remembering Vietnam exhibit for the Gulf of Tonkin dispute narrative;
- FRUS for the first Rolling Thunder mission and the December 1961 defoliant
  authorization;
- the US Army Peers report for Mỹ Lai;
- FRUS for the 25 December 1978 exact Cambodia-entry date;
- a Hoover Institution study for the exact end date of the 1979 northern
  border war.

These foreign references document Vietnamese historical events; they do not
expand the dataset into other national timelines.

## Event-by-event findings

### `vn-japanese-coup-1945` — fully reviewed

JACAR archival metadata and document contents confirm the Japanese use of
armed force on 9 March 1945 in Operation Meigō. The existing date, title,
event type, and established status were retained. This is a case where the
strongest primary archival evidence is Japanese because the operation was a
Japanese military action in Vietnam.

### `vn-august-revolution-1945` — fully reviewed

Vietnamese national-archive documentation confirms the August 1945 general
uprising and the formation of the provisional government in late August. The
event remains month-precision because the revolution is a process rather than
one single day.

### `vn-independence-declaration-1945` — fully reviewed

The Vietnamese government portal confirms that Hồ Chí Minh read the
Declaration of Independence at Ba Đình on 2 September 1945, proclaiming the
Democratic Republic of Vietnam. The exact date and event identity are
supported directly.

### `vn-national-assembly-1946` — fully reviewed

Vietnamese archival documentation distinguishes the 6 January 1946 general
election from the first session of Quốc hội khóa I on 2 March 1946. The
event now explicitly represents the first session, not the election itself.
This is an identity correction even though the event slug was preserved.

### `vn-first-indochina-war-1946` — fully reviewed

Vietnamese national-archive documentation confirms Hồ Chí Minh's call for
nationwide resistance on 19 December 1946. That Vietnamese archival evidence
replaced the initial foreign exhibition chronology as the preferred citation.

### `vn-dien-bien-phu-1954` — fully reviewed

The Vietnamese government portal confirms the opening on 13 March 1954, the
three-stage campaign, and the final assault ending on 7 May 1954. The date
range and military-campaign classification are supported.

### `vn-geneva-accords-1954` — fully reviewed

The Vietnamese Ministry of Foreign Affairs treaty database records the
cessation-of-hostilities agreement for Vietnam as signed on 20 July 1954 and
effective on 22 July. The summary now avoids conflating that signed agreement
with the separate final declaration of 21 July.

### `vn-ho-chi-minh-trail-1959` — fully reviewed

The Vietnamese military press reports that on 19 May 1959 the Standing
Committee of the General Military Commission assigned Đoàn 559 to open the
Trường Sơn military transport route. The date was upgraded from month
precision to day precision. This is stronger and more specific than the
initial foreign month-level chronology.

### `vn-nlf-founded-1960` — fully reviewed

Vietnamese archival documentation confirms the National Liberation Front was
founded on 20 December 1960 at Tân Lập, Tây Ninh. The event type is political
change rather than a battle or military campaign.

### `vn-agent-orange-1961` — partially reviewed

FRUS confirms that in December 1961 Washington was preparing or authorizing
the first phase of defoliant operations. It does not establish that December
1961 was the first use specifically of the formulation later called Agent
Orange. The event therefore remains month-precision and approximate, with
`claim_status: partial` and a documented open question. It should not be
retitled or upgraded without better evidence.

### `vn-gulf-of-tonkin-1964` — disputed

The evidence distinguishes the real 2 August engagement from the reported or
alleged second incident on 4 August. NARA's own narrative treats the second
incident as alleged and records subsequent doubts. The event remains disputed
rather than being flattened into a single uncomplicated attack narrative.
The current controlled vocabulary does not provide a more precise category
for “one incident documented, one incident disputed”; this is a model
limitation.

### `vn-rolling-thunder-1965` — fully reviewed

The FRUS editorial note confirms that the first Rolling Thunder mission was
flown on 2 March 1965. Foreign official evidence is retained because it is
the strongest exact operational evidence currently identified.

### `vn-tet-offensive-1968` — fully reviewed

The Vietnamese government portal confirms that in the night of 30 January
into 31 January 1968, forces across the South began the Tết Mậu Thân general
offensive and uprising. The summary no longer repeats the exact 70,000-troop
and 100-locality figures because those figures came from the foreign
exhibition source rather than the preferred Vietnamese source.

### `vn-my-lai-1968` — fully reviewed

The Vietnamese military press confirms the 16 March 1968 Sơn Mỹ/Mỹ Lai
massacre, and the US Army Peers report supplies the investigative evidence.
The event uses both: Vietnamese corroboration first and the foreign official
investigation for detailed confirmation.

### `vn-paris-accords-1973` — fully reviewed

The Vietnamese government portal confirms that the Paris Agreement on ending
the war and restoring peace in Vietnam was formally signed in Paris on 27
January 1973 by the four parties. This Vietnamese institutional account
replaced the foreign exhibition citation.

### `vn-fall-of-saigon-1975` — fully reviewed

The Vietnamese government portal confirms that liberation-army tanks entered
the Independence Palace on 30 April 1975, marking the liberation of the South
and national reunification. The entry acknowledges that English-language
historical traditions often call the event the Fall of Saigon; the event slug
was preserved for stability.

### `vn-reunification-1976` — fully reviewed

The Vietnamese legal database records the National Assembly resolution dated
2 July 1976 naming the unified state the Socialist Republic of Vietnam. The
legal instrument and exact date are directly supported.

### `vn-cambodia-invasion-1978` — fully reviewed, with framing limitation

A US diplomatic telegram states that the Vietnamese incursion into Kampuchea
began on 25 December 1978. Vietnamese military-press framing instead presents
the operations as part of the southwestern border-defense war following
attacks by the Pol Pot forces and then assistance requested by Cambodian
patriotic forces. The exact-date citation remains foreign because it is the
strongest exact evidence currently identified; the Vietnamese citation is
recorded as partial context. The terminology and framing remain a documented
limitation rather than being erased.

### `vn-chien-tranh-bien-gioi-phia-bac-1979` — fully reviewed

The Vietnamese government portal confirms that fighting began on the northern
border on 17 February 1979. That source does not verify the exact end date.
The Hoover Institution study remains the strongest currently identified
evidence for the 16 March 1979 withdrawal/ceasefire endpoint, so the citation
trail deliberately combines partial Vietnamese evidence with foreign
specialist evidence.

### `vn-doi-moi-1986` — fully reviewed

The Vietnamese Communist Party document archive confirms that the Sixth
National Congress met in Hanoi from 15 to 18 December 1986. The summary keeps
the distinction between the congress and the longer economic-renovation
process later called Đổi Mới.

## Dates corrected or upgraded

Eighteen of the twenty batch date records changed. Most began as month- or
year-level entries and were upgraded only where the cited evidence supports
the finer precision:

- day precision established for the 9 March 1945 Japanese coup, 2 September
  1945 independence declaration, 19 December 1946 nationwide resistance,
  20 July 1954 Geneva cessation-of-hostilities agreement, 20 December 1960
  NLF founding, 2 March 1965 Rolling Thunder, 31 January 1968 Tết opening,
  16 March 1968 Mỹ Lai, 27 January 1973 Paris Agreement, 30 April 1975
  Sài Gòn event, 2 July 1976 reunification resolution, and 25 December 1978
  Cambodia-entry date;
- ranges established for Điện Biên Phủ (13 March–7 May 1954), Gulf of Tonkin
  (2–4 August 1964, disputed), the northern border war (17 February–16 March
  1979), and the Sixth Congress (15–18 December 1986);
- `vn-national-assembly-1946` moved from the approximate election month
  (January 1946) to the documented first-session date, 2 March 1946;
- `vn-ho-chi-minh-trail-1959` moved from an unsupported approximate January
  date to the documented 19 May 1959 assignment of Đoàn 559.

No batch date was downgraded. `vn-agent-orange-1961` intentionally remains
approximate because the evidence does not support a stronger claim.

## Event-type, title, and status corrections

- `vn-nlf-founded-1960` changed from `battle` to `political_change`.
- `vn-national-assembly-1946` changed title to identify the first session
  rather than the election.
- `vn-fall-of-saigon-1975` uses the neutral title “Sự kiện 30 tháng 4 tại
  Sài Gòn” because terminology differs across historical traditions.
- `vn-doi-moi-1986` uses a title tied to the Sixth Congress rather than
  treating the whole reform process as one instantaneous event.
- `vn-gulf-of-tonkin-1964` changed from established to disputed because the
  two incidents do not have the same evidentiary status.

## Unresolved disagreements and limitations

1. Agent Orange: December 1961 defoliant authorization is documented, but the
   first use specifically of Agent Orange is not established by the consulted
   source.
2. Gulf of Tonkin: the 2 and 4 August incidents have different evidentiary
   status; the controlled type vocabulary lacks a precise mixed-incident
   category.
3. Cambodia 1978: exact cross-border timing and terminology differ between
   foreign diplomatic reporting and Vietnamese official framing.
4. Northern border war 1979: the Vietnamese source verifies the outbreak but
   not the exact end date; the exact endpoint currently depends on a foreign
   specialist secondary source.
5. Several Vietnamese institutional pages have no named individual author.
   The registry records publisher/institution instead of inventing personal
   authorship.
6. Batch verification used web-accessible records. Physical archival page or
   file-unit verification remains future work.

## Recommendation for batch 2

The next batch should continue modern Vietnamese history rather than broaden
scope. Recommended candidates include the 1946 preliminary/modus-vivendi
agreements, the 1954 Hanoi handover, the 1960–1975 political events already
in the dataset, the 1968 Khe Sanh and Huế events, the 1972 Easter Offensive
and Linebacker II, the 1975 Hồ Chí Minh Campaign, and post-1975 legal or
diplomatic milestones.

For each candidate, first search Vietnamese archival, treaty, legal,
government, museum, academic, and specialist military-press sources. Use
foreign primary archives only when they provide stronger exact evidence for
Vietnamese claims or are necessary to document disagreement.
