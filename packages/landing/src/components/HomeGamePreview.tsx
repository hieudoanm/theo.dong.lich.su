'use client';

import { motion } from 'motion/react';
import type { FC } from 'react';
import { formatYear } from '@/games/theo-dong-lich-su/engine';
import { useI18n } from '@/i18n';
import { EVENTS } from '@/lib/content';

const ease = [0.22, 1, 0.36, 1] as const;

const eventBySlug = (slug: string, fallbackIndex: number) =>
  EVENTS.find((event) => event.slug === slug) ?? EVENTS[fallbackIndex];

export const HomeGamePreview: FC = () => {
  const { language, t } = useI18n();
  const previewCard = eventBySlug('vn-thang-long-1010', 0);
  const previewBefore = eventBySlug('vn-ngo-quyen-938', 1);
  const previewAfter = eventBySlug('vn-bach-dang-1288', 2);

  return (
    <motion.div
      className="lg:pl-4"
      initial={{ opacity: 0, y: 28, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.65, delay: 0.12, ease }}
    >
      <div className="card border-base-300 bg-base-100 overflow-hidden border">
        <div className="border-base-300 flex items-center justify-between border-b px-4 py-3">
          <span className="text-sm font-semibold">
            {t('home.previewRound')}
          </span>
          <span className="font-mono text-sm font-semibold tabular-nums">
            {t('home.previewScore')}
          </span>
        </div>
        <div className="bg-base-200/50 grid gap-4 p-4 sm:grid-cols-[260px_1fr] sm:gap-0 sm:p-6">
          <article className="border-base-300 flex flex-col gap-3 sm:border-r sm:pr-6">
            <div className="flex items-start justify-between gap-3">
              <h2 className="font-display text-lg font-bold">
                {previewCard.title}
              </h2>
              <span className="font-mono text-lg font-bold tabular-nums">
                ????
              </span>
            </div>
            <p className="text-base-content/65 line-clamp-4 text-sm leading-6">
              {previewCard.summary}
            </p>
          </article>

          <div className="flex flex-col justify-center sm:pl-6">
            <div className="border-primary/50 bg-base-100 flex items-center gap-3 rounded-r-lg border-l-4 px-3 py-3">
              <span className="text-primary w-20 shrink-0 font-mono text-xs font-semibold tabular-nums">
                {formatYear(previewBefore.year, language)}
              </span>
              <span className="text-sm font-semibold">
                {previewBefore.title}
              </span>
            </div>
            <motion.div
              className="border-primary text-primary my-2 flex items-center justify-center rounded-full border-2 border-dashed px-3 py-4 text-sm font-semibold"
              animate={{ scale: [1, 1.025, 1] }}
              transition={{
                duration: 1.8,
                repeat: Number.POSITIVE_INFINITY,
                ease: 'easeInOut',
              }}
            >
              {t('game.placeHere')}
            </motion.div>
            <div className="border-primary/50 bg-base-100 flex items-center gap-3 rounded-r-lg border-l-4 px-3 py-3">
              <span className="text-primary w-20 shrink-0 font-mono text-xs font-semibold tabular-nums">
                {formatYear(previewAfter.year, language)}
              </span>
              <span className="text-sm font-semibold">
                {previewAfter.title}
              </span>
            </div>
          </div>
        </div>
        <div className="border-base-300 text-base-content/65 border-t px-4 py-3 text-xs leading-5">
          {t('home.previewNote')}
        </div>
      </div>
    </motion.div>
  );
};

HomeGamePreview.displayName = 'HomeGamePreview';
