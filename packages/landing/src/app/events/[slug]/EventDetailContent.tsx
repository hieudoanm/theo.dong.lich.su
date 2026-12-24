'use client';

import Link from 'next/link';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import type {
  Era,
  HistoricalEvent,
  DateCertainty,
} from '@/games/theo-dong-lich-su/types';
import { useI18n } from '@/i18n';

interface EventDetailContentProps {
  event: HistoricalEvent;
  era?: Era;
  previous: HistoricalEvent | null;
  next: HistoricalEvent | null;
}

export const EventDetailContent: FC<EventDetailContentProps> = ({
  event,
  era,
  previous,
  next,
}) => {
  const { language, messages, t } = useI18n();
  const certainty = (event.date?.certainty ?? 'uncertain') as DateCertainty;
  const showUncertaintyNote = Boolean(
    event.status_note || (event.date && event.date.certainty !== 'established')
  );

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <nav
        className="breadcrumbs mb-6 text-xs"
        aria-label={t('common.breadcrumb')}
      >
        <ul>
          <li>
            <Link href="/eras">{t('common.eras')}</Link>
          </li>
          {era && (
            <li>
              <Link href={`/eras/${era.slug}`}>{era.title}</Link>
            </li>
          )}
          <li>{event.title}</li>
        </ul>
      </nav>

      <article className="card border-base-300 bg-base-100 border">
        <div className="card-body gap-6 p-6 sm:p-8">
          <header>
            <p className="text-primary font-mono text-sm font-semibold tabular-nums">
              {formatYear(event.year, language)}
            </p>
            <h1 className="font-display mt-2 text-4xl leading-tight font-bold">
              {event.title}
            </h1>
            <div className="text-base-content/65 mt-4 flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {era && (
                <Link
                  href={`/eras/${era.slug}`}
                  className="link link-primary font-semibold"
                >
                  {era.title}
                </Link>
              )}
              <span>
                {event.tags.map((tag) => messages.categories[tag]).join(' · ')}
              </span>
            </div>
          </header>

          <p className="text-base-content/75 text-base leading-8">
            {event.summary}
          </p>

          {showUncertaintyNote && (
            <p className="text-base-content/55 border-base-300 border-l-2 pl-3 text-sm leading-6">
              {event.status_note ??
                t('eventDetail.uncertainDateNote', {
                  certainty: messages.eventDetail.certainty[certainty],
                })}
            </p>
          )}

          <section className="border-base-300 border-t pt-5">
            <h2 className="text-sm font-semibold">
              {t('eventDetail.sources')}
            </h2>
            <ul className="mt-3 flex flex-col gap-2 text-sm">
              <li>
                <a
                  href={event.wiki}
                  target="_blank"
                  rel="noreferrer"
                  className="link link-primary break-all"
                >
                  {new URL(event.wiki).hostname.replace(/^www\./, '')}
                </a>
              </li>
              {event.sources.map((source) => (
                <li key={source}>
                  <a
                    href={source}
                    target="_blank"
                    rel="noreferrer"
                    className="link link-hover text-base-content/65 break-all"
                  >
                    {new URL(source).hostname.replace(/^www\./, '')}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </article>

      <nav
        className="mt-8 grid gap-3 sm:grid-cols-2"
        aria-label={t('eventDetail.adjacent')}
      >
        {previous ? (
          <Link
            href={`/events/${previous.slug}`}
            className="btn btn-soft h-auto justify-start py-3 text-left"
          >
            ← {previous.title}
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/events/${next.slug}`}
            className="btn btn-soft h-auto justify-end py-3 text-right"
          >
            {next.title} →
          </Link>
        )}
      </nav>
    </main>
  );
};

EventDetailContent.displayName = 'EventDetailContent';
