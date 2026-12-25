import { motion } from 'motion/react';
import type { FC, RefObject } from 'react';
import { Modal } from '@/components/Modal';
import { useI18n } from '@/i18n';
import { formatYear } from '../../engine';
import type { GameStats, HistoricalEvent, PlacementResult } from '../../types';

const ease = [0.22, 1, 0.36, 1] as const;

interface ResultModalProps {
  stats: GameStats;
  highScore: number;
  isNewHighScore: boolean;
  endedByMistake: boolean;
  lastResult: PlacementResult | null;
  timeline: HistoricalEvent[];
  shareRef: RefObject<HTMLDivElement | null>;
  isSharing: boolean;
  shareMessage: string;
  onClose: () => void;
  onShare: () => void;
  onRestart: () => void;
  onViewTimeline: () => void;
  onBrowse: () => void;
  onReset: () => void;
}

export const ResultModal: FC<ResultModalProps> = ({
  stats,
  highScore,
  isNewHighScore,
  endedByMistake,
  lastResult,
  timeline,
  shareRef,
  isSharing,
  shareMessage,
  onClose,
  onShare,
  onRestart,
  onViewTimeline,
  onBrowse,
  onReset,
}) => {
  const { language, t } = useI18n();
  const accuracy =
    stats.totalEvents > 0
      ? Math.round((stats.correctCount / stats.totalEvents) * 100)
      : 0;
  const resultItems = [
    { label: t('game.highestScore'), value: highScore },
    { label: t('game.roundsPlayed'), value: stats.totalEvents },
    { label: t('game.accuracy'), value: `${accuracy}%` },
    { label: t('game.bestStreak'), value: stats.bestStreak },
  ];
  const describePosition = (position: number) => {
    const before = timeline[position - 1];
    const after = timeline[position];
    const label = (event: HistoricalEvent) =>
      `${event.title} (${formatYear(event.year, language)})`;

    if (before && after) {
      return t('game.positionBetween', {
        before: label(before),
        after: label(after),
      });
    }
    if (before) return t('game.positionAfter', { event: label(before) });
    if (after) return t('game.positionBefore', { event: label(after) });
    return t('game.positionTimeline');
  };
  const neighborChips = (position: number) =>
    [timeline[position - 1], timeline[position]].filter(
      (event): event is HistoricalEvent => Boolean(event)
    );

  return (
    <Modal
      title={t('game.result')}
      onClose={onClose}
      bodyClassName="overflow-y-auto"
    >
      <div className="flex flex-col gap-5 p-5">
        <div
          ref={shareRef}
          className="bg-base-100 flex w-full flex-col items-center gap-5 p-2 text-center"
        >
          <div>
            <motion.h2
              key={stats.score}
              className="font-display text-4xl font-bold tabular-nums"
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 24 }}
            >
              {t('game.points', { score: stats.score })}
            </motion.h2>
            <p className="text-base-content/65 mt-2 text-sm leading-6">
              {endedByMistake
                ? t('game.endedByMistakeResult')
                : t('game.completedHistory')}
            </p>
            {isNewHighScore && (
              <motion.p
                className="text-success mt-2 text-sm font-semibold"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12, duration: 0.25 }}
              >
                {t('game.newRecord')}
              </motion.p>
            )}
          </div>

          <dl className="border-base-300 grid w-full grid-cols-2 gap-x-4 gap-y-3 border-y py-4 sm:grid-cols-4">
            {resultItems.map((item) => (
              <div key={item.label} className="px-3 py-2">
                <dt className="text-base-content/65 text-xs">{item.label}</dt>
                <dd className="m-0 mt-1 font-mono text-2xl font-semibold tabular-nums">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {lastResult && !lastResult.correct && (
          <motion.section
            className="rounded-box border-error/20 bg-error/10 px-4 py-3 text-left"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08, ease }}
          >
            <h3 className="text-error text-sm font-semibold">
              {t('game.wrongEvent')}
            </h3>
            <p className="mt-1 text-sm font-medium">{lastResult.event.title}</p>
            <p className="text-base-content/70 mt-1 text-xs leading-5">
              {t('game.correctYear')}{' '}
              <span className="font-mono font-semibold tabular-nums">
                {formatYear(lastResult.event.year, language)}
              </span>
            </p>
            <dl className="mt-3 flex flex-col gap-2 text-xs leading-5">
              <div>
                <dt className="text-error font-semibold">
                  {t('game.chosenPosition', {
                    position: lastResult.playerIndex + 1,
                  })}
                </dt>
                <dd className="text-base-content/70 m-0">
                  {describePosition(lastResult.playerIndex)}
                </dd>
                <dd className="m-0 mt-1.5 flex flex-wrap gap-1.5">
                  {neighborChips(lastResult.playerIndex).map((neighbor) => (
                    <span
                      key={neighbor.slug}
                      className="bg-base-200 rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums"
                    >
                      {formatYear(neighbor.year, language)} · {neighbor.title}
                    </span>
                  ))}
                </dd>
              </div>
              <div>
                <dt className="text-success font-semibold">
                  {t('game.correctPosition', {
                    position: lastResult.correctIndex + 1,
                  })}
                </dt>
                <dd className="text-base-content/70 m-0">
                  {describePosition(lastResult.correctIndex)}
                </dd>
                <dd className="m-0 mt-1.5 flex flex-wrap gap-1.5">
                  {neighborChips(lastResult.correctIndex).map((neighbor) => (
                    <span
                      key={neighbor.slug}
                      className="bg-base-200 rounded px-1.5 py-0.5 font-mono text-[10px] tabular-nums"
                    >
                      {formatYear(neighbor.year, language)} · {neighbor.title}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </motion.section>
        )}

        <div className="flex w-full flex-col gap-3">
          <motion.button
            type="button"
            onClick={onShare}
            disabled={isSharing}
            className="btn btn-primary btn-lg w-full"
            whileTap={{ scale: 0.98 }}
          >
            {isSharing ? t('game.creatingImage') : t('game.shareResult')}
          </motion.button>
          {shareMessage && (
            <p className="text-base-content/65 text-xs" role="status">
              {shareMessage}
            </p>
          )}
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onRestart}
              className="btn btn-outline"
            >
              {t('game.playAgain')}
            </button>
            <button
              type="button"
              onClick={onViewTimeline}
              className="btn btn-outline"
            >
              {t('game.viewArrangedTimeline')}
            </button>
          </div>
          <div className="flex items-center justify-center gap-4 text-xs">
            <button
              type="button"
              onClick={onBrowse}
              className="link link-primary font-semibold"
            >
              {t('game.browseDataset')}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="link text-base-content/65"
            >
              {t('game.backToStart')}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

ResultModal.displayName = 'ResultModal';
