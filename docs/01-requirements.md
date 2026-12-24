# 01 — Requirements

## Functional

- FR-1: Render the site as a static export deployable to GitHub Pages
  under `basePath: /theo.dong.lich.su`.
- FR-2: Compile `packages/data/events/*.yaml` into validated JSON
  (`pnpm data:build`) consumed by the landing at build time.
- FR-3: Gameplay loop: present events, let the player order/place them on
  a timeline, score against canonical chronology.
- FR-4: Browsing surfaces: era/event listings and detail views from the
  same dataset.
- FR-5: Light/dark themes persisted in `localStorage`.
- FR-6: Vietnamese/English interface copy persisted in `localStorage`; all UI strings live in `src/i18n/languages/vi.json` and `src/i18n/languages/en.json`.
- FR-7: SEO metadata, `sitemap.xml`, `robots.txt`, OG tags per route.

## Non-functional

- NFR-1: Zero runtime server dependencies; `output: "export"` mandatory.
- NFR-2: First-contentful paint < 1.5 s on mid-tier mobile.
- NFR-3: WCAG 2.2 AA: keyboard-operable gameplay, sufficient contrast.
- NFR-4: Deterministic builds — same inputs produce identical `out/`.
- NFR-5: Data validation at build time; bad YAML fails `data:build`.

## Constraints

- Node 26.15.1, pnpm 12.30.1, Python via uv; pinned versions only.
- Vietnamese-first historical content with a fully bilingual Vietnamese/English interface.
