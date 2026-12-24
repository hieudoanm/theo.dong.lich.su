import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EraDetailContent } from '@/app/eras/[slug]/EraDetailContent';
import { AppProviders } from '@/components/AppProviders';
import { getEra, getEventsForEra } from '@/lib/content';

describe('EraDetailContent', () => {
  it('renders era header and its event list', () => {
    const era = getEra('tien-su')!;
    render(
      <AppProviders>
        <EraDetailContent era={era} events={getEventsForEra(era.slug)} />
      </AppProviders>
    );
    expect(
      screen.getByRole('heading', { name: era.title })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('navigation', { name: 'Đường dẫn' })
    ).toBeInTheDocument();
  });

  it('renders an era with an empty event list', () => {
    const era = getEra('tien-su')!;
    render(
      <AppProviders>
        <EraDetailContent era={era} events={[]} />
      </AppProviders>
    );
    expect(
      screen.getByRole('heading', { name: era.title })
    ).toBeInTheDocument();
  });
});
