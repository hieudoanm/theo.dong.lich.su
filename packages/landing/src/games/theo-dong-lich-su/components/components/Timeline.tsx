import { motion } from 'motion/react';
import { FC, useEffect, useRef, useState } from 'react';
import { useI18n } from '@/i18n';
import type { HistoricalEvent, PlacementResult } from '../../types';
import { formatYear } from '../../engine';

interface TimelineProps {
  events: HistoricalEvent[];
  currentCard: HistoricalEvent | null;
  phase: 'playing' | 'reveal' | 'readonly';
  lastResult: PlacementResult | null;
  lastCorrectSlug: string | null;
  onPlace: (index: number) => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

export const Timeline: FC<TimelineProps> = ({
  events,
  currentCard,
  phase,
  lastResult,
  lastCorrectSlug,
  onPlace,
}) => {
  const itemRefs = useRef(new Map<string, HTMLDivElement>());
  const slotRefs = useRef(new Map<number, HTMLElement>());
  const [selectedIndex, setSelectedIndex] = useState(0);
  const revealIndex = lastResult?.correctIndex ?? -1;
  const { language, t } = useI18n();
  const slotCount = events.length + 1;
  const interactive = phase === 'playing' && Boolean(currentCard);
  const activeIndex = Math.min(selectedIndex, Math.max(0, slotCount - 1));

  useEffect(() => {
    if (!lastCorrectSlug) return;
    itemRefs.current.get(lastCorrectSlug)?.scrollIntoView?.({
      block: 'nearest',
    });
  }, [lastCorrectSlug]);

  useEffect(() => {
    if (!interactive) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target;
      if (
        target instanceof HTMLElement &&
        target.closest('button, a, input, textarea, select')
      ) {
        return;
      }
      if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const next = Math.max(0, activeIndex - 1);
        setSelectedIndex(next);
        slotRefs.current.get(next)?.scrollIntoView?.({ block: 'nearest' });
      } else if (event.key === 'ArrowDown' || event.key === 'ArrowRight') {
        event.preventDefault();
        const next = Math.min(slotCount - 1, activeIndex + 1);
        setSelectedIndex(next);
        slotRefs.current.get(next)?.scrollIntoView?.({ block: 'nearest' });
      } else if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        onPlace(activeIndex);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [interactive, slotCount, activeIndex, onPlace]);

  const slotHint = (index: number): string => {
    const before = index > 0 ? events[index - 1] : null;
    const after = index < events.length ? events[index] : null;
    const beforeLabel = before ? formatYear(before.year, language) : null;
    const afterLabel = after ? formatYear(after.year, language) : null;
    if (beforeLabel && afterLabel) return `${beforeLabel} — ${afterLabel}`;
    if (afterLabel) return t('game.slotBefore', { year: afterLabel });
    if (beforeLabel) return t('game.slotAfter', { year: beforeLabel });
    return '';
  };

  const renderSlot = (index: number) => {
    const selected = interactive && index === activeIndex;
    if (phase === 'playing' && currentCard) {
      return (
        <motion.button
          ref={(node) => {
            if (node) slotRefs.current.set(index, node);
            else slotRefs.current.delete(index);
          }}
          type="button"
          onClick={() => onPlace(index)}
          onMouseEnter={() => setSelectedIndex(index)}
          aria-current={selected || undefined}
          className={`group border-primary/30 my-1 flex w-full cursor-pointer flex-col items-center justify-center rounded-full border-2 border-dashed px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-primary ${
            selected
              ? 'border-primary bg-primary/10 text-primary'
              : 'text-primary hover:border-primary hover:bg-primary/5'
          }`}
          whileHover={{ scale: 1.015, y: -1 }}
          whileTap={{ scale: 0.975 }}
          transition={{ duration: 0.16 }}
        >
          <span>{t('game.placeHere')}</span>
          <span
            aria-hidden="true"
            className={`text-[10px] font-medium tabular-nums transition-opacity ${
              selected
                ? 'text-primary/80 opacity-100'
                : 'text-base-content/50 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
            }`}
          >
            {slotHint(index)}
          </span>
        </motion.button>
      );
    }

    if (
      phase === 'reveal' &&
      lastResult &&
      !lastResult.correct &&
      lastResult.playerIndex === index &&
      index !== revealIndex
    ) {
      return (
        <motion.div
          className="border-error/50 text-error my-1 flex items-center rounded-lg border border-dashed px-3 py-2 text-xs font-semibold"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.25, ease }}
        >
          {t('game.chosenMarker')}
        </motion.div>
      );
    }

    if (phase === 'reveal' && revealIndex === index) {
      return (
        <motion.div
          className="reveal-feedback bg-success/15 border-success my-1 flex items-center gap-2 rounded-lg border-l-4 px-3 py-2"
          initial={{ opacity: 0, x: 12, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ duration: 0.32, ease }}
        >
          <span className="font-mono text-xs font-semibold tabular-nums">
            {currentCard ? formatYear(currentCard.year, language) : ''}
          </span>
          <span className="text-xs font-semibold">{currentCard?.title}</span>
          {lastResult && !lastResult.correct && (
            <span className="text-base-content/65 ml-auto text-xs font-medium">
              {t('game.correctMarker')}
            </span>
          )}
        </motion.div>
      );
    }

    return null;
  };

  return (
    <section aria-label={t('game.timelineAria')} className="flex flex-col">
      {renderSlot(0)}
      {events.map((event, index) => {
        const isLastCorrect = event.slug === lastCorrectSlug;
        return (
          <motion.div
            key={event.slug}
            layout
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, ease }}
          >
            <motion.div
              ref={(node) => {
                if (node) itemRefs.current.set(event.slug, node);
                else itemRefs.current.delete(event.slug);
              }}
              layout
              className={`flex items-center gap-3 rounded-r-lg border-l-4 px-3 py-2.5 ${
                isLastCorrect
                  ? 'reveal-feedback border-success bg-success/15'
                  : 'border-primary/40 bg-base-200/70'
              }`}
              animate={isLastCorrect ? { scale: [0.985, 1.012, 1] } : {}}
              transition={{ duration: 0.34, ease }}
            >
              <span
                className={`w-20 shrink-0 font-mono text-xs font-semibold tabular-nums ${
                  isLastCorrect ? 'text-success' : 'text-primary'
                }`}
              >
                {formatYear(event.year, language)}
              </span>
              <span className="text-xs font-medium sm:text-sm">
                {event.title}
              </span>
              {isLastCorrect && (
                <motion.span
                  className="text-success ml-auto shrink-0 font-semibold"
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 520, damping: 24 }}
                >
                  <span aria-hidden="true">✓</span>
                  <span className="sr-only">{t('game.justPlacedCorrect')}</span>
                </motion.span>
              )}
            </motion.div>
            {renderSlot(index + 1)}
          </motion.div>
        );
      })}
    </section>
  );
};

Timeline.displayName = 'Timeline';
