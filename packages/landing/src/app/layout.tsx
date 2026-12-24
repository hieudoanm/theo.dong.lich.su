import type { Metadata, Viewport } from 'next';
import type { FC, ReactNode } from 'react';
import { SiteFooter } from '@/components/SiteFooter';
import { withBasePath } from '@/lib/publicPath';
import { ScrollContainer } from '@/components/ScrollContainer';
import { SiteHeader } from '@/components/SiteHeader';
import '@/styles/globals.css';

export const metadata: Metadata = {
  title: {
    default: 'Theo Dòng Lịch Sử',
    template: '%s | Theo Dòng Lịch Sử',
  },
  description:
    'Trò chơi dòng thời gian lịch sử Việt Nam: sắp xếp các sự kiện từ thời tiền sử đến Việt Nam hiện đại.',
  metadataBase: new URL('https://hieudoanm.github.io/theo.dong.lich.su/'),
  openGraph: {
    type: 'website',
    siteName: 'Theo Dòng Lịch Sử',
    url: 'https://hieudoanm.github.io/theo.dong.lich.su/',
    title: 'Theo Dòng Lịch Sử',
    description:
      'Đặt các sự kiện lịch sử Việt Nam vào đúng vị trí trên dòng thời gian.',
    images: [
      {
        url: 'og.png',
        width: 1280,
        height: 640,
        alt: 'Theo Dòng Lịch Sử — trò chơi dòng thời gian lịch sử Việt Nam',
      },
    ],
  },
  icons: {
    icon: [
      { url: withBasePath('/favicon.svg'), type: 'image/svg+xml' },
      { url: withBasePath('/favicon.ico'), sizes: 'any' },
    ],
    apple: [
      {
        url: withBasePath('/apple-touch-icon.png'),
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Theo Dòng Lịch Sử',
    description:
      'Đặt các sự kiện lịch sử Việt Nam vào đúng vị trí trên dòng thời gian.',
    images: ['og.png'],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const SITE_URL = 'https://hieudoanm.github.io/theo.dong.lich.su/';
const DESCRIPTION =
  'Trò chơi dòng thời gian lịch sử Việt Nam: sắp xếp các sự kiện từ thời tiền sử đến Việt Nam hiện đại.';

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theo-dong-lich-su:theme');var t=s==='theo-dark'||s==='theo-light'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'theo-dark':'theo-light');document.documentElement.dataset.theme=t;}catch(e){}})();`;

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'Theo Dòng Lịch Sử',
      url: SITE_URL,
      description: DESCRIPTION,
      inLanguage: 'vi',
    },
    {
      '@type': 'VideoGame',
      name: 'Theo Dòng Lịch Sử',
      url: SITE_URL,
      description: DESCRIPTION,
      inLanguage: 'vi',
      genre: 'EducationalGame',
      gamePlatform: 'Web browser',
      applicationCategory: 'GameApplication',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      codeRepository: 'https://github.com/hieudoanm/theo.dong.lich.su',
    },
  ],
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="vi" data-theme="theo-light" suppressHydrationWarning>
    <body className="bg-base-100 text-base-content flex h-dvh flex-col overflow-hidden">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <SiteHeader />
      <ScrollContainer>{children}</ScrollContainer>
      <SiteFooter />
    </body>
  </html>
);

export default RootLayout;
