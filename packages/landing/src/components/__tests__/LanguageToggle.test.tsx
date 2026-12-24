import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { LanguageToggle } from '@/components/LanguageToggle';

describe('LanguageToggle', () => {
  beforeEach(() => window.localStorage.clear());

  it('switches language and persists it', () => {
    render(
      <AppProviders>
        <LanguageToggle />
      </AppProviders>
    );
    const toggle = screen.getByRole('button', {
      name: 'Ngôn ngữ: Tiếng Việt',
    });
    fireEvent.click(toggle);
    expect(
      screen.getByRole('button', { name: 'Language: English' })
    ).toBeInTheDocument();
    expect(window.localStorage.getItem('theo-dong-lich-su:language')).toBe(
      'en'
    );
  });
});
