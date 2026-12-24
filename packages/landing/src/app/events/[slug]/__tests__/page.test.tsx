import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import EventPage, {
  generateMetadata,
  generateStaticParams,
} from '@/app/events/[slug]/page';
import { AppProviders } from '@/components/AppProviders';
import { EVENTS, getAdjacentEvents, getEra, getEvent } from '@/lib/content';

type EventPageComponent = (props: {
  params: Promise<{ slug: string }>;
}) => Promise<React.ReactElement>;
const renderEventPage = EventPage as unknown as EventPageComponent;

vi.mock('next/navigation', () => ({
  notFound: vi.fn(() => {
    throw new Error('NEXT_NOT_FOUND');
  }),
}));

describe('EventPage', () => {
  it('generates static params for every event', () => {
    expect(generateStaticParams()).toHaveLength(EVENTS.length);
  });

  it('generates metadata for a known event and empty for unknown', async () => {
    const event = getEvent('vn-dinh-bo-linh-968')!;
    const meta = await generateMetadata({
      params: Promise.resolve({ slug: event.slug }),
    });
    expect(meta.title).toBe(event.title);
    const missing = await generateMetadata({
      params: Promise.resolve({ slug: 'khong-co' }),
    });
    expect(missing).toEqual({});
  });

  it('renders event detail with era, sources and neighbours', async () => {
    const element = await renderEventPage({
      params: Promise.resolve({ slug: 'vn-dinh-bo-linh-968' }),
    });
    render(
      <AppProviders>{element as React.ReactElement}</AppProviders>
    );
    const event = getEvent('vn-dinh-bo-linh-968')!;
    expect(
      screen.getByRole('heading', { name: event.title })
    ).toBeInTheDocument();
    expect(screen.getByText('Nguồn tham khảo')).toBeInTheDocument();

    const { previous, next } = getAdjacentEvents(event.slug);
    const era = getEra(event.era);
    expect(era).toBeDefined();
    expect(previous).not.toBeNull();
    expect(next).not.toBeNull();
  });

  it('renders the first event without a previous link', async () => {
    const first = EVENTS[0];
    const element = await renderEventPage({
      params: Promise.resolve({ slug: first.slug }),
    });
    render(
      <AppProviders>{element as React.ReactElement}</AppProviders>
    );
    expect(
      screen.getByRole('heading', { name: first.title })
    ).toBeInTheDocument();
    expect(getAdjacentEvents(first.slug).previous).toBeNull();
  });

  it('calls notFound for an unknown event', async () => {
    await expect(
      renderEventPage({ params: Promise.resolve({ slug: 'khong-co' }) })
    ).rejects.toThrow('NEXT_NOT_FOUND');
  });
});
