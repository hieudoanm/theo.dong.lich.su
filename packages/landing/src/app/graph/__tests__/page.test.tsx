import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GraphPage, { metadata } from '@/app/graph/page';
import { AppProviders } from '@/components/AppProviders';

describe('/graph page', () => {
  it('defines server metadata', () => {
    expect(metadata.title).toBe('Đồ thị tri thức');
    expect(metadata.description).toContain('đồ thị tri thức');
  });

  it('renders the knowledge graph explorer', () => {
    render(
      <AppProviders>
        <GraphPage />
      </AppProviders>
    );

    expect(
      screen.getByRole('heading', { name: 'Đồ thị tri thức' })
    ).toBeInTheDocument();
  });
});
