import { describe, expect, it } from 'vitest';
import {
  AI_CRAWLERS,
  BASE_PATH,
  GITHUB_URL,
  JSON_LD,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/seo';

describe('seo constants', () => {
  it('points at the canonical GitHub Pages URL', () => {
    expect(SITE_URL).toBe('https://hieudoanm.github.io/theo.dong.lich.su/');
    expect(SITE_URL.endsWith('/')).toBe(true);
  });

  it('has bilingual names and a descriptive title', () => {
    expect(SITE_NAME).toBe('Theo Dòng Lịch Sử');
    expect(SITE_NAME_EN).toBe('Through the Years');
    expect(SITE_TITLE).toContain(SITE_NAME);
    expect(SITE_DESCRIPTION.length).toBeGreaterThan(40);
  });

  it('uses an empty base path outside production', () => {
    expect(BASE_PATH).toBe('');
  });

  it('declares keywords and a complete OG image', () => {
    expect(SITE_KEYWORDS.length).toBeGreaterThan(3);
    expect(OG_IMAGE.url).toBe(`${SITE_URL}og.png`);
    expect(OG_IMAGE.width).toBeGreaterThan(0);
    expect(OG_IMAGE.height).toBeGreaterThan(0);
  });

  it('links back to the repository', () => {
    expect(GITHUB_URL).toBe('https://github.com/hieudoanm/theo.dong.lich.su');
  });
});

describe('AI_CRAWLERS', () => {
  it('covers the major AI crawlers', () => {
    for (const bot of ['GPTBot', 'ClaudeBot', 'PerplexityBot', 'CCBot']) {
      expect(AI_CRAWLERS).toContain(bot);
    }
  });
});

describe('JSON_LD', () => {
  it('describes the site and the game with stable @ids', () => {
    const types = JSON_LD['@graph'].map((node) => node['@type']);
    expect(types).toEqual(['WebSite', 'VideoGame']);
    expect(JSON_LD['@graph'][0]['@id']).toBe(`${SITE_URL}#website`);
    expect(JSON_LD['@graph'][1]['@id']).toBe(`${SITE_URL}#game`);
  });

  it('is bilingual and free-to-play', () => {
    const game = JSON_LD['@graph'][1];
    expect(game.inLanguage).toEqual(['vi', 'en']);
    expect(game.isAccessibleForFree).toBe(true);
    expect(game.offers?.price).toBe('0');
    expect(game.alternateName).toBe(SITE_NAME_EN);
  });
});
