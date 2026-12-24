# AGENTS.md — packages/landing

`@theo-dong-lich-su/landing` — Next.js 16 static-export site for the
Vietnamese-history timeline game → GitHub Pages.

## Stack

- **Framework**: Next.js 16.5.3 (App Router, Turbopack)
- **React**: 19.3.1 · **TypeScript**: 6.0.3 (strict) · **State**: zustand
- **Styling**: Tailwind CSS 4.3.5 + daisyUI 5.8.3
- **Animation**: motion 15.0.3 (`MotionConfig reducedMotion="user"`)
- **Testing**: Vitest 5.1.2 + Testing Library
- **Content**: generated JSON in `src/data/` from `packages/data` (uv)

## Commands

```bash
pnpm dev            # runs data:build first, then next dev --turbopack :3000
pnpm build          # data:build + static export -> out/
pnpm typecheck && pnpm lint && pnpm test
pnpm data:build     # regenerate src/data/vietnam-events.json
pnpm e2e:capture    # screenshots -> e2e/screenshots/{light,dark}/ (after `pnpm build`)
pnpm e2e:play       # gameplay GIFs -> e2e/videos/play-{light,dark}.gif
```

## Conventions

- `output: "export"` stays; `basePath`/`assetPrefix` are
  `/theo.dong.lich.su` in production only.
- `src/data/` is generated and gitignored — edit
  `packages/data/events/*.yaml` instead.
- Server components by default; `"use client"` + zustand for game state.
- UI copy is centralized in `src/i18n/languages/vi.json` and
  `src/i18n/languages/en.json`; use `useI18n()`/`translate` and keep the
  dictionaries key-for-key identical.
- Use `motion` for purposeful transitions; respect reduced-motion.
- `@/*` → `src/*`.

## Validation

`pnpm typecheck && pnpm lint && pnpm test && pnpm build` — build must
produce `out/`.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
