import { describe, expect, it } from 'vitest';
import {
  dictionaries,
  intlLocale,
  translate,
  type TranslationKey,
} from '@/i18n/messages';

describe('translate', () => {
  it('returns the Vietnamese string by default lookup', () => {
    expect(translate('vi', 'common.appName')).toBe('Theo Dòng Lịch Sử');
  });

  it('returns the English name for the en locale', () => {
    expect(translate('en', 'common.appName')).toBe('Through the Years');
  });

  it('interpolates values', () => {
    expect(translate('en', 'common.eventCount', { count: 502 })).toBe(
      '502 events'
    );
    expect(translate('vi', 'common.eventCount', { count: 5 })).toContain('5');
  });

  it('leaves unknown placeholders intact', () => {
    expect(
      translate('en', 'common.eventCount', {} as never)
    ).toContain('{count}');
  });

  it('falls back to the key for missing entries', () => {
    expect(
      translate('vi', 'does.not.exist' as TranslationKey)
    ).toBe('does.not.exist');
  });

  it('mirrors keys between dictionaries', () => {
    const flatten = (obj: object, prefix = ''): string[] =>
      Object.entries(obj).flatMap(([key, value]) =>
        typeof value === 'string'
          ? [`${prefix}${key}`]
          : flatten(value as object, `${prefix}${key}.`)
      );
    expect(flatten(dictionaries.en).sort()).toEqual(
      flatten(dictionaries.vi).sort()
    );
  });
});

describe('intlLocale', () => {
  it('maps languages to BCP-47 locales', () => {
    expect(intlLocale('vi')).toBe('vi-VN');
    expect(intlLocale('en')).toBe('en-US');
  });
});
