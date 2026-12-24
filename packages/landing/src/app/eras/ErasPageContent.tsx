'use client';

import Link from 'next/link';
import { motion } from 'motion/react';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { useI18n } from '@/i18n';
import { ERAS, getEventsForEra } from '@/lib/content';

const ease = [0.22, 1, 0.36, 1] as const;

export const ErasPageContent: FC = () => {
  const { language, t } = useI18n();

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-12">
      <motion.header
        className="mb-10 max-w-2xl"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease }}
      >
        <h1 className="font-display m-0 text-4xl font-bold">
          {t('eras.title')}
        </h1>
        <p className="text-base-content/65 mt-3 text-sm leading-6">
          {t('eras.description', { count: ERAS.length })}
        </p>
      </motion.header>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {ERAS.map((era, index) => {
          const count = getEventsForEra(era.slug).length;
          return (
            <motion.div
              key={era.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.45,
                delay: Math.min(index * 0.05, 0.3),
                ease,
              }}
            >
              <Link
                href={`/eras/${era.slug}`}
                className="card border-base-300 bg-base-100 hover:border-primary group h-full border transition-colors"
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
            </motion.div>
          );
        })}
      </div>
    </main>
  );
};

ErasPageContent.displayName = 'ErasPageContent';
