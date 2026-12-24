export type EventTag =
  | 'war'
  | 'science'
  | 'politics'
  | 'sports'
  | 'music'
  | 'film'
  | 'technology'
  | 'space'
  | 'culture'
  | 'medicine';

export type Difficulty = 1 | 2 | 3 | 4 | 5;

export type EventType =
  | 'battle'
  | 'military_campaign'
  | 'political_change'
  | 'dynastic_transition'
  | 'revolt'
  | 'diplomatic_event'
  | 'treaty'
  | 'law'
  | 'cultural_event'
  | 'scientific_event'
  | 'economic_event'
  | 'social_movement'
  | 'administrative_change'
  | 'disaster'
  | 'other';

export type HistoricalStatus =
  'established' | 'disputed' | 'traditional' | 'uncertain';

export type DateCertainty =
  'established' | 'approximate' | 'disputed' | 'traditional' | 'uncertain';

export type DatePrecision =
  'day' | 'month' | 'year' | 'decade' | 'century' | 'range' | 'unknown';

export interface DatePoint {
  year: number | null;
  month?: number | null;
  day?: number | null;
}

export interface EventDate {
  start: DatePoint | null;
  end: DatePoint | null;
  precision: DatePrecision;
  certainty: DateCertainty;
  calendar: 'gregorian' | 'lunar' | 'traditional';
  display: string;
}

export interface EventContext {
  background?: string;
  outcome?: string;
  significance?: string;
}

export interface EventLocation {
  previous: string;
  now: string;
}

export type SourceType =
  'primary' | 'secondary' | 'reference' | 'archival' | 'academic' | 'other';

export type SourceVerification = 'pending' | 'partial' | 'verified';

export interface SourceRef {
  id: string;
  url: string;
  title?: string;
  author?: string;
  publisher?: string;
  year?: number;
  source_type?: SourceType;
  language?: string;
  verification?: SourceVerification;
}

export interface Citation {
  source: string;
  supports?: string[];
  locator?: string;
  note?: string;
}

export interface Era {
  slug: string;
  title: string;
  start_year: number;
  end_year: number;
  summary: string;
}

export interface HistoricalEvent {
  slug: string;
  title: string;
  /** Legacy sort year derived from `date.start.year`; null when unknown. */
  year: number | null;
  month?: number;
  date_label: string;
  era: string;
  summary: string;
  tags: EventTag[];
  sources: string[];
  wiki: string;
  difficulty: Difficulty;
  /** schema_version 3 fields (optional until full migration). */
  date?: EventDate;
  type?: EventType;
  historical_status?: HistoricalStatus;
  status_note?: string;
  context?: EventContext;
  location?: EventLocation;
  citations?: Citation[];
}

export interface EventBundle {
  eras: Era[];
  events: HistoricalEvent[];
  sources?: SourceRef[];
  schema_version?: number;
}

export type GamePhase = 'menu' | 'playing' | 'gameover';

export interface PlacementResult {
  correct: boolean;
  correctIndex: number;
  playerIndex: number;
  validStartIndex: number;
  validEndIndex: number;
  event: HistoricalEvent;
}

export interface GameStats {
  totalEvents: number;
  correctCount: number;
  currentStreak: number;
  bestStreak: number;
  score: number;
}
