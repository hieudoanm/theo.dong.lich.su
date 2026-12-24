import { toBlob } from 'html-to-image';
import { AnimatePresence, motion } from 'motion/react';
import { FC, useEffect, useMemo, useRef, useState } from 'react';
import { useI18n } from '@/i18n';
import { createLogger } from '@/lib/logger';
import { VIETNAM_EVENTS } from '../../data/constants';
import { getInitialEvents } from '../../engine';
import { useGameStore } from '../../store';
import { Card } from '../components/Card';
import { GameOverCard } from '../components/GameOverCard';
import { MenuCard } from '../components/MenuCard';
import { Timeline } from '../components/Timeline';
import { BrowseModal } from '../modals/BrowseModal';
import { ResultModal } from '../modals/ResultModal';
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
    maxRounds,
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
  const { t } = useI18n();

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
                    count: Math.max(0, VIETNAM_EVENTS.length - 1),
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
                <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <span className="text-base-content/65">
                    {t('game.turn', { count: totalRounds })}
                  </span>
                  <span aria-hidden="true" className="text-base-content/30">
                    ·
                  </span>
                  <span className="text-base-content/65 font-mono tabular-nums">
                    {t('game.progress', {
                      count: stats.correctCount,
                      total: maxRounds,
                    })}
                  </span>
                  <span aria-hidden="true" className="text-base-content/30">
                    ·
                  </span>
                  <span className="font-mono font-semibold tabular-nums">
                    {t('game.score', { score: stats.score })}
                  </span>
                  <span aria-hidden="true" className="text-base-content/30">
                    ·
                  </span>
                  <span className="text-base-content/65 font-mono tabular-nums">
                    {t('game.highScore', { score: highScore })}
                  </span>
                  {stats.currentStreak > 1 && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-base-content/30"
                      >
                        ·
                      </span>
                      <motion.span
                        key={stats.currentStreak}
                        className="text-success font-mono font-semibold tabular-nums"
                        initial={{ scale: 1.25, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 500,
                          damping: 24,
                        }}
                      >
                        {t('game.streak', { count: stats.currentStreak })}
                      </motion.span>
                    </>
                  )}
                </span>
                <span className="text-base-content/45 ml-auto hidden font-mono tabular-nums sm:inline">
                  {t('game.keyboardHint')}
                </span>
              </>
            )}
          </div>

          {!isMenu && maxRounds > 0 && (
            <div
              className="bg-base-300 h-1 w-full overflow-hidden rounded-full"
              role="progressbar"
              aria-valuemin={0}
              aria-valuemax={maxRounds}
              aria-valuenow={Math.min(stats.correctCount, maxRounds)}
              aria-label={t('game.progress', {
                count: stats.correctCount,
                total: maxRounds,
              })}
            >
              <motion.div
                className="bg-primary h-full rounded-full"
                initial={false}
                animate={{
                  width: `${Math.min(100, (stats.correctCount / maxRounds) * 100)}%`,
                }}
                transition={{ duration: 0.4, ease }}
              />
            </div>
          )}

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
                      <MenuCard
                        onStart={startGame}
                        onBrowse={() => setBrowseOpen(true)}
                        onShowInstructions={() => setSetupDismissed(false)}
                      />
                    ) : (
                      <GameOverCard
                        stats={stats}
                        endedByMistake={endedByMistake}
                        onShowResult={() => setResultDismissed(false)}
                        onRestart={handleRestart}
                      />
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
        <ResultModal
          stats={stats}
          highScore={highScore}
          isNewHighScore={isNewHighScore}
          endedByMistake={endedByMistake}
          lastResult={lastResult}
          timeline={timeline}
          shareRef={shareRef}
          isSharing={isSharing}
          shareMessage={shareMessage}
          onClose={() => setResultDismissed(true)}
          onShare={handleShare}
          onRestart={handleRestart}
          onViewTimeline={() => setResultDismissed(true)}
          onBrowse={() => setBrowseOpen(true)}
          onReset={handleReset}
        />
      )}
    </>
  );
};

GameScreen.displayName = 'GameScreen';
