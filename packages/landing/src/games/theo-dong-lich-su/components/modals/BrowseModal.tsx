import Link from 'next/link';
import { FC, useState } from 'react';
import { Modal } from '@/components/Modal';
import { useI18n } from '@/i18n';
import { ERAS, VIETNAM_EVENTS } from '../../data/constants';
import { formatYear, sortByYear } from '../../engine';
import type { HistoricalEvent } from '../../types';
import { BrowseCompact } from '../components/BrowseCompact';
import { BrowseSpread } from '../components/BrowseSpread';

type ViewMode = 'compact' | 'spread';

interface BrowseModalProps {
  onClose: () => void;
}

export const BrowseModal: FC<BrowseModalProps> = ({ onClose }) => {
  const [view, setView] = useState<ViewMode>('compact');
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const { language, messages, t } = useI18n();

  const events = sortByYear(VIETNAM_EVENTS);
  const selected = events.find((event) => event.slug === selectedSlug) ?? null;
  const selectedEra = selected
    ? ERAS.find((era) => era.slug === selected.era)
    : null;

  return (
    <Modal
      title={t('common.eventCount', { count: events.length })}
      size="xl"
      onClose={onClose}
      className="h-[82dvh]"
      bodyClassName="overflow-hidden"
    >
      <div className="flex h-full min-h-0 flex-col gap-4 p-4">
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3">
          <p className="text-base-content/65 text-xs">
            {formatYear(events.at(0)?.year ?? 0, language)} —{' '}
            {formatYear(events.at(-1)?.year ?? 0, language)}
          </p>
          <div className="bg-base-200 rounded-box flex gap-1 p-1">
            <button
              type="button"
              onClick={() => setView('compact')}
              className={`btn btn-xs ${view === 'compact' ? 'btn-primary' : 'btn-ghost'}`}
            >
              {t('game.browseCompact')}
            </button>
            <button
              type="button"
              onClick={() => setView('spread')}
              className={`btn btn-xs ${view === 'spread' ? 'btn-primary' : 'btn-ghost'}`}
            >
              {t('game.browseSpread')}
            </button>
          </div>
        </div>

        {selected && (
          <article className="card border-primary/30 bg-base-200 max-h-44 w-full shrink-0 overflow-y-auto border">
            <div className="card-body gap-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  {selectedEra && (
                    <p className="text-primary text-xs font-semibold">
                      {selectedEra.title}
                    </p>
                  )}
                  <h3 className="card-title font-display text-base">
                    {selected.title}
                  </h3>
                </div>
                <span className="font-mono text-sm font-semibold whitespace-nowrap tabular-nums">
                  {formatYear(selected.year, language)}
                </span>
              </div>
              <p className="text-base-content/70 text-xs leading-relaxed">
                {selected.summary}
              </p>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-base-content/65 text-xs">
                  {selected.tags
                    .map((tag) => messages.categories[tag])
                    .join(' · ')}
                </span>
                <Link
                  href={`/events/${selected.slug}`}
                  className="link link-primary ml-auto text-xs font-semibold"
                >
                  {t('game.viewDetails')}
                </Link>
              </div>
            </div>
          </article>
        )}

        {view === 'compact' ? (
          <BrowseCompact
            events={events}
            selectedSlug={selectedSlug}
            onSelect={(event: HistoricalEvent) => setSelectedSlug(event.slug)}
          />
        ) : (
          <BrowseSpread
            events={events}
            selectedSlug={selectedSlug}
            onSelect={(event: HistoricalEvent) => setSelectedSlug(event.slug)}
          />
        )}
      </div>
    </Modal>
  );
};

BrowseModal.displayName = 'BrowseModal';
