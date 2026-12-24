'use client';

import { motion } from 'motion/react';
import type { FC } from 'react';
import { useI18n } from '@/i18n';

export const LanguageToggle: FC = () => {
  const { language, setLanguage, t } = useI18n();
  const next = language === 'vi' ? 'en' : 'vi';
  const currentName = t(
    language === 'vi' ? 'language.vietnamese' : 'language.english'
  );

  return (
    <motion.button
      type="button"
      onClick={() => setLanguage(next)}
      whileTap={{ scale: 0.94 }}
      className="btn btn-ghost btn-sm gap-1.5 px-2 font-mono text-xs font-semibold"
      aria-label={`${t('language.label')}: ${currentName}`}
      title={currentName}
    >
      <span aria-hidden="true">{language === 'vi' ? 'VI' : 'EN'}</span>
      <span aria-hidden="true" className="text-base-content/40">
        ⇄
      </span>
    </motion.button>
  );
};

LanguageToggle.displayName = 'LanguageToggle';
