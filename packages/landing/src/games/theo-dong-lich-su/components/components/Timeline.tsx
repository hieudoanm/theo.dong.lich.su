import { FC, useEffect, useRef } from 'react';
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

export const Timeline: FC<TimelineProps> = ({
  events,
  currentCard,
  phase,
  lastResult,
  lastCorrectSlug,
  onPlace,
}) => {
  const itemRefs = useRef(new Map<string, HTMLDivElement>());
  const revealIndex = lastResult?.correctIndex ?? -1;

  useEffect(() => {
    if (!lastCorrectSlug) return;
    itemRefs.current.get(lastCorrectSlug)?.scrollIntoView?.({
      block: 'nearest',
    });
  }, [lastCorrectSlug]);

  const renderSlot = (index: number) => {
    if (phase === 'playing' && currentCard) {
      return (
        <button
          type="button"
          onClick={() => onPlace(index)}
          className="border-primary/30 text-primary hover:text-primary hover:border-primary hover:bg-primary/5 focus-visible:outline-primary my-1 flex w-full cursor-pointer items-center justify-center rounded-full border-2 border-dashed px-3 py-2 text-xs font-semibold transition-colors focus-visible:outline-2"
        >
          Đặt ở đây
        </button>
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
        <div className="border-error/50 text-error my-1 flex items-center rounded-lg border border-dashed px-3 py-2 text-xs font-semibold">
          Bạn đã chọn vị trí này
        </div>
      );
    }

    if (phase === 'reveal' && revealIndex === index) {
      return (
        <div className="reveal-feedback bg-success/15 border-success my-1 flex items-center gap-2 rounded-lg border-l-4 px-3 py-2">
          <span className="font-mono text-xs font-semibold tabular-nums">
            {currentCard ? formatYear(currentCard.year) : ''}
          </span>
          <span className="text-xs font-semibold">{currentCard?.title}</span>
          {lastResult && !lastResult.correct && (
            <span className="text-base-content/65 ml-auto text-xs font-medium">
              Vị trí đúng
            </span>
          )}
        </div>
      );
    }

    return null;
  };

  return (
    <section aria-label="Dòng thời gian" className="flex flex-col">
      {events.map((event, index) => {
        const isLastCorrect = event.slug === lastCorrectSlug;
        return (
          <div key={event.slug}>
            <div
              ref={(node) => {
                if (node) itemRefs.current.set(event.slug, node);
                else itemRefs.current.delete(event.slug);
              }}
              className={`flex items-center gap-3 rounded-r-lg border-l-4 px-3 py-2.5 ${
                isLastCorrect
                  ? 'reveal-feedback border-success bg-success/15'
                  : 'border-primary/40 bg-base-200/70'
              }`}
            >
              <span
                className={`w-20 shrink-0 font-mono text-xs font-semibold tabular-nums ${
                  isLastCorrect ? 'text-success' : 'text-primary'
                }`}
              >
                {formatYear(event.year)}
              </span>
              <span className="text-xs font-medium sm:text-sm">
                {event.title}
              </span>
              {isLastCorrect && (
                <span className="text-success ml-auto shrink-0 font-semibold">
                  <span aria-hidden="true">✓</span>
                  <span className="sr-only">Sự kiện vừa đặt đúng</span>
                </span>
              )}
            </div>
            {index < events.length - 1 && renderSlot(index + 1)}
          </div>
        );
      })}
    </section>
  );
};

Timeline.displayName = 'Timeline';
