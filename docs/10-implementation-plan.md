# 10 — Implementation Plan

## Phase 1 — Foundation (this scaffold)

- Repo skeleton: pnpm workspace, husky/commitlint/lint-staged, community
  files, docs series, CI.
- `packages/data` uv pipeline: YAML schema, validation, JSON emission.
- `packages/landing` shell: layout, themes, header/footer, error pages,
  sitemap, robots.

## Phase 2 — Content surfaces

- `/eras` + `/eras/[slug]` + `/events/[slug]` routes over generated JSON.
- First curated dataset: foundational Vietnamese-history eras/events.

## Phase 3 — Gameplay

- `/play` round loop: setup → ordering → scoring → result.
- Scoring rules, streaks, sudden-death round ending and score sharing.

## Phase 4 — Polish & distribution

- OG images, reading-time, tag pages, RSS.
- Optional desktop/mobile companions under `packages/apps/`.
