import { beforeEach, describe, expect, it } from 'vitest';
import { checkPlacement } from '../engine';
import { VIETNAM_EVENTS } from '../data/constants';
import { HIGH_SCORE_KEY, useGameStore } from '../store';

describe('game store', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useGameStore.getState().reset();
    useGameStore.setState({ highScore: 0, isNewHighScore: false });
  });

  it('starts an unlimited sudden-death game with one median anchor event', () => {
    useGameStore.getState().startGame();
    const state = useGameStore.getState();
    expect(state.phase).toBe('playing');
    expect(state.timeline).toHaveLength(1);
    expect(state.currentCard).not.toBeNull();
    expect(state.maxRounds).toBe(VIETNAM_EVENTS.length - 1);
  });

  it('immediately advances after a correct placement and marks the placed event', () => {
    useGameStore.getState().startGame();
    const state = useGameStore.getState();
    const card = state.currentCard!;
    const correctIndex = checkPlacement(state.timeline, card, 0).correctIndex;
    state.placeCard(correctIndex);

    const nextState = useGameStore.getState();
    expect(nextState.phase).toBe('playing');
    expect(nextState.stats.correctCount).toBe(1);
    expect(nextState.stats.score).toBe(1);
    expect(nextState.timeline).toHaveLength(2);
    expect(nextState.timeline[correctIndex]?.slug).toBe(card.slug);
    expect(nextState.lastCorrectSlug).toBe(card.slug);
    expect(nextState.currentCard?.slug).not.toBe(card.slug);
    expect(nextState.totalRounds).toBe(2);
  });

  it('saves a new high score when the final correct placement ends the game', () => {
    useGameStore.getState().startGame();
    useGameStore.setState({ remainingDeck: [] });
    const state = useGameStore.getState();
    const card = state.currentCard!;
    const correctIndex = checkPlacement(state.timeline, card, 0).correctIndex;
    state.placeCard(correctIndex);

    const finalState = useGameStore.getState();
    expect(finalState.phase).toBe('gameover');
    expect(finalState.stats.score).toBe(1);
    expect(finalState.highScore).toBe(1);
    expect(finalState.isNewHighScore).toBe(true);
    expect(finalState.timeline.some((event) => event.slug === card.slug)).toBe(
      true
    );
    expect(window.localStorage.getItem(HIGH_SCORE_KEY)).toBe('1');
  });

  it('ends the game after the first incorrect placement', () => {
    useGameStore.getState().startGame();
    const state = useGameStore.getState();
    const card = state.currentCard!;
    const result = checkPlacement(state.timeline, card, 0);
    const wrongIndex = Array.from(
      { length: state.timeline.length + 1 },
      (_, index) => index
    ).find(
      (index) => index < result.validStartIndex || index > result.validEndIndex
    );

    expect(wrongIndex).toBeDefined();
    state.placeCard(wrongIndex!);

    const finalState = useGameStore.getState();
    expect(finalState.phase).toBe('gameover');
    expect(finalState.stats.correctCount).toBe(0);
    expect(finalState.currentCard?.slug).toBe(card.slug);
    expect(finalState.lastResult?.correct).toBe(false);
    expect(finalState.timeline.some((event) => event.slug === card.slug)).toBe(
      false
    );
  });
});
