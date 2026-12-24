import type { HistoricalEvent, GamePhase, PlacementResult } from './types';

export type { HistoricalEvent, GamePhase, PlacementResult };

export interface InsertionRange {
  start: number;
  end: number;
}

export const sortByYear = (events: HistoricalEvent[]): HistoricalEvent[] =>
  [...events].sort((a, b) => a.year - b.year || a.slug.localeCompare(b.slug));

export const findInsertionRange = (
  timeline: HistoricalEvent[],
  event: HistoricalEvent
): InsertionRange => {
  const firstGreaterOrEqual = timeline.findIndex(
    (item) => item.year >= event.year
  );
  const firstGreater = timeline.findIndex((item) => item.year > event.year);

  return {
    start: firstGreaterOrEqual === -1 ? timeline.length : firstGreaterOrEqual,
    end: firstGreater === -1 ? timeline.length : firstGreater,
  };
};

export const findInsertionIndex = (
  timeline: HistoricalEvent[],
  event: HistoricalEvent
): number => findInsertionRange(timeline, event).end;

export const checkPlacement = (
  timeline: HistoricalEvent[],
  event: HistoricalEvent,
  playerIndex: number
): PlacementResult => {
  const range = findInsertionRange(timeline, event);
  const start = Math.max(1, range.start);
  const end = Math.min(timeline.length - 1, range.end);
  return {
    correct: playerIndex >= start && playerIndex <= end,
    correctIndex: end,
    playerIndex,
    validStartIndex: start,
    validEndIndex: end,
    event,
  };
};

export const calculateScore = (correct: boolean): number => (correct ? 1 : 0);

const DECLUE_RULES: ReadonlyArray<readonly [RegExp, string]> = [
  [/\d{1,2}\/\d{1,2}\/\d{3,4}/g, '__/__/____'],
  [/\b\d{1,2}\s+tháng\b/g, '____ tháng'],
  [/\btháng\s+\d{1,2}\b/gi, 'tháng ____'],
  [/\bngày\s+\d{1,2}\b/gi, 'ngày ____'],
  [/\bnăm\s+\d{3,4}\s*TCN\b/gi, 'năm ____ TCN'],
  [/\bnăm\s+\d{3,4}\b(?:\s*(?:SCN|CN)\b)?/gi, 'năm ____'],
  [/\b\d{3,4}\s*TCN\b/g, '____ TCN'],
  [/\b\d{3,4}\s*(?:SCN|CN)\b/gi, '____'],
  [/\bthế kỷ\s+(?:\d+|[ivxlcdm]+)\b/gi, 'thế kỷ ____'],
  [/\bthập niên\s+\d+\w*/gi, 'thập niên ____'],
  [
    /(?<![\d.,])\d{3,4}s?(?![\d.,]\d)(?!\s*(?:năm|người|lần|%|km\b|kg\b|cm\b|mm\b|m\b|tấn|lít|đô|tàu|máy bay|trực thăng|chiếc|quả|thớt|voi|ngựa|xe|súng|pháo|đại bác|chiến mã|ha\b|vạn|triệu|tỷ|nghìn|ngàn|số))/g,
    '____',
  ],
];

export const declue = (text: string): string => {
  let out = text;
  for (const [pattern, replacement] of DECLUE_RULES) {
    out = out.replace(pattern, replacement);
  }
  out = out
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,.;:!?])/g, '$1')
    .replace(/([,;:])\s*([,;:])/g, '$1')
    .trim();
  out = out.replace(/^[^,;:]{0,60}?____[^,;:]{0,30}?\s*[:,;]\s*/, '');
  return out.replace(/\s{2,}/g, ' ').trim();
};

export const formatYear = (year: number): string => {
  if (year < 0) return `${Math.abs(year)} TCN`;
  if (year === 0) return '0';
  return `năm ${year}`;
};

export const getInitialEvents = (
  events: HistoricalEvent[]
): HistoricalEvent[] => {
  if (events.length < 2) return [...events];
  const sorted = sortByYear(events);
  return [sorted[0], sorted[sorted.length - 1]];
};

export const shuffleArray = <T>(array: T[], seed?: number): T[] => {
  const shuffled = [...array];
  let s = seed ?? Date.now();
  for (let i = shuffled.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const getCenturyKey = (year: number): number => {
  if (year <= 0) {
    return -Math.max(1, Math.ceil(Math.abs(year) / 100));
  }
  return Math.ceil(year / 100);
};

export const getCenturyLabel = (year: number): string => {
  const century = Math.abs(getCenturyKey(year));
  return `Thế kỷ ${century}${getCenturyKey(year) < 0 ? ' TCN' : ''}`;
};

export const getCenturyStartYear = (key: number): number =>
  key > 0 ? (key - 1) * 100 + 1 : key * 100;

export interface CenturyGroup {
  key: number;
  label: string;
  events: HistoricalEvent[];
}

export const groupByCentury = (events: HistoricalEvent[]): CenturyGroup[] => {
  const groups = new Map<number, CenturyGroup>();
  for (const event of events) {
    const key = getCenturyKey(event.year);
    const existing = groups.get(key);
    if (existing) {
      existing.events.push(event);
    } else {
      groups.set(key, {
        key,
        label: getCenturyLabel(event.year),
        events: [event],
      });
    }
  }
  return [...groups.values()].sort((a, b) => a.key - b.key);
};

export interface TimelineBounds {
  minYear: number;
  maxYear: number;
  span: number;
}

export const getTimelineBounds = (
  events: HistoricalEvent[]
): TimelineBounds => {
  if (events.length === 0) return { minYear: 0, maxYear: 0, span: 0 };
  const years = events.map((event) => event.year);
  const minYear = Math.min(...years);
  const maxYear = Math.max(...years);
  return { minYear, maxYear, span: maxYear - minYear };
};

export const getDecadeKey = (year: number): number => {
  if (year <= 0) {
    return -Math.max(1, Math.ceil(Math.abs(year) / 10));
  }
  return Math.ceil(year / 10);
};

export const getDecadeStartYear = (key: number): number =>
  key > 0 ? (key - 1) * 10 + 1 : key * 10;

export const getDecadeLabel = (year: number): string => {
  const decade = Math.floor(Math.abs(year) / 10) * 10;
  return `Thập niên ${decade}${year < 0 ? ' TCN' : ''}`;
};

export interface YearDivider {
  kind: 'century' | 'decade';
  label: string;
}

export const getYearDivider = (year: number): YearDivider | null => {
  if (getCenturyStartYear(getCenturyKey(year)) === year) {
    return { kind: 'century', label: getCenturyLabel(year) };
  }
  if (getDecadeStartYear(getDecadeKey(year)) === year) {
    return { kind: 'decade', label: getDecadeLabel(year) };
  }
  return null;
};
