# @theo-dong-lich-su/landing

Next.js 16 static-export site for Theo Dòng Lịch Sử — the Vietnamese-history
timeline game — deployed to GitHub Pages at
`https://hieudoanm.github.io/theo.dong.lich.su/`.

## Stack

- Next.js 16.5.3 (App Router, Turbopack) with `output: "export"`
- React 19.3.1, TypeScript 6.0.3 (strict), zustand for client state
- Tailwind CSS 4.3.5 + daisyUI 5.8.3
- motion 15.0.3 for gameplay/interface animation
- Event content: generated JSON from `packages/data` (`pnpm data:build`
  runs automatically in `predev`/`prebuild`)
- Vitest 5.1.2 + Testing Library

## Commands

```bash
pnpm dev          # data:build + next dev --turbopack on :3000
pnpm build        # data:build + static export -> out/
pnpm typecheck    # tsc --noEmit
pnpm lint         # eslint
pnpm test         # vitest run
pnpm format       # prettier --write
pnpm e2e:capture  # screenshots -> e2e/screenshots/{light,dark}/ (needs `pnpm build` + `pnpm exec playwright install chromium`)
pnpm e2e:play     # gameplay bot -> e2e/videos/play-{light,dark}.gif
```

## Structure

- `src/app/` — App Router pages, `globals.css`, error boundaries,
  `sitemap.ts`, `robots.ts`
- `src/data/` — generated event JSON (gitignored; produced by
  `packages/data`)
- `src/components/`, `src/lib/` — UI and helpers
- `src/i18n/languages/vi.json`, `src/i18n/languages/en.json` — complete UI
  dictionaries; `src/i18n/` provides the typed lookup and React context
- `e2e/lib.ts` — shared static server (strips `basePath`), theme
  seeding, ffmpeg GIF conversion
- `e2e/screenshots.e2e.ts` — Playwright screenshots per route/theme;
  skips routes that have no page yet
- `e2e/play.e2e.ts` — plays `/play/` end-to-end (4 correct placements,
  1 wrong → game over), records `play-{theme}.gif`
- `public/` — `favicon.*`, `logo.svg`, `og.png`, `robots.txt` (AI crawlers
  welcome), `llms.txt`, `humans.txt`; `src/app/sitemap.ts` generates
  `sitemap.xml` from the event data

## Conventions

- `basePath`/`assetPrefix` are `/theo.dong.lich.su` in production only.
- Server components by default; `"use client"` + zustand for interactive
  game state.
- Add user-facing copy to both i18n dictionaries and consume it through
  `useI18n()`/`translate`; do not hardcode English or Vietnamese UI strings.
- Use `motion` for short interface feedback and keep animations compatible
  with reduced-motion preferences.
- Never edit `src/data/` — change YAML in `packages/data/events/` and
  rebuild.
