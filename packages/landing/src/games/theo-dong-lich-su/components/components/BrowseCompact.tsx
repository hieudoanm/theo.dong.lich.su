import { FC } from 'react';
import { useI18n } from '@/i18n';
import type { HistoricalEvent } from '../../types';
import { formatYear, groupByCentury } from '../../engine';

interface BrowseCompactProps {
  events: HistoricalEvent[];
  selectedSlug: string | null;
  onSelect: (event: HistoricalEvent) => void;
}

export const BrowseCompact: FC<BrowseCompactProps> = ({
  events,
  selectedSlug,
  onSelect,
}) => {
  const { language, t } = useI18n();
  const groups = groupByCentury(events, language);

  return (
    <div className="flex flex-1 flex-col gap-5 overflow-y-auto">
      {groups.map((group) => (
        <section key={group.key}>
          <header className="border-base-300 flex items-baseline justify-between border-b pb-1">
            <h2 className="font-display text-sm font-bold tracking-tight">
              {group.label}
            </h2>
            <span className="text-base-content/65 text-[10px] tabular-nums">
              {t('common.eventCount', { count: group.events.length })}
            </span>
          </header>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {group.events.map((event) => {
              const selected = selectedSlug === event.slug;
              return (
                <button
                  key={event.slug}
                  type="button"
                  onClick={() => onSelect(event)}
                  className={`flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs transition-colors ${
                    selected
                      ? 'border-primary bg-primary text-primary-content'
                      : 'border-base-300 bg-base-200 hover:border-primary'
                  }`}
                >
                  <span className="font-mono text-[10px] tabular-nums">
                    {formatYear(event.year, language)}
                  </span>
                  <span className="max-w-44 truncate">{event.title}</span>
                </button>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
};

BrowseCompact.displayName = 'BrowseCompact';
