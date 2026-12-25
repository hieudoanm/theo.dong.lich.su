import { describe, expect, it } from 'vitest';
import sitemap from '@/app/sitemap';
import { ERAS, EVENTS } from '@/lib/content';

describe('sitemap', () => {
  it('lists every static and dynamic route', () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);
    expect(urls).toContain('https://hieudoanm.github.io/theo.dong.lich.su');
    expect(urls).toContain(
      'https://hieudoanm.github.io/theo.dong.lich.su/play'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/theo.dong.lich.su/eras'
    );
    expect(urls).toContain(
      'https://hieudoanm.github.io/theo.dong.lich.su/graph'
    );
    expect(urls).toHaveLength(4 + ERAS.length + EVENTS.length);
    expect(entries[0].lastModified).toBeInstanceOf(Date);
  });
});
