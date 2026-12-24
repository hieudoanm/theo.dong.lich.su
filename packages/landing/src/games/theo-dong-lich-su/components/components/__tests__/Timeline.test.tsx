import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import type { HistoricalEvent } from '../../../types';
import { Timeline } from '../Timeline';

const makeEvent = (slug: string, year: number): HistoricalEvent => ({
  slug,
  title: `Sự kiện ${slug}`,
  year,
  date_label: String(year),
  era: 'test',
  summary: 'summary',
  tags: [],
  sources: [],
  wiki: 'https://example.com',
  difficulty: 1,
});

const events = [makeEvent('a', 100), makeEvent('b', 200)];
const card = makeEvent('card', 150);

const renderTimeline = (onPlace = vi.fn()) => {
  render(
    <AppProviders>
      <Timeline
        events={events}
        currentCard={card}
        phase="playing"
        lastResult={null}
        lastCorrectSlug={null}
        onPlace={onPlace}
      />
    </AppProviders>
  );
  return onPlace;
};

describe('Timeline', () => {
  it('renders a placement slot for every gap including the ends', () => {
    renderTimeline();
    expect(screen.getAllByRole('button', { name: /Đặt ở đây/ })).toHaveLength(
      3
    );
  });

  it('moves the selection with arrow keys and places with space', () => {
    const onPlace = renderTimeline();
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: ' ' });
    expect(onPlace).toHaveBeenCalledWith(1);
  });

  it('clamps selection at the boundaries', () => {
    const onPlace = renderTimeline();
    fireEvent.keyDown(window, { key: 'ArrowUp' });
    fireEvent.keyDown(window, { key: ' ' });
    expect(onPlace).toHaveBeenCalledWith(0);
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: 'ArrowDown' });
    fireEvent.keyDown(window, { key: ' ' });
    expect(onPlace).toHaveBeenLastCalledWith(2);
  });

  it('ignores keys while a button is focused', () => {
    const onPlace = renderTimeline();
    const slot = screen.getAllByRole('button', { name: /Đặt ở đây/ })[2];
    fireEvent.keyDown(slot, { key: ' ' });
    // native button activation handles it; window handler must not double-fire
    expect(onPlace).not.toHaveBeenCalledWith(0);
  });

  it('shows bounding-year hints on slots', () => {
    renderTimeline();
    // middle slot sits between year 100 and 200 events
    expect(screen.getByText(/100 — 200|năm 100 — năm 200/)).toBeInTheDocument();
  });
});
