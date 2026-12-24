import { toBlob } from 'html-to-image';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { Modal } from '@/components/Modal';
import { createLogger } from '@/lib/logger';
import { VIETNAM_EVENTS } from '../../data/constants';
import { formatYear, getInitialEvents } from '../../engine';
import { useGameStore } from '../../store';
import { Card } from '../components/Card';
import { Timeline } from '../components/Timeline';
import { BrowseModal } from '../modals/BrowseModal';
import { SetupModal } from '../modals/SetupModal';

const gameLogger = createLogger('game');

export const GameScreen: FC = () => {
  const {
    phase,
    timeline,
    currentCard,
    stats,
    highScore,
    isNewHighScore,
    lastResult,
    lastCorrectSlug,
    totalRounds,
    placeCard,
    startGame,
    restart,
    reset,
    loadHighScore,
  } = useGameStore();
  const shareRef = useRef<HTMLDivElement>(null);
  const [shareMessage, setShareMessage] = useState('');
  const [isSharing, setIsSharing] = useState(false);
  const [setupDismissed, setSetupDismissed] = useState(false);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [resultDismissed, setResultDismissed] = useState(false);

  const isMenu = phase === 'menu';
  const isGameOver = phase === 'gameover';
  const isRoundActive = phase === 'playing';
  const previewTimeline = useMemo(() => getInitialEvents(VIETNAM_EVENTS), []);
  const visibleTimeline = timeline.length > 0 ? timeline : previewTimeline;
  const mistakeResult =
    isGameOver && lastResult && !lastResult.correct ? lastResult : null;
  const timelinePhase =
    phase === 'playing' ? 'playing' : mistakeResult ? 'reveal' : 'readonly';
  const showSetup = isMenu && !setupDismissed && !browseOpen;
  const showResult = isGameOver && !resultDismissed && !browseOpen;
  const modalOpen = showSetup || browseOpen || showResult;

  useEffect(() => {
    loadHighScore();
  }, [loadHighScore]);

  const handleReset = () => {
    setSetupDismissed(false);
    setBrowseOpen(false);
    setResultDismissed(false);
    setShareMessage('');
    reset();
  };

  const handleRestart = () => {
    setBrowseOpen(false);
    setResultDismissed(false);
    setShareMessage('');
    restart();
  };

  const handlePlace = (index: number) => {
    if (phase !== 'playing') return;
    placeCard(index);
  };

  const handleShare = async () => {
    const node = shareRef.current;
    if (!node || isSharing) return;

    setIsSharing(true);
    try {
      const blob = await toBlob(node, {
        pixelRatio: 2,
        backgroundColor: getComputedStyle(node).backgroundColor,
      });
      if (!blob) throw new Error('capture failed');

      const file = new File([blob], 'theo-dong-lich-su-ket-qua.png', {
        type: 'image/png',
      });
      const text = `Tôi đạt ${stats.score} điểm trong Theo Dòng Lịch Sử với ${stats.correctCount} sự kiện đúng. Bạn có thể vượt qua không?`;

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: 'Theo Dòng Lịch Sử',
          text,
        });
        setShareMessage('Đã mở chia sẻ');
        return;
      }

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = file.name;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setShareMessage('Đã tải ảnh kết quả — hãy đính kèm khi chia sẻ');
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      gameLogger.warn('Unable to share the result image', error);
      setShareMessage('Không thể chia sẻ trên trình duyệt này');
    } finally {
      setIsSharing(false);
    }
  };

  const heading = isMenu
    ? 'Theo Dòng Lịch Sử'
    : isGameOver
      ? 'Dòng thời gian cuối cùng'
      : 'Đặt sự kiện';
  const endedByMistake = stats.correctCount < stats.totalEvents;
  const resultItems = [
    { label: 'Điểm cao nhất', value: highScore },
    { label: 'Lượt đã chơi', value: stats.totalEvents },
  ];
  const describePosition = (position: number) => {
    const before = timeline[position - 1];
    const after = timeline[position];
    const label = (event: (typeof timeline)[number]) =>
      `${event.title} (${formatYear(event.year)})`;

    if (before && after) return `Giữa ${label(before)} và ${label(after)}`;
    if (before) return `Sau ${label(before)}`;
    if (after) return `Trước ${label(after)}`;
    return 'Trên dòng thời gian';
  };

  const menuCard = (
    <article className="card border-base-300 bg-base-100 h-full w-full overflow-hidden border">
      <div className="card-body min-h-0 gap-4 overflow-y-auto p-5">
        <BrandMark size={44} decorative />
        <div>
          <h2 className="card-title font-display text-xl">Sẵn sàng chưa?</h2>
          <p className="text-base-content/70 mt-2 text-sm leading-6">
            Xếp từng sự kiện vào đúng khoảng thời gian. Mỗi sự kiện đúng là một
            điểm; một sai lầm kết thúc ván chơi.
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <button type="button" onClick={startGame} className="btn btn-primary">
            Bắt đầu chơi
          </button>
          <button
            type="button"
            onClick={() => setBrowseOpen(true)}
            className="btn btn-outline"
          >
            Xem dòng thời gian
          </button>
          <button
            type="button"
            onClick={() => setSetupDismissed(false)}
            className="btn btn-ghost btn-sm"
          >
            Xem hướng dẫn
          </button>
        </div>
      </div>
    </article>
  );

  const gameOverCard = (
    <article className="card border-primary/30 bg-base-100 h-full w-full overflow-hidden border">
      <div className="card-body min-h-0 gap-4 overflow-y-auto p-5">
        <p className="text-base-content/65 text-xs font-semibold tracking-wide uppercase">
          Ván chơi kết thúc
        </p>
        <div>
          <h2 className="font-display text-4xl font-bold tabular-nums">
            {stats.score} điểm
          </h2>
          <p className="text-base-content/70 mt-2 text-sm leading-6">
            {endedByMistake
              ? 'Một sai lầm đã kết thúc chuỗi sự kiện của bạn.'
              : 'Bạn đã hoàn thành toàn bộ dòng lịch sử.'}
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <button
            type="button"
            onClick={() => setResultDismissed(false)}
            className="btn btn-primary"
          >
            Xem kết quả
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="btn btn-outline"
          >
            Chơi lại
          </button>
        </div>
      </div>
    </article>
  );

  return (
    <>
      <main
        aria-hidden={modalOpen || undefined}
        inert={modalOpen}
        className="bg-base-100 min-h-full px-4 py-5 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-hidden"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 lg:min-h-0 lg:flex-1">
          <header className="flex items-center justify-between gap-3">
            <h1 className="font-display text-xl font-bold">{heading}</h1>
            <div className="flex items-center gap-2">
              {isMenu && (
                <>
                  <button
                    type="button"
                    onClick={() => setSetupDismissed(false)}
                    className="btn btn-ghost btn-sm"
                  >
                    Hướng dẫn
                  </button>
                  <button
                    type="button"
                    onClick={startGame}
                    className="btn btn-primary btn-sm"
                  >
                    Bắt đầu
                  </button>
                </>
              )}
              {isRoundActive && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-ghost btn-sm"
                >
                  Thoát ván chơi
                </button>
              )}
              {isGameOver && (
                <>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="btn btn-outline btn-sm"
                  >
                    Chơi lại
                  </button>
                  <button
                    type="button"
                    onClick={() => setResultDismissed(false)}
                    className="btn btn-primary btn-sm"
                  >
                    Kết quả
                  </button>
                </>
              )}
            </div>
          </header>

          <div className="border-base-300 flex flex-wrap items-center justify-between gap-2 border-y py-2 text-xs">
            {isMenu ? (
              <>
                <span className="text-base-content/65">
                  {Math.max(0, VIETNAM_EVENTS.length - 2)} lượt tối đa
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  1 sự kiện = 1 điểm
                </span>
                <span className="text-base-content/65 font-mono tabular-nums">
                  Kỷ lục: {highScore}
                </span>
              </>
            ) : (
              <>
                <span className="text-base-content/65">Lượt {totalRounds}</span>
                <span className="font-mono font-semibold tabular-nums">
                  Điểm: {stats.score}
                </span>
                <span className="text-base-content/65 font-mono tabular-nums">
                  Kỷ lục: {highScore}
                </span>
                {stats.currentStreak > 1 && (
                  <span className="text-success font-mono font-semibold tabular-nums">
                    Chuỗi {stats.currentStreak}
                  </span>
                )}
              </>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:min-h-0 lg:flex-1 lg:flex-row lg:items-stretch lg:gap-0">
            <div className="lg:border-base-300 contents lg:flex lg:min-h-0 lg:w-[380px] lg:flex-none lg:flex-col lg:gap-3 lg:border-r lg:pr-5">
              <div className="order-1 lg:order-none lg:min-h-0 lg:flex-1">
                {currentCard ? (
                  <Card
                    event={currentCard}
                    showYear={Boolean(mistakeResult)}
                    wikiUrl={mistakeResult ? currentCard.wiki : undefined}
                  />
                ) : isMenu ? (
                  menuCard
                ) : (
                  gameOverCard
                )}
              </div>
            </div>

            <div className="order-2 lg:order-none lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:pl-5">
              <Timeline
                events={visibleTimeline}
                currentCard={currentCard}
                phase={timelinePhase}
                lastResult={mistakeResult}
                lastCorrectSlug={lastCorrectSlug}
                onPlace={handlePlace}
              />
            </div>
          </div>
        </div>
      </main>

      {showSetup && (
        <SetupModal
          onStart={startGame}
          onBrowse={() => setBrowseOpen(true)}
          onClose={() => setSetupDismissed(true)}
        />
      )}

      {browseOpen && <BrowseModal onClose={() => setBrowseOpen(false)} />}

      {showResult && (
        <Modal
          title="Kết quả"
          onClose={() => setResultDismissed(true)}
          bodyClassName="overflow-y-auto"
        >
          <div className="flex flex-col gap-5 p-5">
            <div
              ref={shareRef}
              className="bg-base-100 flex w-full flex-col items-center gap-5 p-2 text-center"
            >
              <div>
                <h2 className="font-display text-4xl font-bold tabular-nums">
                  {stats.score} điểm
                </h2>
                <p className="text-base-content/65 mt-2 text-sm leading-6">
                  {endedByMistake
                    ? 'Một sai lầm đã kết thúc ván chơi.'
                    : 'Bạn đã hoàn thành toàn bộ dòng lịch sử.'}
                </p>
                {isNewHighScore && (
                  <p className="text-success mt-2 text-sm font-semibold">
                    Kỷ lục mới trên thiết bị này
                  </p>
                )}
              </div>

              <dl className="border-base-300 grid w-full grid-cols-2 border-y py-4">
                {resultItems.map((item) => (
                  <div key={item.label} className="px-3 py-2">
                    <dt className="text-base-content/65 text-xs">
                      {item.label}
                    </dt>
                    <dd className="m-0 mt-1 font-mono text-2xl font-semibold tabular-nums">
                      {item.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {lastResult && !lastResult.correct && (
              <section className="rounded-box border-error/20 bg-error/10 px-4 py-3 text-left">
                <h3 className="text-error text-sm font-semibold">
                  Sự kiện vừa đặt sai
                </h3>
                <p className="mt-1 text-sm font-medium">
                  {lastResult.event.title}
                </p>
                <p className="text-base-content/70 mt-1 text-xs leading-5">
                  Năm đúng:{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {formatYear(lastResult.event.year)}
                  </span>
                </p>
                <dl className="mt-3 flex flex-col gap-2 text-xs leading-5">
                  <div>
                    <dt className="text-error font-semibold">
                      Bạn chọn vị trí {lastResult.playerIndex + 1}
                    </dt>
                    <dd className="text-base-content/70 m-0">
                      {describePosition(lastResult.playerIndex)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-success font-semibold">
                      Vị trí đúng {lastResult.correctIndex + 1}
                    </dt>
                    <dd className="text-base-content/70 m-0">
                      {describePosition(lastResult.correctIndex)}
                    </dd>
                  </div>
                </dl>
              </section>
            )}

            <div className="flex w-full flex-col gap-3">
              <button
                type="button"
                onClick={handleShare}
                disabled={isSharing}
                className="btn btn-primary btn-lg w-full"
              >
                {isSharing ? 'Đang tạo ảnh…' : 'Chia sẻ kết quả'}
              </button>
              {shareMessage && (
                <p className="text-base-content/65 text-xs" role="status">
                  {shareMessage}
                </p>
              )}
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="btn btn-outline"
                >
                  Chơi lại
                </button>
                <button
                  type="button"
                  onClick={() => setResultDismissed(true)}
                  className="btn btn-outline"
                >
                  Xem dòng đã xếp
                </button>
              </div>
              <div className="flex items-center justify-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => setBrowseOpen(true)}
                  className="link link-primary font-semibold"
                >
                  Tra cứu toàn bộ dữ liệu
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="link text-base-content/65"
                >
                  Về màn bắt đầu
                </button>
              </div>
            </div>
          </div>
        </Modal>
      )}
    </>
  );
};

GameScreen.displayName = 'GameScreen';
