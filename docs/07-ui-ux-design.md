# 07 — UI/UX Design

## Visual language

- Editorial, typography-first interface: system sans-serif body text and a
  serif display face for headings.
- DaisyUI 5 themes `theo-light` / `theo-dark`. The interface is monochrome:
  black, white, and neutral grays carry the primary actions and visual
  hierarchy. Semantic colors are reserved: red means errors and wrong answers,
  green means correct answers and success, and yellow means warnings or
  cautionary emphasis.
- Border-first cards and panels; no gradients, decorative shadows, filler
  badges, or uppercase label ornamentation. Buttons and compact event
  selectors use fully rounded pill geometry.
- The timeline is the signature visual: monochrome year rails/markers, dashed
  placement slots, and a green animated marker for the canonical position
  after a round-ending mistake.
- Numbers that represent years, scores, counts, or positions use tabular
  figures. Body copy stays in the normal text face.
- The interface is bilingual. Vietnamese is the default; the header language
  toggle switches all chrome, gameplay instructions, category labels, units,
  and ordinal formatting between `vi.json` and `en.json` without a reload.

## Layout

- Sticky solid header: brand mark, primary navigation, and theme toggle.
- Minimal footer; important dataset statistics belong in page content rather
  than repeated furniture.
- Content columns are constrained for readability, while gameplay uses the
  full desktop width up to `max-w-6xl`.
- Landing hero pairs the specific sudden-death headline with a real gameplay
  mock using actual events rather than generic illustrations.

## Gameplay UX

- `/play` is one persistent gameplay screen. Secondary surfaces — setup and
  instructions, the full dataset browser, and the final result/share panel —
  are modal dialogs above the game board. Closing a modal returns to the same
  underlying timeline state rather than navigating to another screen.
- Desktop gameplay uses two open columns separated only by a vertical divider:
  a viewport-responsive question area on the left filling the available column
  height, and an independently scrollable timeline column on the right. The
  application shell keeps the navbar and footer on screen while the central
  route container scrolls; on desktop the play layout fits that container so
  only the timeline column needs to scroll.
- Question text hides years and date clues automatically; the year remains
  masked as `????` while the event is being placed and is revealed when a
  round-ending mistake is shown.
- Ordering surface: tappable interior timeline slots only — never before the
  earliest anchor or after the latest anchor; slots are native buttons for
  touch and keyboard operation.
- Feedback appears only after placement, avoiding disabled filler controls.
  Correct answers snap directly into the timeline: the score updates, the next
  event appears immediately, and the latest correct row is highlighted green
  with a check mark and scrolled into view. Incorrect answers immediately
  open the round-ending result modal, which names the event and explains both
  the chosen and correct positions; after closing it, the underlying timeline
  keeps the wrong-slot and correct-position markers visible.
- Animation uses the `motion` package and stays purposeful: question cards
  cross-fade/slide between turns, timeline rows animate layout changes and
  correct-answer emphasis, placement slots have hover/tap feedback, and result
  details/modals enter with short spring or easing transitions. `MotionConfig`
  respects the user's `prefers-reduced-motion` setting.

## Accessibility

- Semantic landmarks; gameplay fully keyboard-operable.
- Modal dialogs use `role="dialog"`, labelled headings, Escape/backdrop close,
  focus containment, and an inert underlying game board.
- Visible focus styles on interactive placement slots and controls.
- Muted text is kept at contrast-safe opacity in both themes.
- `prefers-reduced-motion` respected.
