'use client';

import { motion } from 'motion/react';
import type { FC } from 'react';
import { useI18n } from '@/i18n';

export const LanguageToggle: FC = () => {
  const { language, setLanguage, t } = useI18n();

  return (
    <div
      className="bg-base-200 rounded-full p-0.5"
      role="group"
      aria-label={t('language.label')}
    >
      {(['vi', 'en'] as const).map((item) => (
        <motion.button
          key={item}
          type="button"
          onClick={() => setLanguage(item)}
          whileTap={{ scale: 0.94 }}
          className={`btn btn-xs rounded-full px-2.5 font-mono font-semibold ${
            language === item ? 'btn-primary' : 'btn-ghost border-transparent'
          }`}
          aria-pressed={language === item}
        >
          {item.toUpperCase()}
        </motion.button>
      ))}
    </div>
  );
};

LanguageToggle.displayName = 'LanguageToggle';
