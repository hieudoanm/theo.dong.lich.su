import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import NotFoundPage from '@/app/not-found';
import { AppProviders } from '@/components/AppProviders';

describe('NotFoundPage', () => {
  it('renders 404 with navigation links', () => {
    render(
      <AppProviders>
        <NotFoundPage />
      </AppProviders>
    );
    expect(screen.getByText('404')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Trang chủ' })).toHaveAttribute(
      'href',
      '/'
    );
    expect(screen.getByRole('link', { name: 'Chơi ngay' })).toHaveAttribute(
      'href',
      '/play'
    );
  });
});
