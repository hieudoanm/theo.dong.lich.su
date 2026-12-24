import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { SiteFooter } from '@/components/SiteFooter';

describe('SiteFooter', () => {
  it('renders the copyright', () => {
    render(
      <AppProviders>
        <SiteFooter />
      </AppProviders>
    );
    expect(screen.getByText(/© 2026 Theo Dòng Lịch Sử/)).toBeInTheDocument();
  });
});
