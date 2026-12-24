import { motion } from 'motion/react';
import type { FC } from 'react';
import { useI18n } from '@/i18n';
import type { GameStats } from '../../types';

const ease = [0.22, 1, 0.36, 1] as const;

interface GameOverCardProps {
  stats: GameStats;
  endedByMistake: boolean;
  onShowResult: () => void;
  onRestart: () => void;
}

export const GameOverCard: FC<GameOverCardProps> = ({
  stats,
  endedByMistake,
  onShowResult,
  onRestart,
}) => {
  const { t } = useI18n();

  return (
    <article className="card border-primary/30 bg-base-100 h-full w-full overflow-hidden border">
      <div className="card-body min-h-0 gap-4 overflow-y-auto p-5">
        <motion.p
          className="text-base-content/65 text-xs font-semibold tracking-wide uppercase"
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease }}
        >
          {t('game.gameOver')}
        </motion.p>
        <div>
          <motion.h2
            className="font-display text-4xl font-bold tabular-nums"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 22 }}
          >
            {t('game.points', { score: stats.score })}
          </motion.h2>
          <p className="text-base-content/70 mt-2 text-sm leading-6">
            {endedByMistake
              ? t('game.endedByMistakeCard')
              : t('game.completedHistory')}
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <button
            type="button"
            onClick={onShowResult}
            className="btn btn-primary"
          >
            {t('game.result')}
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="btn btn-outline"
          >
            {t('game.playAgain')}
          </button>
        </div>
      </div>
    </article>
  );
};

GameOverCard.displayName = 'GameOverCard';
