# 04 — Architecture

## Packages

```text
packages/
├── data/      # Python/uv pipeline — YAML events -> validated JSON
└── landing/   # @theo-dong-lich-su/landing — Next.js static export
```

- `packages/data` is a uv project (`theo-dong-lich-su-data`, `tdls-data`
  CLI): loads `events/*.yaml`, validates, emits
  `packages/landing/src/data/vietnam-events.json`. No Node deps.
- `packages/landing` consumes the generated JSON at build time
  (`predev`/`prebuild` run `data:build` automatically) and renders all
  routes statically.

## Data flow

```text
packages/data/events/*.yaml
        │  uv run tdls-data build (validate + compile)
        ▼
packages/landing/src/data/vietnam-events.json   (gitignored)
        │  imported by landing at build time
        ▼
packages/landing (Next.js static generation)
        │  next build → output: "export"
        ▼
packages/landing/out  →  actions/upload-pages-artifact  →  GitHub Pages
```

## Boundaries

- All content schema/validation lives in `packages/data/pipeline.py`.
- Landing owns presentation + game logic only; it must not re-validate
  or mutate event data.
- No runtime fetching, no API routes, no server components with side
  effects.
