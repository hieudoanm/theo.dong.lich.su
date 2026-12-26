# Theo Dòng Lịch Sử

> **A Vietnamese-first timeline game and historical reference: Vietnamese history, one milestone at a time.**

**Play now:** <https://hieudoanm.github.io/theo.dong.lich.su/>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="packages/landing/e2e/videos/play-dark.gif" />
    <img src="packages/landing/e2e/videos/play-light.gif" alt="Gameplay: placing Vietnamese historical events on a timeline, then reviewing the correct position after a mistake" width="880" />
  </picture>
</p>

## The pitch

Vietnamese history is often remembered as a dense list of names and dates.
**Theo Dòng Lịch Sử** turns that chronology into a quick game of judgement
while remaining useful as a historical reference.

On each turn, the player receives one event with its year and time clues
hidden, then chooses where it belongs on the timeline. Every correct placement
scores one point; the first incorrect placement ends the game. The result view
shows where the event was placed, where it belongs, and enough context to make
the mistake useful rather than terminal.

The same curated dataset also powers era pages, individual event pages, and a
read-only knowledge graph that keeps relationship status, evidence assessment,
source verification, human review, and dating uncertainty distinct.

## Who it is for

- **Students** reviewing Vietnamese history through active recall.
- **Casual players** who enjoy quick, high-score puzzle games.
- **Teachers and parents** looking for a lightweight classroom or discussion
  starter.
- **History-curious readers** who prefer exploration over memorisation.

## How a game works

1. One anchor milestone opens the timeline.
2. A new historical event appears without revealing its year.
3. Choose where it belongs before, between, or after the milestones already
   shown.
4. A correct placement scores one point and starts the next turn.
5. The first incorrect placement ends the game and reveals the correct
   position; completing the deck also ends the game.
6. Beat the local best score and share the generated result image.

## Why it is compelling

- **Instantly understandable:** read the event, choose a gap, score one point.
- **Sudden-death tension:** a streak can end on any turn, but completing the
  full deck remains possible.
- **Educational feedback:** wrong answers become teachable moments instead of
  dead ends.
- **A reference, not only a game:** hundreds of curated events can be explored
  by era, with detail pages, context, and source links.
- **Evidence-aware exploration:** the knowledge graph links entities and
  relationships to canonical events and sources without flattening uncertainty
  into a single verification badge.
- **Vietnamese-first, bilingual by design:** Vietnamese remains the default,
  while the full interface can switch to English instantly; UI copy is
  centralised in parallel `vi.json` and `en.json` dictionaries.
- **Fast and private:** a fully static site with no accounts, backend,
  analytics, or telemetry.

## Product experience

- Sudden-death timeline gameplay over a finite curated deck.
- Snappy correct-answer flow with the latest correct placement highlighted.
- Immediate game-over feedback showing both the chosen and correct positions.
- Local best-score tracking and a generated image for sharing results.
- Era index, event detail pages, previous/next navigation, and source links.
- A read-only knowledge graph with entity search, relationship filtering,
  evidence inspection, and explicit uncertainty states.
- Responsive desktop-first interface with light and dark monochrome themes.
- Purposeful motion for card transitions, timeline insertion, correct-answer
  feedback, and result presentation, with reduced-motion support.
- SEO, Open Graph, sitemap, and static GitHub Pages deployment built in.

## Screenshots

<table>
  <tr>
    <td width="50%"><img src="packages/landing/e2e/screenshots/light/01-home.png" alt="Home page introducing both the timeline game and historical exploration" /></td>
    <td width="50%"><img src="packages/landing/e2e/screenshots/light/05-era-detail.png" alt="Era detail page showing a chronological list of historical events" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Home</strong><br /><sub>A concise game introduction beside a live timeline preview.</sub></td>
    <td align="center"><strong>Era browsing</strong><br /><sub>Explore milestones in chronological context.</sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="packages/landing/e2e/screenshots/light/06-event-detail.png" alt="Event detail page with dating context, location, and references" /></td>
    <td width="50%"><img src="packages/landing/e2e/screenshots/light/03-knowledge-graph.png" alt="Knowledge graph showing an entity neighbourhood and evidence inspector" /></td>
  </tr>
  <tr>
    <td align="center"><strong>Event detail</strong><br /><sub>Dating, location, context, and references on one page.</sub></td>
    <td align="center"><strong>Knowledge graph</strong><br /><sub>Inspect relationships and evidence without hiding uncertainty.</sub></td>
  </tr>
</table>

## Architecture

The project is deliberately small and static:

| Layer      | Technology                                                      | Purpose                                                                    |
| ---------- | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Game/UI    | Next.js 16, React 19, TypeScript, Tailwind CSS, daisyUI, motion | Static bilingual game, browsing pages, graph explorer, themes, and sharing |
| State      | zustand                                                         | Deterministic client-side game state                                       |
| Data       | Python, uv, PyYAML, pytest                                      | Validate curated YAML and compile event and knowledge-graph JSON           |
| Deployment | GitHub Actions + GitHub Pages                                   | Reproducible static publishing                                             |

Content is data, not hardcoded page markup. Adding or correcting an event is a
YAML edit plus a data build; malformed data fails validation before it can
break the site.

## Repository layout

| Path               | Contents                                                                       |
| ------------------ | ------------------------------------------------------------------------------ |
| `packages/landing` | `@theo-dong-lich-su/landing` — Next.js static export, game, and graph explorer |
| `packages/data`    | `theo-dong-lich-su-data` — Python/uv event and knowledge-graph data pipeline   |
| `docs/`            | Numbered product and engineering specification                                 |
| `assets/`          | Branding sources and generated assets                                          |

## Quick start

```bash
pnpm install
pnpm data:build   # YAML events + graph -> packages/landing/src/data/*.json
pnpm dev          # http://localhost:3000
pnpm build        # static export -> packages/landing/out
```

## Checks

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
pnpm data:test    # pytest for the data pipeline
pnpm data:validate && pnpm data:review-check && pnpm data:graph-validate
```

## README media

The screenshots and gameplay GIFs are generated from the production static
export and committed to the repository. To refresh them after UI or copy
changes:

```bash
pnpm build
pnpm --filter @theo-dong-lich-su/landing e2e:capture
pnpm --filter @theo-dong-lich-su/landing e2e:play
```

The capture scripts require ffmpeg and a one-time Playwright browser install:

```bash
pnpm --filter @theo-dong-lich-su/landing exec playwright install chromium
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow and
[AGENTS.md](AGENTS.md) for repository conventions.

## License

[MIT](LICENSE)
