import { describe, expect, it } from 'vitest';
import {
  calculateScore,
  checkPlacement,
  declue,
  findInsertionIndex,
  findInsertionRange,
  formatYear,
  getCenturyKey,
  getCenturyLabel,
  getCenturyStartYear,
  getDecadeKey,
  getDecadeLabel,
  getDecadeStartYear,
  getInitialEvents,
  getTimelineBounds,
  getYearDivider,
  groupByCentury,
  shuffleArray,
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

  it('accepts every position within a same-year tie group', () => {
    const timeline = [makeEvent('a', 938), makeEvent('b', 938)];
    const event = makeEvent('new', 938);
    expect(findInsertionRange(timeline, event)).toEqual({ start: 0, end: 2 });
    expect(checkPlacement(timeline, event, 0).correct).toBe(true);
    expect(checkPlacement(timeline, event, 1).correct).toBe(true);
    expect(checkPlacement(timeline, event, 2).correct).toBe(true);
  });

  it('keeps the canonical reveal position after same-year events', () => {
    const timeline = [makeEvent('first', 100), makeEvent('last', 200)];
    const event = makeEvent('same-as-last', 200);
    const result = checkPlacement(timeline, event, 1);
    expect(result.correct).toBe(true);
    expect(result.correctIndex).toBe(2);
    expect(checkPlacement(timeline, event, 2).correct).toBe(true);
    expect(checkPlacement(timeline, event, 0).correct).toBe(false);
  });

  it('allows placement on both sides of a single anchor', () => {
    const timeline = [makeEvent('anchor', 1000)];
    expect(checkPlacement(timeline, makeEvent('before', 500), 0).correct).toBe(
      true
    );
    expect(checkPlacement(timeline, makeEvent('before', 500), 1).correct).toBe(
      false
    );
    expect(checkPlacement(timeline, makeEvent('after', 1500), 1).correct).toBe(
      true
    );
    expect(checkPlacement(timeline, makeEvent('after', 1500), 0).correct).toBe(
      false
    );
    expect(checkPlacement(timeline, makeEvent('same', 1000), 0).correct).toBe(
      true
    );
    expect(checkPlacement(timeline, makeEvent('same', 1000), 1).correct).toBe(
      true
    );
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

  it('handles empty and single-event inputs', () => {
    expect(sortByYear([])).toEqual([]);
    expect(getInitialEvents([])).toEqual([]);
    const one = [makeEvent('a', 100)];
    expect(getInitialEvents(one)).toEqual(one);
    expect(getTimelineBounds([])).toEqual({ minYear: 0, maxYear: 0, span: 0 });
    expect(
      getTimelineBounds([makeEvent('a', null as unknown as number)])
    ).toEqual({ minYear: 0, maxYear: 0, span: 0 });
  });

  it('uses the median event as the single initial anchor', () => {
    const events = [
      makeEvent('oldest', -500),
      makeEvent('middle', 1000),
      makeEvent('newest', 2000),
    ];
    expect(getInitialEvents(events).map((e) => e.slug)).toEqual(['middle']);
    expect(
      getInitialEvents([
        makeEvent('a', 100),
        makeEvent('b', 200),
        makeEvent('c', 300),
        makeEvent('d', 400),
      ]).map((e) => e.slug)
    ).toEqual(['c']);
  });

  it('computes timeline bounds across BCE and CE', () => {
    const bounds = getTimelineBounds([
      makeEvent('old', -500),
      makeEvent('new', 2000),
    ]);
    expect(bounds).toEqual({ minYear: -500, maxYear: 2000, span: 2500 });
  });

  it('finds insertion ranges at both ends and for equal years', () => {
    const timeline = [makeEvent('a', 100), makeEvent('c', 300)];
    expect(findInsertionRange(timeline, makeEvent('x', 50))).toEqual({
      start: 0,
      end: 0,
    });
    expect(findInsertionRange(timeline, makeEvent('x', 400))).toEqual({
      start: 2,
      end: 2,
    });
    expect(findInsertionRange(timeline, makeEvent('x', 200))).toEqual({
      start: 1,
      end: 1,
    });
    expect(findInsertionIndex(timeline, makeEvent('x', 200))).toBe(1);
    // same-year events: range spans all equal-year entries
    const dup = [makeEvent('a', 100), makeEvent('b', 100), makeEvent('c', 200)];
    expect(findInsertionRange(dup, makeEvent('x', 100))).toEqual({
      start: 0,
      end: 2,
    });
  });

  it('checks placement boundaries', () => {
    const timeline = [
      makeEvent('a', 100),
      makeEvent('b', 200),
      makeEvent('c', 300),
    ];
    const event = makeEvent('x', 250);
    const result = checkPlacement(timeline, event, 2);
    expect(result.correct).toBe(true);
    expect(result.validStartIndex).toBe(2);
    expect(result.validEndIndex).toBe(2);
    expect(checkPlacement(timeline, event, 1).correct).toBe(false);
  });

  it('sorts ties by slug and nulls last', () => {
    const sorted = sortByYear([
      makeEvent('b', 100),
      makeEvent('a', 100),
      makeEvent('z', null as unknown as number),
    ]);
    expect(sorted.map((e) => e.slug)).toEqual(['a', 'b', 'z']);
  });

  it('shuffles deterministically with a seed', () => {
    const items = [1, 2, 3, 4, 5, 6, 7, 8];
    expect(shuffleArray(items, 42)).toEqual(shuffleArray(items, 42));
    expect(shuffleArray(items, 42)).not.toEqual(items);
    expect(shuffleArray(items, 42).sort()).toEqual(items);
  });

  it('computes century and decade keys across the epoch boundary', () => {
    expect(getCenturyKey(938)).toBe(10);
    expect(getCenturyKey(-500)).toBe(-5);
    expect(getCenturyKey(0)).toBe(-1);
    expect(getCenturyKey(-1)).toBe(-1);
    expect(getCenturyStartYear(10)).toBe(901);
    expect(getCenturyStartYear(-5)).toBe(-500);
    expect(getDecadeKey(1945)).toBe(195);
    expect(getDecadeKey(-1945)).toBe(-195);
    expect(getDecadeStartYear(195)).toBe(1941);
    expect(getDecadeStartYear(-195)).toBe(-1950);
  });

  it('labels centuries and decades in both languages', () => {
    expect(getCenturyLabel(938)).toContain('10');
    expect(getCenturyLabel(-500)).toContain('5');
    expect(getCenturyLabel(938, 'en')).toContain('10th');
    expect(getCenturyLabel(2000, 'en')).toContain('20th');
    expect(getDecadeLabel(1945)).toContain('194');
    expect(getDecadeLabel(-1945)).toContain('194');
    expect(formatYear(null)).toBe('????');
    expect(formatYear(0)).toBe('0');
    expect(formatYear(-1, 'en')).toContain('1');
  });

  it('identifies century and decade dividers', () => {
    const century = getYearDivider(1901);
    expect(century?.kind).toBe('century');
    const decade = getYearDivider(1941);
    expect(decade?.kind).toBe('decade');
    expect(getYearDivider(1945)).toBeNull();
    expect(getYearDivider(-500)?.kind).toBe('century');
    expect(getYearDivider(-490)?.kind).toBe('decade');
  });

  it('groups events by century in order', () => {
    const groups = groupByCentury(
      [
        makeEvent('b', 200),
        makeEvent('a', 100),
        makeEvent('c', 250),
        makeEvent('n', null as unknown as number),
      ],
      'en'
    );
    expect(groups.map((g) => g.key)).toEqual([1, 2, 3]);
    expect(groups[0].events.map((e) => e.slug)).toEqual(['a']);
    expect(groups[1].events.map((e) => e.slug)).toEqual(['b']);
    expect(groups[2].events.map((e) => e.slug)).toEqual(['c']);
    expect(groups[0].label).toContain('1st');
  });
});
