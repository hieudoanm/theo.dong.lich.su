# @theo-dong-lich-su/data

Validated Vietnamese-history event data for Theo Dòng Lịch Sử — a Python +
uv pipeline that turns YAML event sources into the JSON consumed by
`packages/landing`.

## Structure

- `events/` — YAML event sources (the editable content).
- `src/theo_dong_lich_su_data/` — `cli.py` (`tdls-data`), `pipeline.py`
  (load → validate → emit JSON).
- `tests/` — pytest coverage; no network access required.

## Commands

```bash
cd packages/data
uv sync
uv run tdls-data build --output ../landing/src/data/vietnam-events.json
uv run pytest
```

Workspace wrappers (repo root): `pnpm data:build`, `pnpm data:test`.

## Conventions

- Event sources are YAML under `events/`; edit those, never the generated
  JSON (`packages/landing/src/data/` is gitignored).
- Validation rules live in `pipeline.py` — malformed events must fail the
  build, not the page.
- Runtime dependencies stay minimal (currently `pyyaml` only).
