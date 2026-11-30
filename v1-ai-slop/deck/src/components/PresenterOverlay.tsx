import { Play, Pause, RotateCcw, X, Clock, ArrowRight } from 'lucide-react';
import { SLIDES, type SlideMeta } from '../data/slides';

interface PresenterOverlayProps {
  visible: boolean;
  onClose: () => void;
  currentSlideIndex: number;
  onJumpToSlide: (index: number) => void;
  remainingSec: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
}

export function PresenterOverlay({
  visible,
  onClose,
  currentSlideIndex,
  onJumpToSlide,
  remainingSec,
  timerRunning,
  onToggleTimer,
  onResetTimer,
}: PresenterOverlayProps) {
  if (!visible) return null;

  const slide: SlideMeta = SLIDES[currentSlideIndex];
  const nextSlide: SlideMeta | undefined = SLIDES[currentSlideIndex + 1];

  const isOvertime = remainingSec < 0;
  const absSec = Math.abs(remainingSec);
  const mins = Math.floor(absSec / 60);
  const secs = absSec % 60;
  const formattedTime = `${isOvertime ? '-' : ''}${mins
    .toString()
    .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const timerColor = isOvertime || remainingSec <= 60
    ? 'text-[#EF4444]'
    : remainingSec <= 180
      ? 'text-[#FFDE2E]'
      : 'text-[#4ADE80]';

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#F7F6F1]/15 bg-[#0E0E0C]/95 text-[#F7F6F1] shadow-2xl backdrop-blur-xl"
      role="region"
      aria-label="Presenter Overlay"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 items-start gap-6 px-6 py-4">
        {/* Timer + Slide pacing */}
        <div className="col-span-3 flex flex-col gap-2.5 border-r border-[#F7F6F1]/10 pr-5">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-1.5 font-mono text-[11px] tracking-[0.15em] text-[#9E9C8E] uppercase">
              <Clock className="h-3.5 w-3.5 text-[#FFDE2E]" />
              15:00 COUNTDOWN
            </span>
            <span className="font-mono text-[11px] text-[#9E9C8E]">
              {slide.timeWindow}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className={`font-mono text-4xl font-bold tracking-tight ${timerColor}`}>
              {formattedTime}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleTimer}
                className="flex items-center gap-1 rounded-lg border border-[#F7F6F1]/15 bg-[#171713] px-3 py-1.5 font-mono text-xs font-medium text-[#F7F6F1] transition hover:border-[#FFDE2E] hover:text-[#FFDE2E]"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'PAUSE' : 'START'}
              </button>
              <button
                type="button"
                onClick={onResetTimer}
                className="rounded-lg border border-[#F7F6F1]/12 bg-[#171713] p-1.5 text-[#9E9C8E] transition hover:border-[#F7F6F1]/30 hover:text-[#F7F6F1]"
                title="Reset 15:00 timer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Slide quick jumper pills */}
          <div className="flex flex-wrap gap-1 pt-0.5">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onJumpToSlide(idx)}
                className={`h-6 w-7 rounded font-mono text-[11px] font-semibold transition ${
                  idx === currentSlideIndex
                    ? 'bg-[#FFDE2E] text-[#0E0E0C]'
                    : 'bg-[#171713] text-[#9E9C8E] hover:bg-[#24241E] hover:text-[#F7F6F1]'
                }`}
              >
                {s.id}
              </button>
            ))}
          </div>
        </div>

        {/* Speaker cues */}
        <div className="col-span-6 flex flex-col gap-2 border-r border-[#F7F6F1]/10 pr-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-semibold tracking-wider text-[#FFDE2E] uppercase">
              Slide {slide.id} / {SLIDES.length} — {slide.title}
            </span>
            {slide.hasVideo && (
              <span className="rounded bg-[#FFDE2E]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#FFDE2E]">
                VIDEO · PRESS R TO REPLAY
              </span>
            )}
          </div>
          <ul className="space-y-1 text-sm leading-snug text-[#F7F6F1]/90">
            {slide.cues.map((cue, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFDE2E]" />
                <span>{cue}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Transition + Shortcuts */}
        <div className="col-span-3 flex flex-col justify-between gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#9E9C8E] uppercase">
                NEXT TRANSITION
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#F7F6F1]/85 italic">
                &ldquo;{slide.transitionLine}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#F7F6F1]/12 bg-[#171713] p-1.5 text-[#9E9C8E] transition hover:text-[#F7F6F1]"
              aria-label="Close presenter overlay"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {nextSlide && (
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#9E9C8E]">
              <ArrowRight className="h-3.5 w-3.5 text-[#FFDE2E]" />
              <span>
                Up next: <strong className="text-[#F7F6F1]">{nextSlide.id}. {nextSlide.title}</strong>
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10px] text-[#9E9C8E]/80">
            <span>←/→ Space: Nav</span>
            <span>1–0: Jump</span>
            <span>F: Fullscreen</span>
            <span>R: Replay</span>
            <span>N: Notes</span>
          </div>
        </div>
      </div>
    </div>
  );
}
