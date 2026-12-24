import { describe, expect, it } from 'vitest';
import manifest from '@/app/manifest';
import { BASE_PATH, SITE_NAME, SITE_TITLE } from '@/lib/seo';

describe('manifest', () => {
  it('describes an installable standalone app', () => {
    const result = manifest();
    expect(result.name).toBe(SITE_TITLE);
    expect(result.short_name).toBe(SITE_NAME);
    expect(result.display).toBe('standalone');
    expect(result.start_url).toBe(`${BASE_PATH}/`);
    expect(result.scope).toBe(`${BASE_PATH}/`);
  });

  it('ships svg, ico and apple-touch icons', () => {
    const types = (manifest().icons ?? []).map((icon) => icon.type);
    expect(types).toContain('image/svg+xml');
    expect(types).toContain('image/x-icon');
    expect(types).toContain('image/png');
  });
});
