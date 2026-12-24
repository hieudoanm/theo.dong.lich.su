# Contributing to theo.dong.lich.su

Thanks for contributing to the Theo Dòng Lịch Sử monorepo — a pnpm
workspace with a Next.js timeline-game site and a Python/uv data pipeline.

## Workspace

- `packages/landing` (`@theo-dong-lich-su/landing`) — Next.js 16 static
  export deployed to GitHub Pages.
- `packages/data` (`theo-dong-lich-su-data`) — uv project: YAML event
  sources → validated JSON for the site.

See [AGENTS.md](AGENTS.md) for conventions.

## Setup

```bash
git clone https://github.com/hieudoanm/theo.dong.lich.su.git
cd theo.dong.lich.su
pnpm install
uv sync --directory packages/data   # or: cd packages/data && uv sync
pnpm data:build
```

## Checks

```bash
pnpm typecheck
pnpm lint
pnpm test        # Vitest
pnpm build
pnpm data:test   # pytest for the data pipeline
```

Husky runs lint-staged on pre-commit and commitlint on commit-msg.

## Conventions

- **All dependencies are pinned to exact versions** — no `^` or `~`.
- Path alias `@/` maps to `src/` in `packages/landing`.
- Content edits happen in `packages/data/events/*.yaml`; regenerate with
  `pnpm data:build`. The output JSON is gitignored.
- `packages/data` is Python/uv — keep Node deps out of it.
- Commit messages follow conventional commits (enforced by commitlint).
