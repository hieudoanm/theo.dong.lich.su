'use client';

import { motion } from 'motion/react';
import { FC, useEffect, useState } from 'react';
import { useI18n } from '@/i18n';

type Theme = 'theo-light' | 'theo-dark';
const STORAGE_KEY = 'theo-dong-lich-su:theme';

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(STORAGE_KEY, theme);
};

const initialTheme = (): Theme => {
  if (typeof window === 'undefined') return 'theo-light';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'theo-dark' || stored === 'theo-light') return stored;
  return window.matchMedia('(prefers-color-scheme: dark)').matches
    ? 'theo-dark'
    : 'theo-light';
};

const SunIcon: FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    className="h-4 w-4"
  >
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);

const MoonIcon: FC = () => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-4 w-4"
  >
    <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
  </svg>
);

export const ThemeToggle: FC = () => {
  const [theme, setTheme] = useState<Theme>(initialTheme);
  const { t } = useI18n();
  const isDark = theme === 'theo-dark';

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggle = () => {
    setTheme(isDark ? 'theo-light' : 'theo-dark');
  };

  return (
    <motion.button
      type="button"
      onClick={toggle}
      whileTap={{ scale: 0.94, rotate: isDark ? -18 : 18 }}
      transition={{ duration: 0.18 }}
      className="btn btn-ghost btn-sm gap-1.5 px-2"
      aria-label={t('theme.toggle')}
      title={t(isDark ? 'theme.light' : 'theme.dark')}
    >
      {isDark ? <MoonIcon /> : <SunIcon />}
      <span className="hidden text-xs sm:inline">
        {t(isDark ? 'theme.dark' : 'theme.light')}
      </span>
    </motion.button>
  );
};

ThemeToggle.displayName = 'ThemeToggle';
