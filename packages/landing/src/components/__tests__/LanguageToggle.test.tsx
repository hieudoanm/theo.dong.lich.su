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
    const en = screen.getByRole('button', { name: 'EN' });
    expect(en).toHaveAttribute('aria-pressed', 'false');
    fireEvent.click(en);
    expect(en).toHaveAttribute('aria-pressed', 'true');
    expect(window.localStorage.getItem('theo-dong-lich-su:language')).toBe(
      'en'
    );
  });
});
