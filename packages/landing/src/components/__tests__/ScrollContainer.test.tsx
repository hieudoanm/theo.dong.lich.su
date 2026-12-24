import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { ScrollContainer } from '@/components/ScrollContainer';

vi.mock('next/navigation', () => ({
  usePathname: () => '/test',
}));

describe('ScrollContainer', () => {
  it('renders children', () => {
    render(
      <AppProviders>
        <ScrollContainer>
          <p>scrollable</p>
        </ScrollContainer>
      </AppProviders>
    );
    expect(screen.getByText('scrollable')).toBeInTheDocument();
  });
});
