import enMessages from '@/i18n/languages/en.json';
import viMessages from '@/i18n/languages/vi.json';

export const SITE_NAME = viMessages.common.appName;
export const SITE_NAME_EN = enMessages.common.appName;
export const SITE_TITLE = viMessages.metadata.ogAlt;
export const SITE_URL = 'https://hieudoanm.github.io/theo.dong.lich.su/';
export const BASE_PATH =
  process.env.NODE_ENV === 'production' ? '/theo.dong.lich.su' : '';
export const GITHUB_URL = 'https://github.com/hieudoanm/theo.dong.lich.su';

export const SITE_DESCRIPTION = viMessages.metadata.description;

export const SITE_DESCRIPTION_EN = enMessages.metadata.description;

const splitKeywords = (keywords: string) =>
  keywords.split(',').map((keyword) => keyword.trim());

export const SITE_KEYWORDS = [
  ...splitKeywords(viMessages.metadata.keywords),
  ...splitKeywords(enMessages.metadata.keywords),
];

export const OG_IMAGE = {
  url: `${SITE_URL}og.png`,
  width: 1280,
  height: 640,
  alt: viMessages.metadata.ogAlt,
};

export const AI_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'PerplexityBot',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

export const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}#website`,
      name: SITE_NAME,
      alternateName: SITE_NAME_EN,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: ['vi', 'en'],
    },
    {
      '@type': 'VideoGame',
      '@id': `${SITE_URL}#game`,
      name: SITE_NAME,
      alternateName: SITE_NAME_EN,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      inLanguage: ['vi', 'en'],
      genre: 'EducationalGame',
      gamePlatform: 'Web browser',
      applicationCategory: 'GameApplication',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      codeRepository: GITHUB_URL,
    },
  ],
};
