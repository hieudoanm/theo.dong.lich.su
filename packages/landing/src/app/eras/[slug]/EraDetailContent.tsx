'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import type { Era, HistoricalEvent } from '@/games/theo-dong-lich-su/types';
import { useI18n } from '@/i18n';

interface EraDetailContentProps {
  era: Era;
  events: HistoricalEvent[];
}

export const EraDetailContent: FC<EraDetailContentProps> = ({
  era,
  events,
}) => {
  const { language, messages, t } = useI18n();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-12">
      <nav
        className="breadcrumbs mb-6 text-xs"
        aria-label={t('common.breadcrumb')}
      >
        <ul>
          <li>
            <Link href="/eras">{t('common.eras')}</Link>
          </li>
          <li>{era.title}</li>
        </ul>
      </nav>

      <header className="mb-10">
        <p className="text-primary font-mono text-sm font-semibold tabular-nums">
          {formatYear(era.start_year, language)} —{' '}
          {formatYear(era.end_year, language)}
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold">{era.title}</h1>
        <p className="text-base-content/65 mt-4 max-w-2xl text-sm leading-6">
          {era.summary}
        </p>
      </header>

      <section
        className="relative flex flex-col gap-4 pl-6"
        aria-label={t('eras.eventsAria', { era: era.title })}
      >
        <div className="bg-primary/25 absolute top-1 bottom-1 left-1.5 w-px" />
        {events.map((event) => (
          <Link
            key={event.slug}
            href={`/events/${event.slug}`}
            className="group relative block"
          >
            <span className="bg-primary ring-base-100 absolute top-4 -left-[1.35rem] h-3 w-3 rounded-full ring-4" />
            <article className="card border-base-300 bg-base-100 group-hover:border-primary border transition-colors">
              <div className="card-body gap-2 p-4">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-3">
                      <p className="text-primary font-mono text-xs font-semibold tabular-nums">
                        {formatYear(event.year, language)}
                      </p>
                      <p className="text-base-content/65 text-xs">
                        {event.tags
                          .map((tag) => messages.categories[tag])
                          .join(' · ')}
                      </p>
                    </div>
                    <h2 className="font-display group-hover:text-primary mt-1 text-lg font-bold transition-colors">
                      {event.title}
                    </h2>
                  </div>
                </div>
                <p className="text-base-content/65 text-sm leading-6">
                  {event.summary}
                </p>
              </div>
            </article>
          </Link>
        ))}
      </section>
    </main>
  );
};

EraDetailContent.displayName = 'EraDetailContent';
