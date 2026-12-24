'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import type { Era, HistoricalEvent } from '@/games/theo-dong-lich-su/types';
import { useI18n } from '@/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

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
          <li>{era.title}</li>
        </ul>
      </motion.nav>

      <motion.header
        className="mb-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.08, ease }}
      >
        <p className="text-primary font-mono text-sm font-semibold tabular-nums">
          {formatYear(era.start_year, language)} —{' '}
          {formatYear(era.end_year, language)}
        </p>
        <h1 className="font-display mt-2 text-4xl font-bold">{era.title}</h1>
        <p className="text-base-content/65 mt-4 max-w-2xl text-sm leading-6">
          {era.summary}
        </p>
      </motion.header>

      <section
        className="relative flex flex-col gap-4 pl-6"
        aria-label={t('eras.eventsAria', { era: era.title })}
      >
        <motion.div
          className="bg-primary/25 absolute top-1 bottom-1 left-1.5 w-px origin-top"
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease }}
        />
        {events.map((event, index) => (
          <motion.div
            key={event.slug}
            className="relative"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.4,
              delay: Math.min(index * 0.03, 0.3),
              ease,
            }}
          >
            <Link href={`/events/${event.slug}`} className="group block">
              <span className="bg-primary ring-base-100 absolute top-4 -left-[1.35rem] h-3 w-3 rounded-full ring-4 transition-transform duration-200 group-hover:scale-125" />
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
          </motion.div>
        ))}
      </section>
    </main>
  );
};

EraDetailContent.displayName = 'EraDetailContent';
