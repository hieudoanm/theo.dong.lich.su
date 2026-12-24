# 03 — User Stories

| ID | Story | Acceptance |
| --- | --- | --- |
| US-1 | As a player, I want a round of events to order chronologically | Round presents shuffled events; correct answers score immediately and the first mistake opens the result surface |
| US-2 | As a player, I want to learn context for each event | Reveal phase shows a one-paragraph summary and canonical date per event |
| US-3 | As a learner, I want to browse by era | `/eras` index and `/eras/[slug]` detail list events in order |
| US-4 | As a learner, I want event detail pages | `/events/[slug]` renders full context with prev/next nav |
| US-5 | As a player, I want dark mode | Toggle persists via `localStorage`; respects `prefers-color-scheme` |
| US-6 | As a contributor, I want to add events as data | YAML in `packages/data/events/` + `pnpm data:build` publishes them |
| US-7 | As a mobile player, I want touch-friendly gameplay | Drag/tap ordering works on touch; no hover-only interactions |
