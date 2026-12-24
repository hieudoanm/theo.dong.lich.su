# 12 — Operations

## Monitoring

- GitHub Pages hosting; no external uptime dependency.
- CI failures surface via Actions notifications; no external alerting.

## Security

- No secrets, no runtime server, no user input handling — attack surface
  is limited to the build pipeline.
- `pnpm-workspace.yaml` sets `minimumReleaseAge: 0`; revisit if supply-
  chain policy tightens.
- Dependency updates flow through Renovate (`renovate.json`, pinned
  ranges); security fixes via Dependabot alerts.
- `packages/data` deps are pinned in `pyproject.toml` + `uv.lock`.

## Logging

- Landing code uses `src/lib/logger.ts` (`createLogger`/`logger`) rather
  than direct `console.*` calls. Entries include an ISO UTC timestamp,
  level, scope, and message; browsers receive CSS-colored console output
  and Node receives ANSI colors when the terminal supports them.
- Pipeline code uses `theo_dong_lich_su_data.logger` (`get_logger`) rather
  than `print` in CLI flows. The `tdls-data` CLI emits the same timestamp,
  level, scope, and message shape, with ANSI colors enabled for terminals
  and disabled for pipes unless `FORCE_COLOR=1` is set.
- `NO_COLOR=1` disables ANSI colors in both environments.

## Rollback

- Revert the offending commit on `master`; Pages redeploys
  automatically. Disable Pages deploy in repo settings to freeze.
- `out/` and `src/data/*.json` are build artifacts — never edit or
  commit them.

## Content operations

- Event changes are YAML PRs against `packages/data/events/`; checklist:
  schema validity, slug uniqueness, year sanity, source links.
- Run `pnpm data:test` and `pnpm data:build` locally before pushing.
