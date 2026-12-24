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
  year: number;
  month?: number;
  date_label: string;
  era: string;
  summary: string;
  tags: EventTag[];
  sources: string[];
  wiki: string;
  difficulty: Difficulty;
}

export interface EventBundle {
  eras: Era[];
  events: HistoricalEvent[];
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
