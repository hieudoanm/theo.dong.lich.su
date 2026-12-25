import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { GameOverCard } from '../GameOverCard';
import type { GameStats } from '../../../types';

const stats = (overrides: Partial<GameStats> = {}): GameStats => ({
  totalEvents: 10,
  correctCount: 7,
  currentStreak: 0,
  bestStreak: 3,
  score: 7,
  ...overrides,
});

describe('GameOverCard', () => {
  it('shows the mistake copy when ended by a wrong placement', () => {
    render(
      <AppProviders>
        <GameOverCard
          stats={stats()}
          endedByMistake
          onShowResult={vi.fn()}
          onRestart={vi.fn()}
        />
      </AppProviders>
    );
    expect(screen.getByText('7 điểm')).toBeInTheDocument();
    expect(
      screen.getByText('Vị trí vừa chọn không đúng, nên ván chơi đã kết thúc.')
    ).toBeInTheDocument();
  });

  it('shows the completed copy when all events were placed', () => {
    render(
      <AppProviders>
        <GameOverCard
          stats={stats({ correctCount: 10, score: 10 })}
          endedByMistake={false}
          onShowResult={vi.fn()}
          onRestart={vi.fn()}
        />
      </AppProviders>
    );
    expect(screen.getByText('10 điểm')).toBeInTheDocument();
    expect(
      screen.getByText('Bạn đã xếp đúng toàn bộ dòng thời gian.')
    ).toBeInTheDocument();
  });

  it('fires result and restart actions', () => {
    const onShowResult = vi.fn();
    const onRestart = vi.fn();
    render(
      <AppProviders>
        <GameOverCard
          stats={stats()}
          endedByMistake
          onShowResult={onShowResult}
          onRestart={onRestart}
        />
      </AppProviders>
    );
    fireEvent.click(screen.getByRole('button', { name: 'Kết quả' }));
    fireEvent.click(screen.getByRole('button', { name: 'Chơi lại' }));
    expect(onShowResult).toHaveBeenCalledOnce();
    expect(onRestart).toHaveBeenCalledOnce();
  });
});
