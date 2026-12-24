import { toBlob } from 'html-to-image';
import { AnimatePresence, motion } from 'motion/react';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { BrandMark } from '@/components/BrandMark';
import { Modal } from '@/components/Modal';
import { useI18n } from '@/i18n';
import { createLogger } from '@/lib/logger';
import { VIETNAM_EVENTS } from '../../data/constants';
import { formatYear, getInitialEvents } from '../../engine';
import { useGameStore } from '../../store';
import { Card } from '../components/Card';
import { Timeline } from '../components/Timeline';
import { BrowseModal } from '../modals/BrowseModal';
import { SetupModal } from '../modals/SetupModal';

const gameLogger = createLogger('game');
const ease = [0.22, 1, 0.36, 1] as const;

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
  const { language, t } = useI18n();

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
      const text = t('game.shareText', {
        score: stats.score,
        count: stats.correctCount,
      });

      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: t('common.appName'),
          text,
        });
        setShareMessage(t('game.shareOpened'));
        return;
      }

      const url = URL.createObjectURL(blob);
      const anchor = document.createElement('a');
      anchor.href = url;
      anchor.download = file.name;
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setShareMessage(t('game.shareDownloaded'));
    } catch (error) {
      if (error instanceof Error && error.name === 'AbortError') return;
      gameLogger.warn('Unable to share the result image', error);
      setShareMessage(t('game.shareUnsupported'));
    } finally {
      setIsSharing(false);
    }
  };

  const heading = isMenu
    ? t('common.appName')
    : isGameOver
      ? t('game.finalTimeline')
      : t('game.placeEvent');
  const endedByMistake = stats.correctCount < stats.totalEvents;
  const resultItems = [
    { label: t('game.highestScore'), value: highScore },
    { label: t('game.roundsPlayed'), value: stats.totalEvents },
  ];
  const describePosition = (position: number) => {
    const before = timeline[position - 1];
    const after = timeline[position];
    const label = (event: (typeof timeline)[number]) =>
      `${event.title} (${formatYear(event.year, language)})`;

    if (before && after) {
      return t('game.positionBetween', {
        before: label(before),
        after: label(after),
      });
    }
    if (before) return t('game.positionAfter', { event: label(before) });
    if (after) return t('game.positionBefore', { event: label(after) });
    return t('game.positionTimeline');
  };

  const menuCard = (
    <article className="card border-base-300 bg-base-100 h-full w-full overflow-hidden border">
      <div className="card-body min-h-0 gap-4 overflow-y-auto p-5">
        <BrandMark size={44} decorative />
        <div>
          <h2 className="card-title font-display text-xl">{t('game.ready')}</h2>
          <p className="text-base-content/70 mt-2 text-sm leading-6">
            {t('game.readyBody')}
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <button type="button" onClick={startGame} className="btn btn-primary">
            {t('game.startGame')}
          </button>
          <button
            type="button"
            onClick={() => setBrowseOpen(true)}
            className="btn btn-outline"
          >
            {t('game.viewTimeline')}
          </button>
          <button
            type="button"
            onClick={() => setSetupDismissed(false)}
            className="btn btn-ghost btn-sm"
          >
            {t('game.viewInstructions')}
          </button>
        </div>
      </div>
    </article>
  );

  const gameOverCard = (
    <article className="card border-primary/30 bg-base-100 h-full w-full overflow-hidden border">
      <div className="card-body min-h-0 gap-4 overflow-y-auto p-5">
        <p className="text-base-content/65 text-xs font-semibold tracking-wide uppercase">
          {t('game.gameOver')}
        </p>
        <div>
          <h2 className="font-display text-4xl font-bold tabular-nums">
            {t('game.points', { score: stats.score })}
          </h2>
          <p className="text-base-content/70 mt-2 text-sm leading-6">
            {endedByMistake
              ? t('game.endedByMistakeCard')
              : t('game.completedHistory')}
          </p>
        </div>
        <div className="mt-auto flex flex-col gap-2 pt-3">
          <button
            type="button"
            onClick={() => setResultDismissed(false)}
            className="btn btn-primary"
          >
            {t('game.result')}
          </button>
          <button
            type="button"
            onClick={handleRestart}
            className="btn btn-outline"
          >
            {t('game.playAgain')}
          </button>
        </div>
      </div>
    </article>
  );

  const cardKey = currentCard
    ? currentCard.slug
    : isMenu
      ? 'menu-card'
      : 'game-over-card';

  return (
    <>
      <main
        aria-hidden={modalOpen || undefined}
        inert={modalOpen}
        className="bg-base-100 min-h-full px-4 py-5 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:overflow-hidden"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 lg:min-h-0 lg:flex-1">
          <header className="flex items-center justify-between gap-3">
            <motion.h1
              key={heading}
              className="font-display text-xl font-bold"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease }}
            >
              {heading}
            </motion.h1>
            <div className="flex items-center gap-2">
              {isMenu && (
                <>
                  <button
                    type="button"
                    onClick={() => setSetupDismissed(false)}
                    className="btn btn-ghost btn-sm"
                  >
                    {t('game.instructions')}
                  </button>
                  <button
                    type="button"
                    onClick={startGame}
                    className="btn btn-primary btn-sm"
                  >
                    {t('game.start')}
                  </button>
                </>
              )}
              {isRoundActive && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="btn btn-ghost btn-sm"
                >
                  {t('game.exitGame')}
                </button>
              )}
              {isGameOver && (
                <>
                  <button
                    type="button"
                    onClick={handleRestart}
                    className="btn btn-outline btn-sm"
                  >
                    {t('game.playAgain')}
                  </button>
                  <button
                    type="button"
                    onClick={() => setResultDismissed(false)}
                    className="btn btn-primary btn-sm"
                  >
                    {t('game.result')}
                  </button>
                </>
              )}
            </div>
          </header>

          <div className="border-base-300 flex flex-wrap items-center justify-between gap-2 border-y py-2 text-xs">
            {isMenu ? (
              <>
                <span className="text-base-content/65">
                  {t('game.maxTurns', {
                    count: Math.max(0, VIETNAM_EVENTS.length - 2),
                  })}
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  {t('game.scoreRule')}
                </span>
                <span className="text-base-content/65 font-mono tabular-nums">
                  {t('game.highScore', { score: highScore })}
                </span>
              </>
            ) : (
              <>
                <span className="text-base-content/65">
                  {t('game.turn', { count: totalRounds })}
                </span>
                <span className="font-mono font-semibold tabular-nums">
                  {t('game.score', { score: stats.score })}
                </span>
                <span className="text-base-content/65 font-mono tabular-nums">
                  {t('game.highScore', { score: highScore })}
                </span>
                {stats.currentStreak > 1 && (
                  <motion.span
                    key={stats.currentStreak}
                    className="text-success font-mono font-semibold tabular-nums"
                    initial={{ scale: 1.25, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 24 }}
                  >
                    {t('game.streak', { count: stats.currentStreak })}
                  </motion.span>
                )}
              </>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:min-h-0 lg:flex-1 lg:flex-row lg:items-stretch lg:gap-0">
            <div className="lg:border-base-300 contents lg:flex lg:min-h-0 lg:w-[380px] lg:flex-none lg:flex-col lg:gap-3 lg:border-r lg:pr-5">
              <div className="order-1 lg:order-none lg:min-h-0 lg:flex-1">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={cardKey}
                    className="h-full min-h-0"
                    initial={{ opacity: 0, x: -22, scale: 0.985 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 18, scale: 0.985 }}
                    transition={{ duration: 0.24, ease }}
                  >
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
                  </motion.div>
                </AnimatePresence>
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
          title={t('game.result')}
          onClose={() => setResultDismissed(true)}
          bodyClassName="overflow-y-auto"
        >
          <div className="flex flex-col gap-5 p-5">
            <div
              ref={shareRef}
              className="bg-base-100 flex w-full flex-col items-center gap-5 p-2 text-center"
            >
              <div>
                <motion.h2
                  key={stats.score}
                  className="font-display text-4xl font-bold tabular-nums"
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                >
                  {t('game.points', { score: stats.score })}
                </motion.h2>
                <p className="text-base-content/65 mt-2 text-sm leading-6">
                  {endedByMistake
                    ? t('game.endedByMistakeResult')
                    : t('game.completedHistory')}
                </p>
                {isNewHighScore && (
                  <motion.p
                    className="text-success mt-2 text-sm font-semibold"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.12, duration: 0.25 }}
                  >
                    {t('game.newRecord')}
                  </motion.p>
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
              <motion.section
                className="rounded-box border-error/20 bg-error/10 px-4 py-3 text-left"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.08, ease }}
              >
                <h3 className="text-error text-sm font-semibold">
                  {t('game.wrongEvent')}
                </h3>
                <p className="mt-1 text-sm font-medium">
                  {lastResult.event.title}
                </p>
                <p className="text-base-content/70 mt-1 text-xs leading-5">
                  {t('game.correctYear')}{' '}
                  <span className="font-mono font-semibold tabular-nums">
                    {formatYear(lastResult.event.year, language)}
                  </span>
                </p>
                <dl className="mt-3 flex flex-col gap-2 text-xs leading-5">
                  <div>
                    <dt className="text-error font-semibold">
                      {t('game.chosenPosition', {
                        position: lastResult.playerIndex + 1,
                      })}
                    </dt>
                    <dd className="text-base-content/70 m-0">
                      {describePosition(lastResult.playerIndex)}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-success font-semibold">
                      {t('game.correctPosition', {
                        position: lastResult.correctIndex + 1,
                      })}
                    </dt>
                    <dd className="text-base-content/70 m-0">
                      {describePosition(lastResult.correctIndex)}
                    </dd>
                  </div>
                </dl>
              </motion.section>
            )}

            <div className="flex w-full flex-col gap-3">
              <motion.button
                type="button"
                onClick={handleShare}
                disabled={isSharing}
                className="btn btn-primary btn-lg w-full"
                whileTap={{ scale: 0.98 }}
              >
                {isSharing ? t('game.creatingImage') : t('game.shareResult')}
              </motion.button>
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
                  {t('game.playAgain')}
                </button>
                <button
                  type="button"
                  onClick={() => setResultDismissed(true)}
                  className="btn btn-outline"
                >
                  {t('game.viewArrangedTimeline')}
                </button>
              </div>
              <div className="flex items-center justify-center gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => setBrowseOpen(true)}
                  className="link link-primary font-semibold"
                >
                  {t('game.browseDataset')}
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="link text-base-content/65"
                >
                  {t('game.backToStart')}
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
