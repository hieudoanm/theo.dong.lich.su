'use client';

import type { FC } from 'react';
import { useI18n } from '@/i18n';

export const SiteFooter: FC = () => {
  const { t } = useI18n();

  return (
    <footer className="border-base-300 shrink-0 border-t py-6">
      <div className="text-base-content/65 mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-4 text-xs">
        <span>{t('footer.copyright')}</span>
      </div>
    </footer>
  );
};

SiteFooter.displayName = 'SiteFooter';
