import en from './languages/en.json';
import vi from './languages/vi.json';

export type Language = 'vi' | 'en';
export type Messages = typeof vi;

type NestedKeyOf<T> = {
  [K in keyof T & string]: T[K] extends string
    ? K
    : T[K] extends object
      ? `${K}.${NestedKeyOf<T[K]>}`
      : never;
}[keyof T & string];

export type TranslationKey = NestedKeyOf<Messages>;
export type TranslationValues = Record<string, string | number>;

export const dictionaries: Record<Language, Messages> = { vi, en };
export const defaultLanguage: Language = 'vi';
export const languageStorageKey = 'theo-dong-lich-su:language';

const lookup = (messages: Messages, key: string): string | undefined => {
  let value: unknown = messages;
  for (const part of key.split('.')) {
    if (!value || typeof value !== 'object' || !(part in value)) {
      return undefined;
    }
    value = (value as Record<string, unknown>)[part];
  }
  return typeof value === 'string' ? value : undefined;
};

const interpolate = (
  template: string,
  values: TranslationValues = {}
): string =>
  template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in values ? String(values[name]) : match
  );

export const translate = (
  language: Language,
  key: TranslationKey,
  values?: TranslationValues
): string => {
  const template =
    lookup(dictionaries[language], key) ?? lookup(dictionaries.vi, key) ?? key;
  return interpolate(template, values);
};

export const intlLocale = (language: Language): string =>
  language === 'vi' ? 'vi-VN' : 'en-US';
