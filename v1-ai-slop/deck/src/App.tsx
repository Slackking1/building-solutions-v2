import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Maximize2, StickyNote } from 'lucide-react';
import { SLIDES } from './data/slides';
import { PresenterOverlay } from './components/PresenterOverlay';
import { Slide01Opener } from './slides/Slide01Opener';
import { Slide02WhyThatWorked } from './slides/Slide02WhyThatWorked';
import { Slide03RealSystems } from './slides/Slide03RealSystems';
import { Slide04InsideShowcase } from './slides/Slide04InsideShowcase';
import { Slide05FeedbackLoop } from './slides/Slide05FeedbackLoop';
import { Slide06OutOfChatbox } from './slides/Slide06OutOfChatbox';
import { Slide07TriggerWords } from './slides/Slide07TriggerWords';
import { Slide08Toolkit } from './slides/Slide08Toolkit';
import { Slide09ThinkInSystems } from './slides/Slide09ThinkInSystems';
import { Slide10ScanAndBuild } from './slides/Slide10ScanAndBuild';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const TALK_DURATION_SEC = 15 * 60; // 15:00

function getInitialSlideIndex(): number {
  const hash = window.location.hash.replace('#', '');
  const parsed = Number.parseInt(hash, 10);
  if (Number.isFinite(parsed) && parsed >= 1 && parsed <= SLIDES.length) {
    return parsed - 1;
  }
  return 0;
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(getInitialSlideIndex);
  const [direction, setDirection] = useState<number>(1);
  const [replaySignal, setReplaySignal] = useState<number>(0);
  const [showPresenter, setShowPresenter] = useState<boolean>(false);
  const [remainingSec, setRemainingSec] = useState<number>(TALK_DURATION_SEC);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(() =>
    Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
  );

  // Sync URL hash for direct deep-linking (e.g. #7, #10)
  useEffect(() => {
    const targetHash = `#${slideIndex + 1}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [slideIndex]);

  // Responsive exact 16:9 stage scaling (pixel-perfect at 1920x1080 and 1280x720, zero overflow)
  useEffect(() => {
    const updateScale = () => {
      setScale(
        Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
      );
    };
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  // 15:00 Presenter countdown timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSec((prev) => prev - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const goNext = useCallback(() => {
    setSlideIndex((prev) => {
      if (prev >= SLIDES.length - 1) return prev;
      setDirection(1);
      return prev + 1;
    });
  }, []);

  const goPrev = useCallback(() => {
    setSlideIndex((prev) => {
      if (prev <= 0) return prev;
      setDirection(-1);
      return prev - 1;
    });
  }, []);

  const jumpTo = useCallback((target: number) => {
    if (target < 0 || target >= SLIDES.length) return;
    setSlideIndex((prev) => {
      setDirection(target >= prev ? 1 : -1);
      return target;
    });
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Keyboard navigation & presenter controls
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          e.preventDefault();
          goNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          e.preventDefault();
          goPrev();
          break;
        case 'Home':
          e.preventDefault();
          jumpTo(0);
          break;
        case 'End':
          e.preventDefault();
          jumpTo(SLIDES.length - 1);
          break;
        case 'f':
        case 'F':
          e.preventDefault();
          toggleFullscreen();
          break;
        case 'r':
        case 'R':
          e.preventDefault();
          setReplaySignal((n) => n + 1);
          break;
        case 'n':
        case 'N':
          e.preventDefault();
          setShowPresenter((v) => !v);
          break;
        case 'Escape':
          if (showPresenter) {
            e.preventDefault();
            setShowPresenter(false);
          }
          break;
        default: {
          if (/^[1-9]$/.test(e.key)) {
            e.preventDefault();
            jumpTo(Number.parseInt(e.key, 10) - 1);
          } else if (e.key === '0') {
            e.preventDefault();
            jumpTo(9);
          }
          break;
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, jumpTo, toggleFullscreen, showPresenter]);

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return <Slide01Opener replaySignal={replaySignal} />;
      case 1:
        return <Slide02WhyThatWorked />;
      case 2:
        return <Slide03RealSystems />;
      case 3:
        return <Slide04InsideShowcase replaySignal={replaySignal} />;
      case 4:
        return <Slide05FeedbackLoop replaySignal={replaySignal} />;
      case 5:
        return <Slide06OutOfChatbox />;
      case 6:
        return <Slide07TriggerWords />;
      case 7:
        return <Slide08Toolkit />;
      case 8:
        return <Slide09ThinkInSystems />;
      case 9:
        return <Slide10ScanAndBuild />;
      default:
        return <Slide01Opener replaySignal={replaySignal} />;
    }
  };

  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;

  return (
    <main className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#0E0E0C]">
      {/* Exact 1920x1080 architectural keynote stage scaled smoothly to fit any 16:9 viewport */}
      <div
        className="relative shrink-0 overflow-hidden bg-[#0E0E0C]"
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={slideIndex}
            initial={{ opacity: 0, x: direction * 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -18 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full"
          >
            {renderSlide()}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Every V1 slide carries this label: V1 is published only as an example of AI slop. */}
      <p
        role="note"
        className="fixed inset-x-0 top-0 z-50 bg-[#EF4444] px-4 py-2 text-center font-mono text-[13px] leading-snug text-white"
      >
        <strong>AI SLOP EXAMPLE</strong> · Version 1 was generated by AI from one prompt and left as is, on purpose. Read it as an example of AI slop, not as advice.
      </p>

      {/* Whisper-quiet 2px deck progress hairline along bottom viewport edge */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[2px] bg-[#F7F6F1]/8">
        <div
          className="h-full bg-[#FFDE2E]/75 transition-[width] duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Hover-only whisper navigation pill (invisible on stage unless cursor moves to bottom-right) */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-[#F7F6F1]/12 bg-[#0E0E0C]/85 px-2.5 py-1.5 opacity-0 backdrop-blur-md transition-opacity duration-200 hover:opacity-100">
        <button
          type="button"
          onClick={goPrev}
          disabled={slideIndex === 0}
          className="rounded-full p-1 text-[#9E9C8E] transition hover:text-[#F7F6F1] disabled:opacity-30"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-1.5 font-mono text-[11px] font-semibold text-[#F7F6F1]/80">
          {String(slideIndex + 1).padStart(2, '0')} / {SLIDES.length}
        </span>
        <button
          type="button"
          onClick={goNext}
          disabled={slideIndex === SLIDES.length - 1}
          className="rounded-full p-1 text-[#9E9C8E] transition hover:text-[#F7F6F1] disabled:opacity-30"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="mx-1 h-3.5 w-px bg-[#F7F6F1]/15" />
        <button
          type="button"
          onClick={() => setShowPresenter((v) => !v)}
          className={`rounded-full p-1 transition ${
            showPresenter ? 'text-[#FFDE2E]' : 'text-[#9E9C8E] hover:text-[#F7F6F1]'
          }`}
          aria-label="Toggle presenter notes (N)"
          title="Presenter Notes & Timer (N)"
        >
          <StickyNote className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="rounded-full p-1 text-[#9E9C8E] transition hover:text-[#F7F6F1]"
          aria-label="Toggle fullscreen (F)"
          title="Fullscreen (F)"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Hidden-by-default Presenter Overlay (press N) */}
      <PresenterOverlay
        visible={showPresenter}
        onClose={() => setShowPresenter(false)}
        currentSlideIndex={slideIndex}
        onJumpToSlide={jumpTo}
        remainingSec={remainingSec}
        timerRunning={timerRunning}
        onToggleTimer={() => setTimerRunning((r) => !r)}
        onResetTimer={() => {
          setTimerRunning(false);
          setRemainingSec(TALK_DURATION_SEC);
        }}
      />
    </main>
  );
}
