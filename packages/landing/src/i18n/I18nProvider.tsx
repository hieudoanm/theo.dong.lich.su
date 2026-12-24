'use client';

import {
  createContext,
  FC,
  PropsWithChildren,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  defaultLanguage,
  dictionaries,
  intlLocale,
  languageStorageKey,
  translate,
  type Language,
  type Messages,
  type TranslationKey,
  type TranslationValues,
} from './messages';

interface I18nContextValue {
  language: Language;
  locale: string;
  messages: Messages;
  setLanguage: (language: Language) => void;
  t: (key: TranslationKey, values?: TranslationValues) => string;
}

const defaultValue: I18nContextValue = {
  language: defaultLanguage,
  locale: intlLocale(defaultLanguage),
  messages: dictionaries[defaultLanguage],
  setLanguage: () => undefined,
  t: (key, values) => translate(defaultLanguage, key, values),
};

const I18nContext = createContext<I18nContextValue>(defaultValue);

export const I18nProvider: FC<PropsWithChildren> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(defaultLanguage);

  useEffect(() => {
    const stored = window.localStorage.getItem(languageStorageKey);
    // Hydrate the client-only persisted preference after the server render.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored === 'vi' || stored === 'en') setLanguageState(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLanguage: Language) => {
    setLanguageState(nextLanguage);
    window.localStorage.setItem(languageStorageKey, nextLanguage);
  }, []);

  const value = useMemo<I18nContextValue>(
    () => ({
      language,
      locale: intlLocale(language),
      messages: dictionaries[language],
      setLanguage,
      t: (key, values) => translate(language, key, values),
    }),
    [language, setLanguage]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
};

I18nProvider.displayName = 'I18nProvider';

export const useI18n = () => useContext(I18nContext);
