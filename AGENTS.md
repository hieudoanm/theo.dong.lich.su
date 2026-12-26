# AGENTS.md — theo.dong.lich.su

Theo Dòng Lịch Sử — Vietnamese-history timeline game. pnpm workspace:
Next.js static-export site (`packages/landing`) fed by a Python/uv data
pipeline (`packages/data`).

## Structure

```
packages/
├── landing/   # @theo-dong-lich-su/landing — Next.js 16 static export
└── data/      # theo-dong-lich-su-data — uv/pytest pipeline, YAML -> JSON

assets/        # branding sources
.github/       # community files + ci-landing workflow
docs/          # numbered product/engineering spec series
```

### Key files

- `package.json` — root scripts delegate via Turborepo (`turbo run <task>`); per-package commands still use `pnpm --filter`
- `pnpm-workspace.yaml` — workspace globs
- `.husky/pre-commit` — lint-staged; `.husky/commit-msg` — commitlint
- `.github/workflows/ci-landing.yaml` — landing checks + Pages deploy

## Commands

```bash
pnpm install
pnpm dev            # landing dev server on :3000 (runs data:build first)
pnpm typecheck      # tsc --noEmit (landing)
pnpm lint           # eslint (landing)
pnpm test           # vitest (landing)
pnpm build          # next build -> packages/landing/out
pnpm format         # prettier --write (recursive, where defined)
pnpm data:build     # uv run tdls-data build + graph-build -> landing/src/data/*.json
pnpm data:graph-validate  # validate knowledge graph evidence/reference integrity
pnpm data:graph-report    # knowledge graph counts/coverage report
pnpm data:test      # uv run pytest (packages/data)
```

`packages/landing` `predev`/`prebuild` run `data:build` automatically, so
the generated JSON is always fresh.

## Conventions

- **Dependencies pinned to exact versions** — no `^` or `~`.
- Landing: `output: "export"` stays; `basePath`/`assetPrefix` are
  `/theo.dong.lich.su` in production only.
- Tailwind CSS 4 + daisyUI 5; `@/*` path alias; `"use client"` only where
  needed (zustand for client state).
- **Content pipeline**: edit YAML under `packages/data/events/`; the
  generated `packages/landing/src/data/` JSON is gitignored — never edit
  or commit it. Validation lives in `pipeline.py`.
- `packages/data/knowledge-graph/vietnam.yaml` is the Phase 8 canonical
  evidence-linked graph layer; validate/build it with `tdls-data graph-*`.
  It does not replace `packages/data/events/vietnam.yaml`.
- `packages/data` is a uv project — do not add Node dependencies to it,
  and do not add a pnpm `package.json` there unless integrating with the
  workspace deliberately.
- Use the shared loggers instead of direct output: `createLogger` from
  `packages/landing/src/lib/logger.ts` in TypeScript and `get_logger` from
  `theo_dong_lich_su_data.logger` in Python CLI/pipeline code.
- Conventional Commits (commitlint); husky + lint-staged on commit.
- Renovate pinned ranges (`renovate.json`).

## Validation

`pnpm typecheck` / `pnpm lint` / `pnpm test` / `pnpm build` for the
landing, `pnpm data:test` for the pipeline. `pnpm data:validate`,
`pnpm data:review-check`, and `pnpm data:graph-validate` validate the
canonical datasets; `pnpm data:build` produces
`packages/landing/src/data/vietnam-events.json` and
`packages/landing/src/data/vietnam-knowledge-graph.json`.
