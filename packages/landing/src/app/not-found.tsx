'use client';

import Link from 'next/link';
import type { NextPage } from 'next';
import { useI18n } from '@/i18n';

const NotFoundPage: NextPage = () => {
  const { t } = useI18n();

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <p className="text-primary font-mono text-sm font-semibold">404</p>
      <h1 className="font-display mt-3 text-4xl font-bold">
        {t('notFound.title')}
      </h1>
      <p className="text-base-content/65 mt-4 text-sm">{t('notFound.body')}</p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="btn btn-soft">
          {t('common.home')}
        </Link>
        <Link href="/play" className="btn btn-primary">
          {t('common.playNow')}
        </Link>
      </div>
    </main>
  );
};

export default NotFoundPage;
