export const SITE_NAME = 'Theo Dòng Lịch Sử';
export const SITE_NAME_EN = 'Through the Years';
export const SITE_TITLE = `${SITE_NAME} — trò chơi dòng thời gian lịch sử Việt Nam`;
export const SITE_URL = 'https://hieudoanm.github.io/theo.dong.lich.su/';
export const BASE_PATH =
  process.env.NODE_ENV === 'production' ? '/theo.dong.lich.su' : '';
export const GITHUB_URL = 'https://github.com/hieudoanm/theo.dong.lich.su';

export const SITE_DESCRIPTION =
  'Trò chơi dòng thời gian lịch sử Việt Nam — sắp xếp các sự kiện lịch sử vào đúng vị trí trên dòng thời gian. Miễn phí, chạy hoàn toàn trên trình duyệt.';

export const SITE_DESCRIPTION_EN =
  'A Vietnamese-history timeline game — place historical events in their correct positions on the timeline. Free, runs entirely in the browser.';

export const SITE_KEYWORDS = [
  'lịch sử Việt Nam',
  'Vietnamese history',
  'trò chơi lịch sử',
  'history game',
  'timeline game',
  'dòng thời gian',
  'sự kiện lịch sử',
  'educational game',
  'trò chơi giáo dục',
];

export const OG_IMAGE = {
  url: `${SITE_URL}og.png`,
  width: 1280,
  height: 640,
  alt: `${SITE_NAME} — trò chơi dòng thời gian lịch sử Việt Nam`,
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
