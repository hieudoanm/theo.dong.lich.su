#!/usr/bin/env node
/**
 * Capture screenshots of the landing for light/dark themes.
 *
 * Serves the static export in ``out/`` and captures every route that exists,
 * numbered per theme under ``e2e/screenshots/{theme}/``. Routes that have not
 * been implemented yet are skipped with a warning, so this script keeps
 * working while pages land incrementally.
 *
 * Prereqs:
 *     pnpm build                          # produces out/
 *     pnpm exec playwright install chromium  # one-time browser download
 *
 * Usage:
 *     node e2e/screenshots.e2e.ts                  # all themes, all routes
 *     node e2e/screenshots.e2e.ts --themes light   # subset
 */

import { existsSync } from 'node:fs';
import path from 'node:path';
import { chromium, type Browser, type Page } from 'playwright';
import {
  collectRoutes,
  DEVICE_SCALE,
  E2E_DIR,
  ensureDir,
  loadBundle,
  OUT_DIR,
  SETTLE_MS,
  startStaticServer,
  VIEWPORT,
} from './lib.ts';

const SCREENSHOTS_DIR = path.join(E2E_DIR, 'screenshots');

function parseArgs(): { themes: string[] } {
  const args = process.argv.slice(2);
  const themes: string[] = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--themes') {
      while (i + 1 < args.length && !args[i + 1].startsWith('--')) {
        themes.push(args[++i]);
      }
    }
  }
  const valid = themes.filter((t) => t === 'light' || t === 'dark');
  return { themes: valid.length > 0 ? valid : ['light', 'dark'] };
}

async function captureTheme(
  browser: Browser,
  base: string,
  theme: string,
  routes: Array<[string, string]>
): Promise<{ captured: number; skipped: string[] }> {
  const outDir = path.join(SCREENSHOTS_DIR, theme);
  await ensureDir(outDir);

  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: DEVICE_SCALE,
    colorScheme: theme as 'light' | 'dark',
  });
  await context.addInitScript(
    (storedTheme) => {
      try {
        window.localStorage.setItem('theo-dong-lich-su:theme', storedTheme);
      } catch {
        // storage unavailable — theme init falls back to prefers-color-scheme
      }
    },
    theme === 'dark' ? 'theo-dark' : 'theo-light'
  );
  const page: Page = await context.newPage();

  let captured = 0;
  const skipped: string[] = [];
  for (const [index, [route, name]] of routes.entries()) {
    const response = await page.goto(base + route, {
      waitUntil: 'networkidle',
    });
    const isMissing =
      !response ||
      response.status() === 404 ||
      (await page.content()).includes('Directory listing for');
    if (isMissing) {
      skipped.push(`${theme}${route}`);
      continue;
    }
    if (route === '/graph/') {
      const preferredEntity = page.getByRole('button', {
        name: 'Chọn thực thể Hà Nội',
      });
      const preferredEntityVisible = await preferredEntity
        .waitFor({ state: 'visible', timeout: 1000 })
        .then(() => true)
        .catch(() => false);
      if (preferredEntityVisible) {
        await preferredEntity.click();
      } else {
        await page
          .getByRole('button', { name: /^Chọn thực thể / })
          .first()
          .click();
      }
      const firstRelationship = page
        .getByRole('button', { name: /^Chọn quan hệ / })
        .first();
      const firstRelationshipVisible = await firstRelationship
        .waitFor({ state: 'visible', timeout: 1000 })
        .then(() => true)
        .catch(() => false);
      if (firstRelationshipVisible) {
        await firstRelationship.click();
      }
      await page
        .locator('#graph-neighborhood-heading')
        .scrollIntoViewIfNeeded();
    }
    await page.waitForTimeout(SETTLE_MS);
    await page.screenshot({
      path: path.join(
        outDir,
        `${String(index + 1).padStart(2, '0')}-${name}.png`
      ),
    });
    captured += 1;
    console.log(
      `[${theme}] ${String(index + 1).padStart(2, '0')}-${name}.png  <-  ${route}`
    );
  }

  await context.close();
  return { captured, skipped };
}

async function main(): Promise<number> {
  const { themes } = parseArgs();

  if (!existsSync(OUT_DIR)) {
    console.error('error: out/ not found — run `pnpm build` first');
    return 1;
  }
  if (!loadBundle()) {
    console.error(
      'error: src/data/vietnam-events.json not found — run `pnpm build` first'
    );
    return 1;
  }

  const { server, port } = await startStaticServer(OUT_DIR);
  const base = `http://127.0.0.1:${port}`;
  const routes = collectRoutes();

  let captured = 0;
  const skipped: string[] = [];
  const browser = await chromium.launch();
  try {
    for (const theme of themes) {
      const result = await captureTheme(browser, base, theme, routes);
      captured += result.captured;
      skipped.push(...result.skipped);
    }
  } finally {
    await browser.close();
    server.close();
  }

  if (skipped.length > 0) {
    console.log(`\nskipped ${skipped.length} route(s) with no page yet:`);
    for (const route of skipped) console.log(`  ${route}`);
  }
  console.log(`\ncaptured ${captured} screenshot(s) -> ${SCREENSHOTS_DIR}/`);
  return 0;
}

main().then(
  (code) => process.exit(code),
  (error) => {
    console.error(error);
    process.exit(1);
  }
);
