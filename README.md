# theo.dong.lich.su

**Theo Dòng Lịch Sử** — a Vietnamese-history timeline game: place events
on the river of time. Static site deployed to GitHub Pages, built with
Next.js 16; content is validated YAML compiled to JSON by a Python/uv
pipeline.

## Repository layout

| Path | Contents |
| --- | --- |
| `packages/landing` | `@theo-dong-lich-su/landing` — Next.js static export → GitHub Pages at `https://hieudoanm.github.io/theo.dong.lich.su/` |
| `packages/data` | `theo-dong-lich-su-data` — Python/uv pipeline: YAML events → validated JSON |
| `docs/` | Numbered product/engineering specification (see `docs/README.md`) |
| `assets/` | Branding sources |

## Quick start

```bash
pnpm install
pnpm data:build   # YAML events -> packages/landing/src/data/vietnam-events.json
pnpm dev          # http://localhost:3000
pnpm build        # static export -> packages/landing/out
```

## Checks

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
pnpm data:test    # pytest for the data pipeline
```

See [CONTRIBUTING.md](CONTRIBUTING.md) and [AGENTS.md](AGENTS.md) for
conventions.
