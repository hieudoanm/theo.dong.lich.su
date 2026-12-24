# 02 — Features

## Landing (`/`)

- Editorial hero with a live gameplay mock built from real events.
- Quick-start CTA into the gameplay surface.
- Dataset statistics and featured event links.

## Gameplay

- One unlimited high-score round: events continue until the first mistake.
- One persistent gameplay screen: setup/help, the full dataset browser, and the
  final result/share surface open as modals above the timeline instead of
  replacing the play screen.
- Player positions each event on the timeline; one incorrect placement ends the round.
- Years and date clues inside question text are automatically obscured.
- Scoring: exactly one point per correctly placed event.
- Correct placements immediately enter the timeline, update the score, and
  remain highlighted in green while the next event is shown.
- Incorrect placements end the round immediately: the result modal opens at
  once with the event, correct year, chosen position, and canonical position;
  the same wrong/correct placement markers remain visible on the underlying
  timeline when the modal is closed.
- Local best score plus a generated result image for sharing after each round.
- Purposeful `motion` animation: question-card transitions, layout-aware timeline insertion, correct-answer emphasis, slot hover/tap feedback, modal/result entrances, and reduced-motion support.

## Browsing

- Era index and era detail pages.
- Event detail pages (canonical date, context, sources).
- Prev/next navigation through the dataset.

## Reading experience

- Era and event pages use compact editorial layouts with breadcrumbs and
  source links.
- Vietnamese/English language toggle, persisted across visits.
- Light/dark theme toggle, persisted across visits.

## Discovery & sharing

- `sitemap.xml`, `robots.txt`, Open Graph/Twitter metadata per route.
- Canonical URLs under the Pages base path.
