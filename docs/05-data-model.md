# 05 — Data Model

Event content lives in `packages/data/events/*.yaml`, validated by
`packages/data/src/theo_dong_lich_su_data/pipeline.py` and compiled to
`packages/landing/src/data/vietnam-events.json`.

## Event

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | kebab-case, unique across dataset |
| `title` | string | Vietnamese display title |
| `year` | number | Canonical sort key; negative = BCE |
| `month` | number | Optional, 1–12; required and unique within events sharing a `year` |
| `date_label` | string | Human-readable, e.g. "năm 938" or "tháng 8 năm 1945" |
| `era` | string | Era slug this event belongs to |
| `summary` | string | One-paragraph context |
| `tags` | string[] | Optional |
| `sources` | string[] | Optional reference URLs |
| `wiki` | string | Wikipedia article URL (English Wikipedia) |
| `difficulty` | number | 1–5 display/authoring hint for game difficulty |

## Era (derived or declared)

Eras may be declared explicitly (`eras/*.yaml`) or derived by grouping
events on `era`; the pipeline must produce a stable era list either way.

| Field | Type | Notes |
| --- | --- | --- |
| `slug` | string | unique |
| `title` | string | |
| `start_year` / `end_year` | number | display period |

## Generated JSON contract

`vietnam-events.json` is a typed bundle: `{ eras: Era[], events: Event[] }`
with events carrying resolved era references. Landing imports this file
directly — its shape is the API between the two packages; changes require
updating `pipeline.py`, its tests, and the landing consumer together.

## Validation rules

- Slugs unique; `year` is an integer; `era` resolves to a declared era.
- `month` (when present) is an integer 1–12; events sharing a `year` must
  all declare a `month` and no two may share it — this is what lets the
  game order same-year events.
- `wiki` must be a valid http(s) URL.
- `start_year <= end_year` for eras; events sorted by `year`, then `month`,
  then `slug`.
- Malformed YAML/schema fails `uv run pytest` and `pnpm data:build`.
