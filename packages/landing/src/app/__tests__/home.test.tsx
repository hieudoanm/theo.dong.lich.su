import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import HomePage from '@/app/page';
import { AppProviders } from '@/components/AppProviders';

describe('HomePage', () => {
  it('renders hero, stats, steps and featured events', () => {
    render(
      <AppProviders>
        <HomePage />
      </AppProviders>
    );
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Chơi ngay' })).toHaveAttribute(
      'href',
      '/play'
    );
    expect(
      screen.getAllByRole('link').some((link) =>
        link.getAttribute('href')?.startsWith('/events/')
      )
    ).toBe(true);
    expect(
      screen.getByRole('link', { name: /Ngô Quyền/ })
    ).toBeInTheDocument();
  });
});
