import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EventDetailContent } from '@/app/events/[slug]/EventDetailContent';
import { AppProviders } from '@/components/AppProviders';
import { EVENTS } from '@/lib/content';

describe('EventDetailContent', () => {
  it('renders event detail with minimal props', () => {
    const event = EVENTS[1];
    render(
      <AppProviders>
        <EventDetailContent
          event={event}
          era={undefined}
          previous={null}
          next={null}
        />
      </AppProviders>
    );
    expect(
      screen.getByRole('heading', { name: event.title })
    ).toBeInTheDocument();
    expect(screen.getByText('Nguồn tham khảo')).toBeInTheDocument();
  });

  it('renders previous and next navigation when provided', () => {
    const event = EVENTS[1];
    const previous = EVENTS[0];
    const next = EVENTS[2];
    render(
      <AppProviders>
        <EventDetailContent
          event={event}
          era={undefined}
          previous={previous}
          next={next}
        />
      </AppProviders>
    );
    expect(
      screen.getByRole('link', {
        name: new RegExp(previous.title.slice(0, 10)),
      })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: new RegExp(next.title.slice(0, 10)) })
    ).toBeInTheDocument();
  });

  it('renders historical and present-day locations', () => {
    const event = EVENTS.find((item) => item.location);
    expect(event?.location).toBeDefined();
    render(
      <AppProviders>
        <EventDetailContent
          event={event!}
          era={undefined}
          previous={null}
          next={null}
        />
      </AppProviders>
    );
    expect(screen.getByText('Địa điểm')).toBeInTheDocument();
    expect(screen.getByText(event!.location!.previous)).toBeInTheDocument();
    expect(screen.getByText(event!.location!.now)).toBeInTheDocument();
  });
});
