import { fireEvent, render, screen } from '@testing-library/react';
import { createRef } from 'react';
import { describe, expect, it, vi } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import type { GameStats, HistoricalEvent } from '../../../types';
import { ResultModal } from '../ResultModal';

const stats: GameStats = {
  totalEvents: 12,
  correctCount: 9,
  currentStreak: 0,
  bestStreak: 4,
  score: 9,
};

const makeEvent = (slug: string, year: number): HistoricalEvent => ({
  slug,
  title: `Sự kiện ${slug}`,
  year,
  date_label: String(year),
  era: 'test',
  summary: 'summary',
  tags: [],
  sources: [],
  wiki: 'https://example.com',
  difficulty: 1,
});

const baseProps = {
  stats,
  highScore: 15,
  isNewHighScore: false,
  endedByMistake: true,
  lastResult: null,
  timeline: [makeEvent('a', 100), makeEvent('b', 200)],
  shareRef: createRef<HTMLDivElement>(),
  isSharing: false,
  shareMessage: '',
};

describe('ResultModal', () => {
  it('renders score summary and fires all actions', () => {
    const handlers = {
      onClose: vi.fn(),
      onShare: vi.fn(),
      onRestart: vi.fn(),
      onViewTimeline: vi.fn(),
      onBrowse: vi.fn(),
      onReset: vi.fn(),
    };
    render(
      <AppProviders>
        <ResultModal {...baseProps} {...handlers} />
      </AppProviders>
    );

    expect(screen.getByText('9 điểm')).toBeInTheDocument();
    expect(screen.getByText('15')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Chia sẻ kết quả' }));
    fireEvent.click(screen.getAllByRole('button', { name: 'Chơi lại' })[0]);
    fireEvent.click(
      screen.getByRole('button', { name: 'Xem lại dòng thời gian' })
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Tra cứu toàn bộ sự kiện' })
    );
    fireEvent.click(
      screen.getByRole('button', { name: 'Về màn hình bắt đầu' })
    );
    fireEvent.click(screen.getByRole('button', { name: 'Đóng' }));

    expect(handlers.onShare).toHaveBeenCalledOnce();
    expect(handlers.onRestart).toHaveBeenCalledOnce();
    expect(handlers.onViewTimeline).toHaveBeenCalledOnce();
    expect(handlers.onBrowse).toHaveBeenCalledOnce();
    expect(handlers.onReset).toHaveBeenCalledOnce();
    expect(handlers.onClose).toHaveBeenCalledOnce();
  });

  it('shows the wrong-placement section when lastResult is a mistake', () => {
    const wrong = {
      correct: false,
      correctIndex: 1,
      playerIndex: 0,
      validStartIndex: 1,
      validEndIndex: 1,
      event: makeEvent('x', 150),
    };
    render(
      <AppProviders>
        <ResultModal
          {...baseProps}
          lastResult={wrong}
          onClose={vi.fn()}
          onShare={vi.fn()}
          onRestart={vi.fn()}
          onViewTimeline={vi.fn()}
          onBrowse={vi.fn()}
          onReset={vi.fn()}
        />
      </AppProviders>
    );

    expect(screen.getByText('Sự kiện vừa đặt sai')).toBeInTheDocument();
    expect(screen.getByText('Sự kiện x')).toBeInTheDocument();
    expect(screen.getByText(/Bạn đã chọn:/)).toBeInTheDocument();
    expect(screen.getByText(/Vị trí đúng/)).toBeInTheDocument();
  });
});
