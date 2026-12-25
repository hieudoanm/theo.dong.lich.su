'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { useI18n } from '@/i18n';
import { BrandMark } from './BrandMark';
import { LanguageToggle } from './LanguageToggle';
import { ThemeToggle } from './ThemeToggle';

export const SiteHeader: FC = () => {
  const { t } = useI18n();

  return (
    <header className="border-base-300 bg-base-100 sticky top-0 z-40 shrink-0 border-b">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-3 px-4">
        <Link
          href="/"
          className="flex items-center gap-2.5 font-semibold"
          aria-label={t('brand.home')}
        >
          <BrandMark size={32} decorative />
          <span className="font-display hidden sm:inline">
            {t('common.appName')}
          </span>
        </Link>
        <nav
          className="ml-auto flex items-center gap-1 text-sm"
          aria-label={t('nav.main')}
        >
          <Link href="/eras" className="btn btn-ghost btn-sm">
            {t('common.eras')}
          </Link>
          <Link href="/graph" className="btn btn-ghost btn-sm">
            {t('common.graph')}
          </Link>
          <Link href="/play" className="btn btn-primary btn-sm">
            {t('common.play')}
          </Link>
          <LanguageToggle />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

SiteHeader.displayName = 'SiteHeader';
