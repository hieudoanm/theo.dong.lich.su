# Theo Dòng Lịch Sử

> **A Vietnamese-first history timeline game where one wrong answer ends the run.**

**Play now:** <https://hieudoanm.github.io/theo.dong.lich.su/>

![Gameplay: placing events on the timeline until a wrong answer ends the run](https://raw.githubusercontent.com/hieudoanm/theo.dong.lich.su/master/packages/landing/e2e/videos/play-light.gif)

## The pitch

Vietnamese history is rich, dramatic, and often remembered as a dense list of
names and dates. **Theo Dòng Lịch Sử** turns that chronology into a fast game
of judgment: one event appears at a time, and the player must place it in the
correct position on a growing river of time.

Every correct placement is worth exactly one point. Every mistake ends the
round — but not the learning. The game immediately shows where the event was
placed, where it belongs, and the historical context needed to remember it
next time.

The result is a simple, tense, replayable way to build chronological intuition:
easy to start in seconds, difficult to master, and naturally shareable.

## Who it is for

- **Students** reviewing Vietnamese history through active recall.
- **Casual players** who enjoy quick, high-score puzzle games.
- **Teachers and parents** looking for a lightweight classroom or discussion
  starter.
- **History-curious readers** who prefer exploration over memorisation.

## How a round works

1. Two anchor events open the timeline.
2. A new historical event appears without revealing its year.
3. Choose where it belongs between the events already on the timeline.
4. Correct answers score one point and immediately continue the run.
5. The first wrong answer ends the round and reveals the correct placement.
6. Beat the local best score and share the generated result image.

## Why it is compelling

- **Instantly understandable:** one rule, one point per correct event.
- **High tension:** unlimited rounds continue until the first mistake.
- **Educational feedback:** wrong answers become teachable moments instead of
  dead ends.
- **Shareable by design:** results are easy to compare and send to friends.
- **Vietnamese-first, bilingual by design:** Vietnamese remains the default,
  while the full interface can switch to English instantly; UI copy is
  centralized in parallel `vi.json` and `en.json` dictionaries.
- **Browsable knowledge base:** hundreds of curated events can be explored by
  era, with detail pages, context, and source links.
- **Fast and private:** a fully static site with no accounts, backend,
  analytics, or telemetry.

## Product experience

- Unlimited sudden-death timeline gameplay.
- Snappy correct-answer flow with the latest correct placement highlighted.
- Immediate game-over feedback showing both the chosen and correct positions.
- Local best-score tracking and a generated image for sharing results.
- Era index, event detail pages, previous/next navigation, and source links.
- Responsive desktop-first interface with light and dark monochrome themes.
- Purposeful motion for card transitions, timeline insertion, correct-answer
  feedback, and result presentation, with reduced-motion support.
- SEO, Open Graph, sitemap, and static GitHub Pages deployment built in.

## Architecture

The project is deliberately small and static:

| Layer      | Technology                                                      | Purpose                                                    |
| ---------- | --------------------------------------------------------------- | ---------------------------------------------------------- |
| Game/UI    | Next.js 16, React 19, TypeScript, Tailwind CSS, daisyUI, motion | Static bilingual game, browsing pages, themes, and sharing |
| State      | zustand                                                         | Deterministic client-side game state                       |
| Data       | Python, uv, PyYAML, pytest                                      | Validate curated YAML and compile it into JSON             |
| Deployment | GitHub Actions + GitHub Pages                                   | Reproducible static publishing                             |

Content is data, not hardcoded page markup. Adding or correcting an event is a
YAML edit plus a data build; malformed data fails validation before it can
break the site.

## Repository layout

| Path               | Contents                                                      |
| ------------------ | ------------------------------------------------------------- |
| `packages/landing` | `@theo-dong-lich-su/landing` — Next.js static export and game |
| `packages/data`    | `theo-dong-lich-su-data` — Python/uv event-data pipeline      |
| `docs/`            | Numbered product and engineering specification                |
| `assets/`          | Branding sources and generated assets                         |

## Quick start

```bash
pnpm install
pnpm data:build   # YAML events -> packages/landing/src/data/vietnam-events.json
pnpm dev          # http://localhost:3000
pnpm build        # static export -> packages/landing/out
```

## Checks

```bash
pnpm typecheck && pnpm lint && pnpm test && pnpm build
pnpm data:test    # pytest for the data pipeline
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow and
[AGENTS.md](AGENTS.md) for repository conventions.

## License

[MIT](LICENSE)
