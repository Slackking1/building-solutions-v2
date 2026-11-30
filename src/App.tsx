import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, StickyNote } from 'lucide-react';
import { SLIDES } from './data/slides';
import { PresenterOverlay } from './components/PresenterOverlay';
import { SlideErrorBoundary } from './components/SlideErrorBoundary';
import { Slide01Title } from './slides/Slide01Title';
import { Slide02V1Portal, V1_ORIGIN_URL } from './slides/Slide02V1Portal';
import { Slide03ContextRot, type ContextRotState, type TeamScale } from './slides/Slide03ContextRot';
import { Slide04Portfolio } from './slides/Slide04Portfolio';
import { Slide05StackChoice } from './slides/Slide05StackChoice';
import { Slide06Determinism } from './slides/Slide06Determinism';
import { Slide04TwoVocabularies } from './slides/Slide04TwoVocabularies';
import { Slide05FeedbackLoop, type LoopMode } from './slides/Slide05FeedbackLoop';
import { Slide09LiveSlopDemo } from './slides/Slide09LiveSlopDemo';
import { Slide10TomorrowMorning } from './slides/Slide10TomorrowMorning';
import { Slide11Close } from './slides/Slide11Close';

const STAGE_WIDTH = 1920;
const STAGE_HEIGHT = 1080;
const TALK_DURATION_SEC = 15 * 60;

const INITIAL_CONTEXT_ROT: ContextRotState = {
  mode: 'single',
  fillPct: 72,
  teamScale: 15,
};

const CONTEXT_STEPS = [10, 35, 72, 94];

const NEXT_TEAM_SCALE: Record<TeamScale, TeamScale> = {
  5: 15,
  15: 40,
  40: 5,
};

const NEXT_LOOP_MODE: Record<LoopMode, LoopMode> = {
  prompt: 'context',
  context: 'feedback',
  feedback: 'prompt',
};

function readHashIndex(): number {
  const raw = window.location.hash.replace('#', '');
  const n = Number.parseInt(raw, 10);
  if (Number.isFinite(n) && n >= 1 && n <= SLIDES.length) return n - 1;
  return 0;
}

export default function App() {
  const [slideIndex, setSlideIndex] = useState<number>(readHashIndex);
  const [contextRot, setContextRot] = useState<ContextRotState>(INITIAL_CONTEXT_ROT);
  const [zoomedPortfolioId, setZoomedPortfolioId] = useState<string | null>(null);
  const [loopMode, setLoopMode] = useState<LoopMode>('prompt');
  const [cutSlopFallback, setCutSlopFallback] = useState<boolean>(false);
  const [showPresenter, setShowPresenter] = useState<boolean>(false);
  const [remainingSec, setRemainingSec] = useState<number>(TALK_DURATION_SEC);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(() =>
    Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
  );

  // Sync URL hash (#1 .. #11)
  useEffect(() => {
    const targetHash = `#${slideIndex + 1}`;
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
    if (slideIndex !== 3 && zoomedPortfolioId !== null) {
      setZoomedPortfolioId(null);
    }
  }, [slideIndex, zoomedPortfolioId]);

  // Exact 16:9 stage scaling — zero overflow at 1920x1080 and 1280x720
  useEffect(() => {
    const onResize = () => {
      setScale(
        Math.min(window.innerWidth / STAGE_WIDTH, window.innerHeight / STAGE_HEIGHT)
      );
    };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // 15:00 presenter timer
  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setRemainingSec((s) => s - 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const goNext = useCallback(() => {
    setSlideIndex((i) => Math.min(SLIDES.length - 1, i + 1));
  }, []);

  const goPrev = useCallback(() => {
    setSlideIndex((i) => Math.max(0, i - 1));
  }, []);

  const jumpTo = useCallback((idx: number) => {
    if (idx >= 0 && idx < SLIDES.length) setSlideIndex(idx);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  // Stage keyboard controls — NEVER intercept Cmd/Ctrl shortcuts (e.g. Cmd+Shift+K)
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

      // Slide 9 Wi-Fi safety net: Shift+D toggles local "Cut Slop", Shift+R resets
      if (e.shiftKey && e.key.toLowerCase() === 'd' && slideIndex === 8) {
        e.preventDefault();
        setCutSlopFallback((v) => !v);
        return;
      }
      if (e.shiftKey && e.key.toLowerCase() === 'r' && slideIndex === 8) {
        e.preventDefault();
        setCutSlopFallback(false);
        return;
      }

      if (e.shiftKey) return;

      // Slide-specific interactive hotkeys
      if (slideIndex === 1 && e.key.toLowerCase() === 'v') {
        e.preventDefault();
        window.open(V1_ORIGIN_URL, '_blank', 'noopener,noreferrer');
        return;
      }

      if (slideIndex === 2) {
        const lower = e.key.toLowerCase();
        if (lower === 'm') {
          e.preventDefault();
          setContextRot((s) => ({
            ...s,
            mode: s.mode === 'single' ? 'subagents' : 'single',
          }));
          return;
        }
        if (lower === 't') {
          e.preventDefault();
          setContextRot((s) => ({
            ...s,
            mode: 'subagents',
            teamScale: s.mode === 'subagents' ? NEXT_TEAM_SCALE[s.teamScale] : s.teamScale,
          }));
          return;
        }
        if (lower === 'a') {
          e.preventDefault();
          setContextRot((s) => {
            const nextStep =
              CONTEXT_STEPS.find((step) => step > s.fillPct + 2) ?? CONTEXT_STEPS[0];
            return { ...s, mode: 'single', fillPct: nextStep };
          });
          return;
        }
        if (lower === 's') {
          e.preventDefault();
          setContextRot((s) => ({ ...s, mode: 'single', fillPct: 75 }));
          return;
        }
        if (lower === 'c') {
          e.preventDefault();
          setContextRot((s) => ({ ...s, mode: 'single', fillPct: 30 }));
          return;
        }
      }

      if (slideIndex === 7 && e.key.toLowerCase() === 'l') {
        e.preventDefault();
        setLoopMode((m) => NEXT_LOOP_MODE[m]);
        return;
      }

      switch (e.key) {
        case 'ArrowRight':
        case 'PageDown':
        case ' ':
          if (zoomedPortfolioId) return;
          e.preventDefault();
          goNext();
          break;
        case 'ArrowLeft':
        case 'PageUp':
          if (zoomedPortfolioId) return;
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
        case 'n':
        case 'N':
          e.preventDefault();
          setShowPresenter((v) => !v);
          break;
        case 'Escape':
          if (zoomedPortfolioId) {
            e.preventDefault();
            setZoomedPortfolioId(null);
          } else if (showPresenter) {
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
          } else if (e.key === '-') {
            e.preventDefault();
            jumpTo(10);
          }
          break;
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, jumpTo, toggleFullscreen, showPresenter, slideIndex, zoomedPortfolioId]);

  const renderSlide = () => {
    switch (slideIndex) {
      case 0:
        return <Slide01Title />;
      case 1:
        return <Slide02V1Portal />;
      case 2:
        return (
          <Slide03ContextRot
            state={contextRot}
            onSetMode={(mode) => setContextRot((s) => ({ ...s, mode }))}
            onSetFill={(fillPct) => setContextRot((s) => ({ ...s, fillPct }))}
            onSetTeamScale={(teamScale) =>
              setContextRot((s) => ({ ...s, mode: 'subagents', teamScale }))
            }
          />
        );
      case 3:
        return (
          <Slide04Portfolio
            zoomedId={zoomedPortfolioId}
            onZoom={setZoomedPortfolioId}
          />
        );
      case 4:
        return <Slide05StackChoice />;
      case 5:
        return <Slide06Determinism />;
      case 6:
        return <Slide04TwoVocabularies />;
      case 7:
        return (
          <Slide05FeedbackLoop
            loopMode={loopMode}
            onToggleMode={() => setLoopMode((m) => NEXT_LOOP_MODE[m])}
            onSetMode={setLoopMode}
          />
        );
      case 8:
        return (
          <SlideErrorBoundary onFallback={() => setCutSlopFallback(true)}>
            <Slide09LiveSlopDemo
              cutSlopFallback={cutSlopFallback}
              onToggleFallback={() => setCutSlopFallback((v) => !v)}
            />
          </SlideErrorBoundary>
        );
      case 9:
        return <Slide10TomorrowMorning />;
      case 10:
        return <Slide11Close />;
      default:
        return <Slide01Title />;
    }
  };

  const progressPct = ((slideIndex + 1) / SLIDES.length) * 100;

  return (
    <main className="relative flex h-screen w-screen items-center justify-center overflow-hidden bg-[#0A0A09]">
      <div
        className="relative shrink-0 overflow-hidden bg-[#0A0A09]"
        style={{
          width: STAGE_WIDTH,
          height: STAGE_HEIGHT,
          transform: `scale(${scale})`,
          transformOrigin: 'center center',
        }}
      >
        {renderSlide()}
      </div>

      {/* Whisper-quiet 2px progress line */}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 h-[2px] bg-[#F5F4EF]/8">
        <div
          className="h-full bg-[#FFDE2E]/75 transition-[width] duration-200 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* Hover-only whisper controls */}
      <div className="fixed bottom-4 right-4 z-40 flex items-center gap-1.5 rounded-full border border-[#F5F4EF]/12 bg-[#0A0A09]/85 px-2.5 py-1.5 opacity-0 backdrop-blur-md transition-opacity duration-200 hover:opacity-100">
        <button
          type="button"
          onClick={goPrev}
          disabled={slideIndex === 0}
          className="rounded-full p-1 text-[#8F8D82] transition hover:text-[#F5F4EF] disabled:opacity-30"
          aria-label="Previous slide"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        <span className="px-1.5 font-mono text-[11px] font-semibold text-[#F5F4EF]/80">
          {String(slideIndex + 1).padStart(2, '0')} / {SLIDES.length}
        </span>
        <button
          type="button"
          onClick={goNext}
          disabled={slideIndex === SLIDES.length - 1}
          className="rounded-full p-1 text-[#8F8D82] transition hover:text-[#F5F4EF] disabled:opacity-30"
          aria-label="Next slide"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
        <div className="mx-1 h-3.5 w-px bg-[#F5F4EF]/15" />
        <button
          type="button"
          onClick={() => setShowPresenter((v) => !v)}
          className={`rounded-full p-1 transition ${
            showPresenter ? 'text-[#FFDE2E]' : 'text-[#8F8D82] hover:text-[#F5F4EF]'
          }`}
          aria-label="Toggle presenter overlay (N)"
          title="Presenter Notes & Timer (N)"
        >
          <StickyNote className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={toggleFullscreen}
          className="rounded-full p-1 text-[#8F8D82] transition hover:text-[#F5F4EF]"
          aria-label="Toggle fullscreen (F)"
          title="Fullscreen (F)"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>

      <PresenterOverlay
        visible={showPresenter}
        onClose={() => setShowPresenter(false)}
        slideIndex={slideIndex}
        onJump={jumpTo}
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
