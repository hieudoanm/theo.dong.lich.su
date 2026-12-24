import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { HomeGamePreview } from '../HomeGamePreview';

describe('HomeGamePreview', () => {
  it('renders the preview round card with a placement prompt', () => {
    render(
      <AppProviders>
        <HomeGamePreview />
      </AppProviders>
    );

    expect(screen.getByText('Lượt 1')).toBeInTheDocument();
    expect(screen.getByText('Đặt ở đây')).toBeInTheDocument();
    expect(screen.getByText('????')).toBeInTheDocument();
  });
});
