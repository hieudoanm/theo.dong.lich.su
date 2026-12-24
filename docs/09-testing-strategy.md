# 09 — Testing Strategy

## Layers

1. **Data pipeline (pytest)** — `packages/data/tests/`: schema validation,
   slug uniqueness, era resolution, JSON output shape. No network.
2. **Unit (Vitest + Testing Library)** — landing components, game logic
   (scoring/ordering helpers), rendering. Co-located `__tests__/`.
3. **Static checks** — `tsc --noEmit`, `eslint`, `prettier --check`.
4. **Build verification** — `pnpm build` emits `out/` with all routes;
   `pnpm data:build` regenerates the JSON deterministically.

## Coverage

- Landing: 80% thresholds (lines/functions/branches/statements) via
  `vitest.config.ts`; `layout.tsx`/`globals.css` excluded like siblings.
- Data: pytest suite must cover validation failure paths.

## Acceptance criteria

- `pnpm typecheck && pnpm lint && pnpm test && pnpm build` green on
  master and PRs (`ci-landing.yaml`), plus `pnpm data:test`.
- Fixture events round-trip: YAML → JSON → rendered routes.
