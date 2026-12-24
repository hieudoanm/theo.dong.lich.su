'use client';

import type { FC } from 'react';
import { useI18n } from '@/i18n';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

const ErrorPage: FC<ErrorProps> = ({ error, reset }) => {
  const { t } = useI18n();

  return (
    <main className="mx-auto flex min-h-[60vh] w-full max-w-2xl flex-col items-center justify-center px-4 py-16 text-center">
      <h1 className="font-display text-4xl font-bold">{t('error.title')}</h1>
      <p className="text-base-content/65 mt-4 text-sm">{t('error.body')}</p>
      {error.digest && (
        <p className="text-base-content/45 mt-2 font-mono text-xs">
          {t('error.digest', { digest: error.digest })}
        </p>
      )}
      <button type="button" onClick={reset} className="btn btn-primary mt-6">
        {t('error.retry')}
      </button>
    </main>
  );
};

export default ErrorPage;
