import { motion } from 'motion/react';
import { FC } from 'react';
import { useI18n } from '@/i18n';
import type { HistoricalEvent } from '../../types';
import { declue, formatYear } from '../../engine';

interface CardProps {
  event: HistoricalEvent;
  showYear: boolean;
  wikiUrl?: string;
}

export const Card: FC<CardProps> = ({ event, showYear, wikiUrl }) => {
  const primaryTag = event.tags[0];
  const { language, messages, t } = useI18n();

  return (
    <article className="flex h-full min-h-0 w-full flex-col gap-3 overflow-y-auto">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-display text-lg font-bold">
          {declue(event.title)}
        </h3>
        <motion.div
          key={showYear ? 'year' : 'hidden'}
          className="font-mono text-lg font-bold whitespace-nowrap tabular-nums"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
        >
          {showYear ? formatYear(event.year, language) : '????'}
        </motion.div>
      </div>

      <p className="text-base-content/70 text-sm leading-relaxed">
        {declue(event.summary)}
      </p>

      <div className="mt-auto flex flex-col gap-2 pt-4">
        {primaryTag && (
          <p className="text-base-content/65 text-xs">
            {messages.categories[primaryTag]}
          </p>
        )}

        {wikiUrl && (
          <a
            href={wikiUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="link link-primary text-xs font-medium"
          >
            {t('game.wiki')}
          </a>
        )}
      </div>
    </article>
  );
};

Card.displayName = 'Card';
