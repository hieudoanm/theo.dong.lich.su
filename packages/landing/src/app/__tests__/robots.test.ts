import { describe, expect, it } from 'vitest';
import robots from '@/app/robots';
import { AI_CRAWLERS, SITE_URL } from '@/lib/seo';

describe('robots', () => {
  it('allows all crawlers and AI bots, and points at the sitemap', () => {
    const result = robots();
    expect(result.sitemap).toBe(`${SITE_URL}sitemap.xml`);
    const rules = Array.isArray(result.rules) ? result.rules : [result.rules];
    const wildcard = rules.find((rule) => rule.userAgent === '*');
    expect(wildcard?.allow).toBe('/');
    const aiRule = rules.find(
      (rule) =>
        Array.isArray(rule.userAgent) && rule.userAgent.includes('GPTBot')
    );
    expect(aiRule).toBeDefined();
    for (const bot of AI_CRAWLERS) {
      expect(aiRule?.userAgent).toContain(bot);
    }
  });
});
