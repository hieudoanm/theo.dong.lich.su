# 08 — Tech Stack

| Layer | Choice | Policy |
| --- | --- | --- |
| Runtime | Node 26.15.1 (`.nvmrc`) | Exact pin |
| Package manager | pnpm 12.30.1 | `packageManager` field |
| Workspace | pnpm workspaces (`packages/*`) | Root scripts via `pnpm --filter` |
| Framework | Next.js 16.5.3 (App Router, Turbopack) | `output: "export"` mandatory |
| UI | React 19.3.1, TypeScript 6.0.3, zustand 5.1.1 | Strict mode |
| Styling | Tailwind CSS 4.3.5 + daisyUI 5.8.3 | Themes in `globals.css` |
| Data pipeline | Python ≥3.11 via uv, PyYAML, hatchling, pytest | `packages/data` only |
| Testing | Vitest 5.1.2 + Testing Library (landing); pytest (data) | 80% coverage (landing) |
| Lint/format | ESLint 10 + eslint-config-next, Prettier 3.10 | Husky + lint-staged |
| Commits | commitlint (conventional) | Enforced on commit-msg |
| Deps | Renovate `rangeStrategy: pin` | No `^`/`~` ranges |

## Forbidden

- Server runtimes, API routes, runtime data fetching.
- Node dependencies inside `packages/data`; Python deps inside
  `packages/landing`.
- Editing generated `packages/landing/src/data/*.json` directly.
- Analytics/telemetry of any kind.
- New runtime dependencies without updating this document.
