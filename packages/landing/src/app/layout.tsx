import type { Metadata, Viewport } from 'next';
import type { FC, ReactNode } from 'react';
import { AppProviders } from '@/components/AppProviders';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import {
  BASE_PATH,
  GITHUB_URL,
  JSON_LD,
  OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
} from '@/lib/seo';
import { withBasePath } from '@/lib/publicPath';
import { ScrollContainer } from '@/components/ScrollContainer';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_NAME,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: 'hieudoanm', url: GITHUB_URL }],
  creator: 'hieudoanm',
  publisher: 'hieudoanm',
  category: 'games',
  alternates: { canonical: SITE_URL },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  formatDetection: { email: false, telephone: false, address: false },
  manifest: `${BASE_PATH}/manifest.webmanifest`,
  openGraph: {
    type: 'website',
    siteName: SITE_NAME,
    locale: 'vi_VN',
    url: SITE_URL,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE],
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
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

const THEME_INIT_SCRIPT = `(function(){try{var s=localStorage.getItem('theo-dong-lich-su:theme');var t=s==='theo-dark'||s==='theo-light'?s:(matchMedia('(prefers-color-scheme: dark)').matches?'theo-dark':'theo-light');document.documentElement.dataset.theme=t;var l=localStorage.getItem('theo-dong-lich-su:language');document.documentElement.lang=l==='en'?'en':'vi';}catch(e){}})();`;

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="vi" data-theme="theo-light" suppressHydrationWarning>
    <body className="bg-base-100 text-base-content flex h-dvh flex-col overflow-hidden">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      <AppProviders>
        <SiteHeader />
        <ScrollContainer>{children}</ScrollContainer>
        <SiteFooter />
      </AppProviders>
    </body>
  </html>
);

export default RootLayout;
