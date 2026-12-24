# 00 — Overview

## Vision

A Vietnamese-first history timeline game: players drag or place events
onto a chronological river, learning Vietnamese history through play.
Content is curated, validated event data; the experience is fast,
readable, and fully static.

## Scope

- Static game/reading experience at `/` (GitHub Pages).
- Timeline gameplay: place/order events, receive accuracy feedback.
- Event browsing: eras, entries, and detail views driven by generated
  JSON data.
- Vietnamese-first copy with light/dark themes and SEO metadata.

## Out of scope

- User accounts, leaderboards requiring a backend, comments, or any
  server runtime.
- Real-time multiplayer; gameplay is single-player/local.
- Native/desktop apps (may be added later under `packages/apps/`).

## Success criteria

- Lighthouse ≥ 90 performance/accessibility on the landing route.
- A new event requires only a YAML edit + `pnpm data:build` — no page
  changes.
- Malformed event data fails the data pipeline, never the site build.
