import rawBundle from '@/data/vietnam-events.json';
import type { Era, EventBundle, HistoricalEvent } from '../types';

export const EVENT_BUNDLE = rawBundle as unknown as EventBundle;
export const ERAS: Era[] = EVENT_BUNDLE.eras;
export const VIETNAM_EVENTS: HistoricalEvent[] = EVENT_BUNDLE.events;
