'use client';

import { ChangeEvent, FC, useEffect, useRef } from 'react';

type Theme = 'theo-light' | 'theo-dark';
const STORAGE_KEY = 'theo-dong-lich-su:theme';

const applyTheme = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
  window.localStorage.setItem(STORAGE_KEY, theme);
};

export const ThemeToggle: FC = () => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const preferredDark = window.matchMedia(
      '(prefers-color-scheme: dark)'
    ).matches;
    const initial: Theme =
      stored === 'theo-dark' || stored === 'theo-light'
        ? stored
        : preferredDark
          ? 'theo-dark'
          : 'theo-light';

    document.documentElement.dataset.theme = initial;
    if (inputRef.current) {
      inputRef.current.checked = initial === 'theo-dark';
    }
  }, []);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    applyTheme(event.currentTarget.checked ? 'theo-dark' : 'theo-light');
  };

  return (
    <label className="btn btn-ghost btn-sm cursor-pointer gap-2">
      <input
        ref={inputRef}
        type="checkbox"
        onChange={handleChange}
        className="toggle toggle-primary toggle-xs"
        aria-label="Bật hoặc tắt giao diện tối"
      />
      <span className="text-xs">Tối</span>
    </label>
  );
};

ThemeToggle.displayName = 'ThemeToggle';
