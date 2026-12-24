# 11 — Deployment

## CI (`ci-landing.yaml`)

- Triggers: push to `master` and PRs touching `packages/**`, workspace
  files, or the workflow itself.
- Job `landing-build` (ubuntu): pnpm install → `pnpm data:test` (pytest
  via uv) → `pnpm typecheck` → `pnpm lint` → `pnpm test` → `pnpm build`
  (runs `data:build` first) → upload `packages/landing/out`.
- Job `landing-deploy`: `actions/deploy-pages` on `master` only.

## GitHub Pages

- Site URL: `https://hieudoanm.github.io/theo.dong.lich.su/`
- `basePath`/`assetPrefix` are `/theo.dong.lich.su` in production only;
  dev server uses root paths.

## Release model

- Continuous deployment from `master`; no versioned releases initially.
- If CLI/desktop surfaces are added later, add `ci-cli`/`ci-desktop` and
  `ci-release` following the sibling-repo pattern.
