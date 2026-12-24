'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { useI18n } from '@/i18n';
import { ERAS, getEventsForEra } from '@/lib/content';

export const ErasPageContent: FC = () => {
  const { language, t } = useI18n();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <header className="mb-10 max-w-2xl">
        <h1 className="font-display m-0 text-4xl font-bold">
          {t('eras.title')}
        </h1>
        <p className="text-base-content/65 mt-3 text-sm leading-6">
          {t('eras.description', { count: ERAS.length })}
        </p>
      </header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ERAS.map((era) => {
          const count = getEventsForEra(era.slug).length;
          return (
            <Link
              key={era.slug}
              href={`/eras/${era.slug}`}
              className="card border-base-300 bg-base-100 hover:border-primary group border transition-colors"
            >
              <div className="card-body">
                <p className="text-primary font-mono text-xs font-semibold tabular-nums">
                  {formatYear(era.start_year, language)} —{' '}
                  {formatYear(era.end_year, language)}
                </p>
                <h2 className="card-title font-display group-hover:text-primary text-xl transition-colors">
                  {era.title}
                </h2>
                <p className="text-base-content/65 text-sm leading-6">
                  {era.summary}
                </p>
                <p className="text-base-content/65 mt-2 font-mono text-xs tabular-nums">
                  {t('common.eventCount', { count })}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
};

ErasPageContent.displayName = 'ErasPageContent';
