import { create } from 'zustand';
import type {
  HistoricalEvent,
  GamePhase,
  PlacementResult,
  GameStats,
} from './types';
import {
  checkPlacement,
  calculateScore,
  getInitialEvents,
  shuffleArray,
} from './engine';
import { VIETNAM_EVENTS } from './data/constants';

export const HIGH_SCORE_KEY = 'theo-dong-lich-su:high-score:v2';

const emptyStats = (): GameStats => ({
  totalEvents: 0,
  correctCount: 0,
  currentStreak: 0,
  bestStreak: 0,
  score: 0,
});

const readHighScore = (): number => {
  if (typeof window === 'undefined') return 0;
  const value = window.localStorage.getItem(HIGH_SCORE_KEY);
  const score = value ? Number(value) : 0;
  return Number.isFinite(score) && score > 0 ? Math.floor(score) : 0;
};

const writeHighScore = (score: number) => {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(HIGH_SCORE_KEY, String(score));
  }
};

interface TheoDongLichSuState {
  phase: GamePhase;
  timeline: HistoricalEvent[];
  currentCard: HistoricalEvent | null;
  remainingDeck: HistoricalEvent[];
  stats: GameStats;
  highScore: number;
  isNewHighScore: boolean;
  lastResult: PlacementResult | null;
  lastCorrectSlug: string | null;
  totalRounds: number;
  maxRounds: number;

  startGame: () => void;
  placeCard: (playerIndex: number) => void;
  restart: () => void;
  reset: () => void;
  loadHighScore: () => void;
}

export const useGameStore = create<TheoDongLichSuState>((set, get) => ({
  phase: 'menu',
  timeline: [],
  currentCard: null,
  remainingDeck: [],
  stats: emptyStats(),
  highScore: 0,
  isNewHighScore: false,
  lastResult: null,
  lastCorrectSlug: null,
  totalRounds: 0,
  maxRounds: 0,

  startGame: () => {
    const initialEvents = getInitialEvents(VIETNAM_EVENTS);
    const initialIds = new Set(initialEvents.map((event) => event.slug));
    const pool = VIETNAM_EVENTS.filter((event) => !initialIds.has(event.slug));
    const shuffled = shuffleArray(pool);

    set({
      phase: 'playing',
      timeline: [...initialEvents],
      currentCard: shuffled[0] ?? null,
      remainingDeck: shuffled.slice(1),
      stats: emptyStats(),
      isNewHighScore: false,
      lastResult: null,
      lastCorrectSlug: null,
      totalRounds: 1,
      maxRounds: shuffled.length,
    });
  },

  placeCard: (playerIndex: number) => {
    const {
      currentCard,
      timeline,
      stats,
      remainingDeck,
      totalRounds,
      maxRounds,
      highScore,
    } = get();
    if (!currentCard || get().phase !== 'playing') return;

    const result = checkPlacement(timeline, currentCard, playerIndex);
    const points = calculateScore(result.correct);
    const newStreak = result.correct ? stats.currentStreak + 1 : 0;
    const nextStats = {
      ...stats,
      correctCount: stats.correctCount + (result.correct ? 1 : 0),
      currentStreak: newStreak,
      bestStreak: Math.max(stats.bestStreak, newStreak),
      totalEvents: stats.totalEvents + 1,
      score: stats.score + points,
    };

    if (!result.correct) {
      const isNewHighScore = nextStats.score > highScore;
      const nextHighScore = Math.max(highScore, nextStats.score);
      writeHighScore(nextHighScore);
      set({
        phase: 'gameover',
        remainingDeck: [],
        stats: nextStats,
        lastResult: result,
        highScore: nextHighScore,
        isNewHighScore,
      });
      return;
    }

    const newTimeline = [...timeline];
    newTimeline.splice(result.correctIndex, 0, currentCard);
    const isGameOver = totalRounds >= maxRounds || remainingDeck.length === 0;

    if (isGameOver) {
      const isNewHighScore = nextStats.score > highScore;
      const nextHighScore = Math.max(highScore, nextStats.score);
      writeHighScore(nextHighScore);
      set({
        phase: 'gameover',
        timeline: newTimeline,
        currentCard: null,
        remainingDeck: [],
        stats: nextStats,
        lastResult: null,
        lastCorrectSlug: currentCard.slug,
        highScore: nextHighScore,
        isNewHighScore,
      });
      return;
    }

    set({
      phase: 'playing',
      timeline: newTimeline,
      currentCard: remainingDeck[0] ?? null,
      remainingDeck: remainingDeck.slice(1),
      stats: nextStats,
      lastResult: null,
      lastCorrectSlug: currentCard.slug,
      totalRounds: totalRounds + 1,
    });
  },

  restart: () => {
    get().startGame();
  },

  reset: () => {
    set({
      phase: 'menu',
      timeline: [],
      currentCard: null,
      remainingDeck: [],
      stats: emptyStats(),
      isNewHighScore: false,
      lastResult: null,
      lastCorrectSlug: null,
      totalRounds: 0,
      maxRounds: 0,
    });
  },

  loadHighScore: () => {
    const storedScore = readHighScore();
    if (storedScore > get().highScore) {
      set({ highScore: storedScore });
    }
  },
}));
