'use client';

import type { FC } from 'react';
import { useI18n } from '@/i18n';

const Loading: FC = () => {
  const { t } = useI18n();

  return (
    <main className="flex min-h-[50vh] items-center justify-center px-4">
      <div className="flex items-center gap-3" role="status" aria-live="polite">
        <span className="loading loading-spinner loading-md text-primary" />
        <span className="text-sm font-medium">{t('common.loading')}</span>
      </div>
    </main>
  );
};

export default Loading;
