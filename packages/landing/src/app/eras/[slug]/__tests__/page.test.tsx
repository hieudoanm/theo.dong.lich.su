import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EraPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/eras/[slug]/page';
import { AppProviders } from '@/components/AppProviders';
import { ERAS, getEra, getEventsForEra } from '@/lib/content';

type EraPageComponent = (props: {
  params: Promise<{ slug: string }>;
}) => Promise<React.ReactElement>;
const renderEraPage = EraPage as unknown as EraPageComponent;

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

describe('EraPage', () => {
  it('generates static params for every era', () => {
    expect(generateStaticParams()).toHaveLength(ERAS.length);
  });

  it('generates metadata for a known era and empty for unknown', async () => {
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: 'tien-su' }),
    });
    expect(meta.title).toBe(getEra('tien-su')?.title);
    const missing = await generateMetadata({
      params: Promise.resolve({ slug: 'nope' }),
    });
    expect(missing).toEqual({});
  });

  it('renders era detail with its events', async () => {
    const element = await renderEraPage({
      params: Promise.resolve({ slug: 'tien-su' }),
    });
    render(
      <AppProviders>{element as React.ReactElement}</AppProviders>
    );
    const era = getEra('tien-su');
    expect(
      screen.getByRole('heading', { name: era!.title })
    ).toBeInTheDocument();
    expect(getEventsForEra('tien-su').length).toBeGreaterThan(0);
  });

  it('calls notFound for an unknown era', async () => {
    await expect(
      renderEraPage({ params: Promise.resolve({ slug: 'khong-co' }) })
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
