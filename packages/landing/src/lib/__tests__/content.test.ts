import { describe, expect, it } from 'vitest';
import {
  ERAS,
  EVENTS,
  getAdjacentEvents,
  getEra,
  getEvent,
  getEventsForEra,
} from '@/lib/content';

describe('content', () => {
  it('exposes the full dataset', () => {
    expect(EVENTS.length).toBeGreaterThan(400);
    expect(ERAS.length).toBe(13);
  });

  it('getEra finds an era by slug', () => {
    expect(getEra('tien-su')?.slug).toBe('tien-su');
    expect(getEra('khong-ton-tai')).toBeUndefined();
  });

  it('getEvent finds an event by slug', () => {
    const event = getEvent('vn-dinh-bo-linh-968');
    expect(event?.title).toContain('Đinh Bộ Lĩnh');
    expect(getEvent('vn-khong-co')).toBeUndefined();
  });

  it('getEventsForEra returns only that era’s events', () => {
    const events = getEventsForEra('tien-su');
    expect(events.length).toBeGreaterThan(0);
    expect(events.every((event) => event.era === 'tien-su')).toBe(true);
    expect(getEventsForEra('khong-co')).toEqual([]);
  });

  it('getAdjacentEvents returns neighbours in dataset order', () => {
    const index = EVENTS.findIndex((e) => e.slug === 'vn-dinh-bo-linh-968');
    const { previous, next } = getAdjacentEvents('vn-dinh-bo-linh-968');
    expect(previous?.slug).toBe(EVENTS[index - 1].slug);
    expect(next?.slug).toBe(EVENTS[index + 1].slug);
  });

  it('getAdjacentEvents handles boundaries and missing slugs', () => {
    const first = getAdjacentEvents(EVENTS[0].slug);
    expect(first.previous).toBeNull();
    expect(first.next?.slug).toBe(EVENTS[1].slug);

    const last = getAdjacentEvents(EVENTS[EVENTS.length - 1].slug);
    expect(last.next).toBeNull();

    const missing = getAdjacentEvents('vn-khong-co');
    expect(missing.previous).toBeNull();
    expect(missing.next).toBeNull();
  });
});
