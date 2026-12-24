import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Loading from '@/app/loading';
import { AppProviders } from '@/components/AppProviders';

describe('Loading', () => {
  it('renders a status indicator', () => {
    render(
      <AppProviders>
        <Loading />
      </AppProviders>
    );
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
});
