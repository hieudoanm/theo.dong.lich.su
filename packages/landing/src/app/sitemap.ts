import type { MetadataRoute } from 'next';
import { ERAS, EVENTS } from '@/lib/content';

export const dynamic = 'force-static';

const BASE_URL = 'https://hieudoanm.github.io/theo.dong.lich.su';

const sitemap = (): MetadataRoute.Sitemap =>
  [
    '',
    '/play',
    '/eras',
    '/graph',
    ...ERAS.map((era) => `/eras/${era.slug}`),
    ...EVENTS.map((event) => `/events/${event.slug}`),
  ].map((path) => ({
    url: `${BASE_URL}${path}`,
    lastModified: new Date('2026-12-24'),
  }));

export default sitemap;
