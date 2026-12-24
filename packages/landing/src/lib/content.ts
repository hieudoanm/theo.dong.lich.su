import rawBundle from '@/data/vietnam-events.json';
import type {
  Era,
  EventBundle,
  HistoricalEvent,
} from '@/games/theo-dong-lich-su/types';

export const CONTENT = rawBundle as unknown as EventBundle;
export const ERAS: Era[] = CONTENT.eras;
export const EVENTS: HistoricalEvent[] = CONTENT.events;

export const getEra = (slug: string): Era | undefined =>
  ERAS.find((era) => era.slug === slug);

export const getEvent = (slug: string): HistoricalEvent | undefined =>
  EVENTS.find((event) => event.slug === slug);

export const getEventsForEra = (slug: string): HistoricalEvent[] =>
  EVENTS.filter((event) => event.era === slug);

export const getAdjacentEvents = (slug: string) => {
  const index = EVENTS.findIndex((event) => event.slug === slug);
  return {
    previous: index > 0 ? EVENTS[index - 1] : null,
    next: index >= 0 && index < EVENTS.length - 1 ? EVENTS[index + 1] : null,
  };
};
