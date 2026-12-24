import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EventDetailContent } from '@/app/events/[slug]/EventDetailContent';
import { AppProviders } from '@/components/AppProviders';
import { getEvent } from '@/lib/content';

describe('EventDetailContent', () => {
  it('renders event detail with minimal props', () => {
    const event = getEvent('vn-dinh-bo-linh-968')!;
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
    const event = getEvent('vn-dinh-bo-linh-968')!;
    const previous = getEvent('vn-le-hoan-980')!;
    const next = getEvent('vn-ly-cong-uan-1009')!;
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
      screen.getByRole('link', { name: new RegExp(previous.title.slice(0, 10)) })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('link', { name: new RegExp(next.title.slice(0, 10)) })
    ).toBeInTheDocument();
  });
});
