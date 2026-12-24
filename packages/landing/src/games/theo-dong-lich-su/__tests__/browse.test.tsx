import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { BrowseModal } from '../components/modals/BrowseModal';
import { BrowseSpread } from '../components/components/BrowseSpread';
import { AppProviders } from '@/components/AppProviders';
import { VIETNAM_EVENTS } from '../data/constants';
import { sortByYear } from '../engine';
import type { HistoricalEvent } from '../types';

const renderWithProviders = (ui: React.ReactElement) =>
  render(<AppProviders>{ui}</AppProviders>);

const sampleEvents: HistoricalEvent[] = [
  {
    slug: 'e1',
    title: 'Event One',
    year: 100,
    date_label: 'năm 100',
    era: 'test',
    summary: 'first',
    tags: ['politics'],
    sources: [],
    wiki: 'https://example.com',
    difficulty: 1,
  },
  {
    slug: 'e2',
    title: 'Event Two',
    year: 500,
    date_label: 'năm 500',
    era: 'test',
    summary: 'second',
    tags: ['war'],
    sources: [],
    wiki: 'https://example.com',
    difficulty: 1,
  },
  {
    slug: 'e3',
    title: 'Event Three',
    year: null,
    date_label: '????',
    era: 'test',
    summary: 'third',
    tags: [],
    sources: [],
    wiki: 'https://example.com',
    difficulty: 1,
  },
];

describe('BrowseSpread', () => {
  it('renders events and calls onSelect', () => {
    const onSelect = vi.fn();
    renderWithProviders(
      <BrowseSpread
        events={sampleEvents}
        selectedSlug={null}
        onSelect={onSelect}
      />
    );
    fireEvent.click(screen.getByText('Event Two'));
    expect(onSelect).toHaveBeenCalledWith(sampleEvents[1]);
  });

  it('marks the selected event', () => {
    renderWithProviders(
      <BrowseSpread
        events={sampleEvents}
        selectedSlug="e2"
        onSelect={() => undefined}
      />
    );
    const selected = screen
      .getByText('Event Two')
      .closest('button') as HTMLElement;
    expect(selected.className).toContain('bg-primary');
  });

  it('shows century labels and handles null years', () => {
    const { container } = renderWithProviders(
      <BrowseSpread
        events={sampleEvents}
        selectedSlug={null}
        onSelect={() => undefined}
      />
    );
    expect(container.textContent).toContain('????');
    expect(screen.getByText('Event Three')).toBeInTheDocument();
  });
});

describe('BrowseModal', () => {
  it('renders the dataset browser in compact mode', () => {
    renderWithProviders(<BrowseModal onClose={() => undefined} />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Gọn')).toBeInTheDocument();
    expect(screen.getByText('Trải theo thời gian')).toBeInTheDocument();
  });

  it('switches to spread view', () => {
    renderWithProviders(<BrowseModal onClose={() => undefined} />);
    fireEvent.click(screen.getByText('Trải theo thời gian'));
    const events = sortByYear(VIETNAM_EVENTS);
    expect(screen.getByText(events[0].title)).toBeInTheDocument();
  });

  it('selects an event and shows its detail card', () => {
    renderWithProviders(<BrowseModal onClose={() => undefined} />);
    fireEvent.click(screen.getByText('Trải theo thời gian'));
    const events = sortByYear(VIETNAM_EVENTS);
    fireEvent.click(screen.getByText(events[0].title));
    // selected detail card shows title + link to event page
    expect(
      screen.getAllByRole('link', { name: 'Xem chi tiết →' }).length
    ).toBeGreaterThan(0);
  });
});
