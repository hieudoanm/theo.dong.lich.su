import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { I18nProvider, useI18n } from '@/i18n/I18nProvider';
import { languageStorageKey } from '@/i18n/messages';

const Probe = () => {
  const { language, locale, t, setLanguage } = useI18n();
  return (
    <div>
      <span data-testid="lang">{language}</span>
      <span data-testid="locale">{locale}</span>
      <span data-testid="name">{t('common.appName')}</span>
      <button type="button" onClick={() => setLanguage('en')}>
        to-en
      </button>
    </div>
  );
};

describe('I18nProvider', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('defaults to Vietnamese', () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(screen.getByTestId('lang')).toHaveTextContent('vi');
    expect(screen.getByTestId('name')).toHaveTextContent('Theo Dòng Lịch Sử');
  });

  it('restores the stored language', async () => {
    window.localStorage.setItem(languageStorageKey, 'en');
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    expect(await screen.findByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('name')).toHaveTextContent('Through the Years');
  });

  it('ignores invalid stored values', async () => {
    window.localStorage.setItem(languageStorageKey, 'fr');
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    await screen.findByTestId('lang');
    expect(screen.getByTestId('lang')).toHaveTextContent('vi');
  });

  it('setLanguage updates state, translations and storage', async () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    fireEvent.click(screen.getByText('to-en'));
    expect(screen.getByTestId('lang')).toHaveTextContent('en');
    expect(screen.getByTestId('locale')).toHaveTextContent('en-US');
    expect(screen.getByTestId('name')).toHaveTextContent('Through the Years');
    expect(window.localStorage.getItem(languageStorageKey)).toBe('en');
  });

  it('updates document lang attribute', async () => {
    render(
      <I18nProvider>
        <Probe />
      </I18nProvider>
    );
    await screen.findByTestId('lang');
    expect(document.documentElement.lang).toBe('vi');
    fireEvent.click(screen.getByText('to-en'));
    expect(document.documentElement.lang).toBe('en');
  });
});
