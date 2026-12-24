import { describe, expect, it } from 'vitest';
import {
  calculateScore,
  checkPlacement,
  declue,
  findInsertionRange,
  formatYear,
  sortByYear,
} from '../engine';
import type { HistoricalEvent } from '../types';

const makeEvent = (
  slug: string,
  year: number,
  title = slug
): HistoricalEvent => ({
  slug,
  title,
  year,
  date_label: formatYear(year),
  era: 'test',
  summary: title,
  tags: ['politics'],
  sources: ['https://example.com'],
  wiki: 'https://example.com/wiki',
  difficulty: 1,
});

describe('engine', () => {
  it('sorts events chronologically', () => {
    const events = [makeEvent('later', 938), makeEvent('early', -111)];
    expect(sortByYear(events).map((event) => event.slug)).toEqual([
      'early',
      'later',
    ]);
  });

  it('finds the insertion position between two events', () => {
    const timeline = [makeEvent('a', 100), makeEvent('b', 200)];
    const event = makeEvent('new', 150);
    expect(findInsertionRange(timeline, event)).toEqual({ start: 1, end: 1 });
    expect(checkPlacement(timeline, event, 1).correct).toBe(true);
    expect(checkPlacement(timeline, event, 0).correct).toBe(false);
  });

  it('accepts interior positions within a same-year tie group', () => {
    const timeline = [makeEvent('a', 938), makeEvent('b', 938)];
    const event = makeEvent('new', 938);
    expect(findInsertionRange(timeline, event)).toEqual({ start: 0, end: 2 });
    expect(checkPlacement(timeline, event, 0).correct).toBe(false);
    expect(checkPlacement(timeline, event, 1).correct).toBe(true);
    expect(checkPlacement(timeline, event, 2).correct).toBe(false);
  });

  it('keeps the canonical reveal position inside the anchor bounds', () => {
    const timeline = [makeEvent('first', 100), makeEvent('last', 200)];
    const event = makeEvent('same-as-last', 200);
    const result = checkPlacement(timeline, event, 1);
    expect(result.correct).toBe(true);
    expect(result.correctIndex).toBe(1);
    expect(checkPlacement(timeline, event, 2).correct).toBe(false);
  });

  it('formats BCE and CE years in Vietnamese', () => {
    expect(formatYear(-2879)).toBe('2879 TCN');
    expect(formatYear(938)).toBe('năm 938');
  });

  it('blanks date clues in titles and summaries', () => {
    expect(declue('Năm 990, nhà Tống lại cử sứ giả')).toBe(
      'nhà Tống lại cử sứ giả'
    );
    expect(declue('Tháng 5 năm 1775, Tống Phước Hiệp chia binh')).toBe(
      'Tống Phước Hiệp chia binh'
    );
    expect(declue('Quân Đường tái chiếm An Nam vào năm 791')).toBe(
      'Quân Đường tái chiếm An Nam vào năm ____'
    );
    expect(declue('Năm 1945, Việt Minh tuyên bố độc lập')).toBe(
      'Việt Minh tuyên bố độc lập'
    );
    expect(declue('Văn hóa phát triển từ 2879 TCN đến 258 TCN')).toBe(
      'Văn hóa phát triển từ ____ TCN đến ____ TCN'
    );
  });

  it('keeps durations and non-year numbers intact', () => {
    expect(declue('Hơn 200 năm phân liệt, 100.000 quân tham chiến')).toBe(
      'Hơn 200 năm phân liệt, 100.000 quân tham chiến'
    );
  });

  it('awards exactly one point for each correct event', () => {
    expect(calculateScore(true)).toBe(1);
    expect(calculateScore(false)).toBe(0);
  });
});
