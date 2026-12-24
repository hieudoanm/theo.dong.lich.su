'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import type {
  Era,
  HistoricalEvent,
  DateCertainty,
} from '@/games/theo-dong-lich-su/types';
import { useI18n } from '@/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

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
  const formatLocation = (value: string) =>
    value === 'country-wide' ? t('eventDetail.countryWide') : value;

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-12">
      <motion.nav
        className="breadcrumbs mb-6 text-xs"
        aria-label={t('common.breadcrumb')}
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease }}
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
      </motion.nav>

      <motion.article
        className="card border-base-300 bg-base-100 border"
        initial={{ opacity: 0, y: 24, scale: 0.99 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.55, delay: 0.08, ease }}
      >
        <div className="card-body gap-6 p-6 sm:p-8">
          <header>
            <motion.p
              className="text-primary font-mono text-sm font-semibold tabular-nums"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.18, ease }}
            >
              {formatYear(event.year, language)}
            </motion.p>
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

          <motion.p
            className="text-base-content/75 text-base leading-8"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26, ease }}
          >
            {event.summary}
          </motion.p>

          {event.location && (
            <motion.section
              className="border-base-300 rounded-box bg-base-200/50 border p-4"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease }}
              aria-labelledby="event-location-heading"
            >
              <h2 id="event-location-heading" className="text-sm font-semibold">
                {t('eventDetail.location')}
              </h2>
              <dl className="mt-3 grid gap-3 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-base-content/55 text-xs font-medium tracking-wide uppercase">
                    {t('eventDetail.locationPrevious')}
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatLocation(event.location.previous)}
                  </dd>
                </div>
                <div>
                  <dt className="text-base-content/55 text-xs font-medium tracking-wide uppercase">
                    {t('eventDetail.locationNow')}
                  </dt>
                  <dd className="mt-1 font-medium">
                    {formatLocation(event.location.now)}
                  </dd>
                </div>
              </dl>
            </motion.section>
          )}

          {showUncertaintyNote && (
            <motion.p
              className="text-base-content/55 border-base-300 border-l-2 pl-3 text-sm leading-6"
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.35, delay: 0.34, ease }}
            >
              {event.status_note ??
                t('eventDetail.uncertainDateNote', {
                  certainty: messages.eventDetail.certainty[certainty],
                })}
            </motion.p>
          )}

          <motion.section
            className="border-base-300 border-t pt-5"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.4, ease }}
          >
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
          </motion.section>
        </div>
      </motion.article>

      <motion.nav
        className="mt-8 grid gap-3 sm:grid-cols-2"
        aria-label={t('eventDetail.adjacent')}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.5, ease }}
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
      </motion.nav>
    </main>
  );
};

EventDetailContent.displayName = 'EventDetailContent';
