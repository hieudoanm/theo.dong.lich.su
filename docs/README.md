# theo.dong.lich.su — Documentation

Product strategy · requirements · architecture · data model · delivery
roadmap for Theo Dòng Lịch Sử, a Vietnamese-history timeline game.

## Normative documents

| #   | Document                                                 | Governs                                                    |
| --- | -------------------------------------------------------- | ---------------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                                   |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                     |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                     |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                        |
| 04  | [`04-architecture.md`](04-architecture.md)               | Package boundaries, data pipeline, site structure          |
| 05  | [`05-data-model.md`](05-data-model.md)                   | YAML event schema and generated JSON contract              |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Site routes and URL surface                                |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Pages, themes, typography, game surfaces                   |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                 |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria                 |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                       |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, releases, GitHub Pages                                 |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback                 |

---

## Product vision

**Theo Dòng Lịch Sử** ("Follow the River of History") is a Vietnamese-first
history timeline **game**: players place real historical events on a
chronological river and are scored on accuracy. It is a static,
client-rendered experience — all content is validated YAML compiled to
JSON at build time, deployed to GitHub Pages.

## Principles

1. **Content is data.** Every event lives as validated YAML under
   `packages/data/events/`; the site never hard-codes history.
2. **Static by default.** `output: "export"` stays; zero server runtime,
   zero runtime fetching.
3. **Game, not feed.** Scoring, ordering, and feedback mechanics are the
   product; presentation serves them.
4. **Boring technology.** Next.js + Tailwind + daisyUI + Python/uv only;
   new dependencies require justification in `08-tech-stack.md`.
