import { motion } from 'motion/react';
import { FC } from 'react';
import { useI18n } from '@/i18n';
import type { HistoricalEvent } from '../../types';
import { formatYear, getCenturyKey, getCenturyLabel } from '../../engine';

interface BrowseSpreadProps {
  events: HistoricalEvent[];
  selectedSlug: string | null;
  onSelect: (event: HistoricalEvent) => void;
}

const gapHeight = (gap: number): number => {
  if (gap <= 1) return 8;
  return Math.min(120, Math.max(16, Math.round(Math.log10(gap + 1) * 34)));
};

export const BrowseSpread: FC<BrowseSpreadProps> = ({
  events,
  selectedSlug,
  onSelect,
}) => {
  const { language } = useI18n();

  return (
    <div className="relative flex flex-1 flex-col overflow-y-auto pl-5">
      <div className="bg-primary/30 absolute top-0 bottom-0 left-1.5 w-px" />
      {events.map((event, index) => {
        const previous = index > 0 ? events[index - 1] : null;
        const gap =
          previous && event.year !== null && previous.year !== null
            ? event.year - previous.year
            : 0;
        const newCentury =
          event.year !== null &&
          (!previous ||
            previous.year === null ||
            getCenturyKey(previous.year) !== getCenturyKey(event.year));
        const selected = selectedSlug === event.slug;

        return (
          <div key={event.slug}>
            {index > 0 && (
              <div
                aria-hidden="true"
                style={{ height: `${gapHeight(gap)}px` }}
                className="border-primary/20 ml-1.5 border-l border-dashed"
              />
            )}
            {newCentury && event.year !== null && (
              <div className="text-base-content/65 relative z-10 mt-1 mb-1 -ml-5 text-xs font-semibold">
                {getCenturyLabel(event.year, language)}
              </div>
            )}
            <motion.button
              type="button"
              onClick={() => onSelect(event)}
              className={`relative z-10 mb-1 grid w-full grid-cols-[4.5rem_1fr] items-center gap-2 rounded-full border px-3 py-2 text-left transition-colors ${
                selected
                  ? 'border-primary bg-primary text-primary-content'
                  : 'border-base-300 bg-base-100 hover:border-primary'
              }`}
              whileHover={{ x: 3 }}
              whileTap={{ scale: 0.985 }}
              transition={{ duration: 0.16 }}
            >
              <span className="font-mono text-[10px] font-semibold tabular-nums">
                {formatYear(event.year, language)}
              </span>
              <span className="truncate text-xs font-medium">
                {event.title}
              </span>
            </motion.button>
          </div>
        );
      })}
    </div>
  );
};

BrowseSpread.displayName = 'BrowseSpread';
