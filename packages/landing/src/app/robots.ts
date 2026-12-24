import type { MetadataRoute } from 'next';
import { AI_CRAWLERS, SITE_URL } from '@/lib/seo';

export const dynamic = 'force-static';

const robots = (): MetadataRoute.Robots => ({
  rules: [
    { userAgent: '*', allow: '/' },
    { userAgent: AI_CRAWLERS, allow: '/' },
  ],
  sitemap: `${SITE_URL}sitemap.xml`,
});

export default robots;
