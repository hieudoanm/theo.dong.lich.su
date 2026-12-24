#!/usr/bin/env node
/**
 * Play the timeline game end-to-end and record a GIF of the run.
 *
 * Serves ``out/``, starts a game at ``/play/``, places ``--rounds`` events
 * correctly (computed from the event data + on-screen timeline years), then
 * places one deliberately wrong to trigger game over and opens the result
 * modal. The session is recorded per theme to ``e2e/videos/play-{theme}.gif``.
 *
 * Prereqs:
 *     pnpm build                          # produces out/
 *     pnpm exec playwright install chromium  # one-time browser download
 *     ffmpeg                              # GIF conversion
 *
 * Usage:
 *     node e2e/play.e2e.ts                  # both themes
 *     node e2e/play.e2e.ts --themes dark    # subset
 *     node e2e/play.e2e.ts --rounds 6       # correct answers before the miss (default 4)
 */

import { existsSync } from 'node:fs';
import path from 'node:path';
import { chromium, type Browser, type Page } from 'playwright';
import {
  DEVICE_SCALE,
  E2E_DIR,
  ensureDir,
  loadBundle,
  OUT_DIR,
  rm,
  saveVideoAsGif,
  SETTLE_MS,
  startStaticServer,
  VIEWPORT,
  type EventData,
} from './lib.ts';

const VIDEOS_DIR = path.join(E2E_DIR, 'videos');
const CORRECT_ROUNDS = 4;
const DWELL_MS = 600;

function parseArgs(): { themes: string[]; rounds: number } {
  const args = process.argv.slice(2);
  const themes: string[] = [];
  let rounds = CORRECT_ROUNDS;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--themes') {
      while (i + 1 < args.length && !args[i + 1].startsWith('--')) {
        themes.push(args[++i]);
      }
    } else if (args[i] === '--rounds' && args[i + 1]) {
      rounds = Math.max(1, Number.parseInt(args[++i], 10) || CORRECT_ROUNDS);
    }
  }
  const valid = themes.filter((t) => t === 'light' || t === 'dark');
  return { themes: valid.length > 0 ? valid : ['light', 'dark'], rounds };
}

// Mirrors declue() in src/games/theo-dong-lich-su/engine.ts so the bot can
// identify the dealt card by comparing against each event's declued text.
const DECLUE_RULES: ReadonlyArray<readonly [RegExp, string]> = [
  [/\d{1,2}\/\d{1,2}\/\d{3,4}/g, '__/__/____'],
  [/\b\d{1,2}\s+tháng\b/g, '____ tháng'],
  [/\btháng\s+\d{1,2}\b/gi, 'tháng ____'],
  [/\bngày\s+\d{1,2}\b/gi, 'ngày ____'],
  [/\bnăm\s+\d{3,4}\s*TCN\b/gi, 'năm ____ TCN'],
  [/\bnăm\s+\d{3,4}\b(?:\s*(?:SCN|CN)\b)?/gi, 'năm ____'],
  [/\b\d{3,4}\s*TCN\b/g, '____ TCN'],
  [/\b\d{3,4}\s*(?:SCN|CN)\b/gi, '____'],
  [/\bthế kỷ\s+(?:\d+|[ivxlcdm]+)\b/gi, 'thế kỷ ____'],
  [/\bthập niên\s+\d+\w*/gi, 'thập niên ____'],
  [
    /(?<![\d.,])\d{3,4}s?(?![\d.,]\d)(?!\s*(?:năm|người|lần|%|km\b|kg\b|cm\b|mm\b|m\b|tấn|lít|đô|tàu|máy bay|trực thăng|chiếc|quả|thớt|voi|ngựa|xe|súng|pháo|đại bác|chiến mã|ha\b|vạn|triệu|tỷ|nghìn|ngàn|số))/g,
    '____',
  ],
];

const declue = (text: string): string => {
  let out = text;
  for (const [pattern, replacement] of DECLUE_RULES) {
    out = out.replace(pattern, replacement);
  }
  out = out
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([,;:])\s*([,;:])/g, '$1')
    .trim();
  out = out.replace(/^[^,;:]{0,60}?____[^,;:]{0,30}?\s*[:,;]\s*/, '');
  return out.replace(/\s{2,}/g, ' ').trim();
};

const normalize = (text: string): string => text.replace(/\s+/g, ' ').trim();

/** Match the on-card (de-clued) title + summary back to its source event. */
function matchEvent(
  cardTitle: string,
  cardSummary: string,
  events: EventData[]
): EventData | null {
  const wantTitle = normalize(cardTitle);
  const wantSummary = normalize(cardSummary);
  const matches = events.filter(
    (event) =>
      normalize(declue(event.title)) === wantTitle &&
      normalize(declue(event.summary)) === wantSummary
  );
  return matches.length === 1 ? matches[0] : null;
}

function parseTimelineYear(text: string): number | null {
  const tcn = text.includes('TCN');
  const m = text.match(/\d+/);
  if (!m) return null;
  const year = Number.parseInt(m[0], 10);
  if (!Number.isFinite(year)) return null;
  return tcn ? -year : year;
}

interface RoundPlan {
  event: EventData;
  playerStart: number;
  playerEnd: number;
  slotCount: number;
}

async function readRoundState(
  page: Page,
  events: EventData[]
): Promise<RoundPlan | null> {
  const card = page.locator('article').first();
  const title = (await card.locator('h3').first().textContent()) ?? '';
  const summary = (await card.locator('p').first().textContent()) ?? '';
  const event = matchEvent(title.trim(), summary.trim(), events);
  if (!event) return null;

  const yearTexts = await page
    .locator('section[aria-label="Dòng thời gian"] .font-mono')
    .allTextContents();
  const years = yearTexts
    .map(parseTimelineYear)
    .filter((y): y is number => y !== null)
    .sort((a, b) => a - b);

  // Mirrors engine.findInsertionRange + checkPlacement clamping.
  const rangeStart = years.findIndex((y) => y >= event.year);
  const rangeEnd = years.findIndex((y) => y > event.year);
  const start = Math.max(1, rangeStart === -1 ? years.length : rangeStart);
  const end = Math.min(
    years.length - 1,
    rangeEnd === -1 ? years.length : rangeEnd
  );

  return {
    event,
    playerStart: start,
    playerEnd: end,
    slotCount: years.length - 1,
  };
}

const cardTitle = (page: Page) =>
  page.locator('article h3').first().textContent();

async function waitForNewCard(page: Page, previous: string): Promise<void> {
  await page.waitForFunction(
    (prev) => {
      const el = document.querySelector('article h3');
      return el !== null && el.textContent !== prev;
    },
    previous,
    { timeout: 10_000 }
  );
  await page.waitForTimeout(SETTLE_MS);
}

async function playOnce(
  browser: Browser,
  base: string,
  theme: string,
  events: EventData[],
  correctRounds: number
): Promise<void> {
  const videoDir = path.join(VIDEOS_DIR, 'play', theme);
  const gifPath = path.join(VIDEOS_DIR, `play-${theme}.gif`);
  await ensureDir(videoDir);

  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: DEVICE_SCALE,
    colorScheme: theme as 'light' | 'dark',
    recordVideo: { dir: videoDir, size: VIEWPORT },
  });
  await context.addInitScript(
    (storedTheme) => {
      try {
        window.localStorage.setItem('theo-dong-lich-su:theme', storedTheme);
      } catch {
        // ignore — prefers-color-scheme fallback applies
      }
    },
    theme === 'dark' ? 'theo-dark' : 'theo-light'
  );
  const page: Page = await context.newPage();
  const video = page.video();

  try {
    await page.goto(base + '/play/', { waitUntil: 'networkidle' });
    // Setup modal opens over the menu — its button is the last match in DOM.
    await page.getByRole('button', { name: 'Bắt đầu chơi' }).last().click();
    await page.waitForSelector('article h3', { timeout: 10_000 });

    for (let round = 1; round <= correctRounds + 1; round++) {
      const prevTitle = (await cardTitle(page)) ?? '';
      const plan = await readRoundState(page, events);
      if (!plan) {
        throw new Error(`round ${round}: could not match card to an event`);
      }

      let index = plan.playerStart;
      if (round > correctRounds) {
        // Deliberately wrong slot outside [playerStart, playerEnd].
        for (let i = 1; i <= plan.slotCount; i++) {
          if (i < plan.playerStart || i > plan.playerEnd) {
            index = i;
            break;
          }
        }
      }
      console.log(
        `[${theme}] round ${round}: year=${plan.event.year} slots=${plan.slotCount} pick=${index} (${round <= correctRounds ? 'correct' : 'wrong'})`
      );

      await page
        .getByRole('button', { name: 'Đặt ở đây' })
        .nth(index - 1)
        .click();
      await page.waitForTimeout(DWELL_MS);

      if (round <= correctRounds) {
        await waitForNewCard(page, prevTitle);
      }
    }

    // Game over auto-opens the result modal — hold it for the recording.
    await page
      .getByRole('button', { name: 'Chia sẻ kết quả' })
      .waitFor({ state: 'visible', timeout: 10_000 });
    await page.waitForTimeout(2500);
    console.log(`[${theme}] game over reached`);
  } finally {
    await context.close();
    if (video) {
      const raw = await video.path();
      await saveVideoAsGif(raw, gifPath);
      await rm(videoDir, { recursive: true, force: true });
    }
  }
}

async function main(): Promise<number> {
  const { themes, rounds } = parseArgs();

  if (!existsSync(OUT_DIR)) {
    console.error('error: out/ not found — run `pnpm build` first');
    return 1;
  }
  const bundle = loadBundle();
  if (!bundle) {
    console.error(
      'error: src/data/vietnam-events.json not found — run `pnpm build` first'
    );
    return 1;
  }

  const { server, port } = await startStaticServer(OUT_DIR);
  const base = `http://127.0.0.1:${port}`;

  const browser = await chromium.launch();
  try {
    for (const theme of themes) {
      await playOnce(browser, base, theme, bundle.events, rounds);
    }
  } finally {
    await browser.close();
    server.close();
  }

  console.log(`\nrecorded ${themes.length} gameplay GIF(s) -> ${VIDEOS_DIR}/`);
  return 0;
}

main().then(
  (code) => process.exit(code),
  (error) => {
    console.error(error);
    process.exit(1);
  }
);
