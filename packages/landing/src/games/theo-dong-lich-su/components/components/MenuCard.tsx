import { motion } from 'motion/react';
import type { FC } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { useI18n } from '@/i18n';

const ease = [0.22, 1, 0.36, 1] as const;

interface MenuCardProps {
  onStart: () => void;
  onBrowse: () => void;
  onShowInstructions: () => void;
}

export const MenuCard: FC<MenuCardProps> = ({
  onStart,
  onBrowse,
  onShowInstructions,
}) => {
  const { t } = useI18n();

  return (
    <article className="card border-base-300 bg-base-100 h-full w-full overflow-hidden border">
      <div className="card-body min-h-0 gap-4 overflow-y-auto p-5">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease }}
        >
          <BrandMark size={44} decorative />
        </motion.div>
        <div>
          <h2 className="card-title font-display text-xl">{t('game.ready')}</h2>
          <p className="text-base-content/70 mt-2 text-sm leading-6">
            {t('game.readyBody')}
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <motion.button
            type="button"
            onClick={onStart}
            className="btn btn-primary"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.15 }}
          >
            {t('game.startGame')}
          </motion.button>
          <button
            type="button"
            onClick={onBrowse}
            className="btn btn-outline"
          >
            {t('game.viewTimeline')}
          </button>
          <button
            type="button"
            onClick={onShowInstructions}
            className="btn btn-ghost btn-sm"
          >
            {t('game.viewInstructions')}
          </button>
        </div>
      </div>
    </article>
  );
};

MenuCard.displayName = 'MenuCard';
