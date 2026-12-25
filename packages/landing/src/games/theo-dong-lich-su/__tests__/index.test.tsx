import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it } from 'vitest';
import { AppProviders } from '@/components/AppProviders';
import { TheoDongLichSu } from '../index';
import { useGameStore } from '../store';
import { VIETNAM_EVENTS } from '../data/constants';
import { checkPlacement, sortByYear } from '../engine';

describe('TheoDongLichSu', () => {
  beforeEach(() => {
    window.localStorage.clear();
    useGameStore.getState().reset();
  });

  it('renders the setup modal above one persistent play screen by default', () => {
    const { container } = render(<TheoDongLichSu />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Theo Dòng Lịch Sử' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Bắt đầu chơi' })
    ).toBeInTheDocument();

    const playScreen = container.querySelector('main');
    expect(playScreen).toHaveAttribute('aria-hidden', 'true');
    expect(playScreen).toHaveTextContent('Sẵn sàng chưa?');
  });

  it('renders game chrome in English when that language is stored', () => {
    window.localStorage.setItem('theo-dong-lich-su:language', 'en');
    render(
      <AppProviders>
        <TheoDongLichSu />
      </AppProviders>
    );

    expect(
      screen.getByRole('heading', { name: 'Through the Years' })
    ).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Start game' })
    ).toBeInTheDocument();
    expect(screen.getByText('How to play')).toBeInTheDocument();
  });

  it('starts a game when the primary action is clicked', () => {
    render(<TheoDongLichSu />);
    fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu chơi' }));
    expect(
      screen.getByRole('heading', { name: 'Đặt sự kiện vào dòng thời gian' })
    ).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Đặt ở đây' })).toHaveLength(
      2
    );
  });

  it('immediately continues after a correct placement and marks it green', () => {
    const { container } = render(<TheoDongLichSu />);
    fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu chơi' }));
    const { timeline, currentCard } = useGameStore.getState();
    const correctIndex = checkPlacement(timeline, currentCard!, 0).correctIndex;
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Đặt ở đây' })[correctIndex]
    );

    expect(useGameStore.getState().phase).toBe('playing');
    expect(useGameStore.getState().stats.score).toBe(1);
    expect(screen.queryByText('Chính xác!')).not.toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: 'Đặt ở đây' })).toHaveLength(
      3
    );
    expect(screen.getByText('Sự kiện vừa đặt đúng')).toBeInTheDocument();
    expect(container.querySelector('.border-success')).not.toBeNull();
  });

  it('does not continue after an incorrect placement', () => {
    const sorted = sortByYear(VIETNAM_EVENTS);
    const timeline = [sorted[0], sorted[100], sorted[sorted.length - 1]];
    const currentCard = sorted.slice(1, -1).find((event) => {
      const result = checkPlacement(timeline, event, 0);
      return Array.from({ length: timeline.length + 1 }, (_, i) => i).some(
        (index) =>
          index < result.validStartIndex || index > result.validEndIndex
      );
    });
    expect(currentCard).toBeDefined();

    const result = checkPlacement(timeline, currentCard!, 0);
    const wrongIndex = Array.from(
      { length: timeline.length + 1 },
      (_, i) => i
    ).find(
      (index) => index < result.validStartIndex || index > result.validEndIndex
    );
    expect(wrongIndex).toBeDefined();

    useGameStore.setState({
      phase: 'playing',
      timeline,
      currentCard,
      remainingDeck: [],
      totalRounds: 1,
      maxRounds: 1,
    });
    render(<TheoDongLichSu />);
    fireEvent.click(
      screen.getAllByRole('button', { name: 'Đặt ở đây' })[wrongIndex!]
    );
    expect(useGameStore.getState().phase).toBe('gameover');
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Sự kiện vừa đặt sai')).toBeInTheDocument();
    expect(screen.getByText(/Bạn đã chọn:/)).toBeInTheDocument();
    expect(screen.getAllByText(/Vị trí đúng/).length).toBeGreaterThan(0);

    fireEvent.click(
      screen.getByRole('button', { name: 'Xem lại dòng thời gian' })
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(screen.getByText('Bạn đã chọn vị trí này')).toBeInTheDocument();
    expect(screen.getByText('Vị trí đúng')).toBeInTheDocument();
  });

  it('opens the timeline browser as a modal and returns to setup on close', () => {
    render(<TheoDongLichSu />);
    fireEvent.click(screen.getByRole('button', { name: 'Xem dòng thời gian' }));
    expect(
      screen.getByRole('heading', { name: `${VIETNAM_EVENTS.length} sự kiện` })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Đóng' }));
    expect(
      screen.getByRole('heading', { name: 'Theo Dòng Lịch Sử' })
    ).toBeInTheDocument();
  });

  it('can dismiss setup once and use the persistent board actions', () => {
    render(<TheoDongLichSu />);
    fireEvent.click(screen.getByRole('button', { name: 'Đóng' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Xem dòng thời gian' }));
    expect(
      screen.getByRole('heading', { name: `${VIETNAM_EVENTS.length} sự kiện` })
    ).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Đóng' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Bắt đầu chơi' }));
    expect(
      screen.getByRole('heading', { name: 'Đặt sự kiện vào dòng thời gian' })
    ).toBeInTheDocument();
  });

  it('shows score sharing in a result modal after a finished game', () => {
    useGameStore.setState({
      phase: 'gameover',
      stats: {
        totalEvents: 20,
        correctCount: 15,
        currentStreak: 0,
        bestStreak: 5,
        score: 15,
      },
      highScore: 15,
      isNewHighScore: true,
    });

    render(<TheoDongLichSu />);
    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: 'Chia sẻ kết quả' })
    ).toBeInTheDocument();
    expect(
      screen.getByText('Kỷ lục mới trên thiết bị này')
    ).toBeInTheDocument();
  });

  it('can close and reopen the result modal to inspect the final timeline', () => {
    useGameStore.setState({
      phase: 'gameover',
      stats: {
        totalEvents: 20,
        correctCount: 15,
        currentStreak: 0,
        bestStreak: 5,
        score: 15,
      },
      highScore: 15,
    });

    render(<TheoDongLichSu />);
    fireEvent.click(
      screen.getByRole('button', { name: 'Xem lại dòng thời gian' })
    );
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: 'Dòng thời gian cuối cùng' })
    ).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole('button', { name: 'Kết quả' })[0]);
    expect(
      screen.getByRole('button', { name: 'Chia sẻ kết quả' })
    ).toBeInTheDocument();
  });
});
