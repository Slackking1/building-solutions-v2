import { Play, Pause, RotateCcw, X, Clock, ArrowRight } from 'lucide-react';
import { SLIDES } from '../data/slides';

interface PresenterOverlayProps {
  visible: boolean;
  onClose: () => void;
  slideIndex: number;
  onJump: (index: number) => void;
  remainingSec: number;
  timerRunning: boolean;
  onToggleTimer: () => void;
  onResetTimer: () => void;
}

export function PresenterOverlay({
  visible,
  onClose,
  slideIndex,
  onJump,
  remainingSec,
  timerRunning,
  onToggleTimer,
  onResetTimer,
}: PresenterOverlayProps) {
  if (!visible) return null;

  const slide = SLIDES[slideIndex];
  const next = SLIDES[slideIndex + 1];

  const overtime = remainingSec < 0;
  const abs = Math.abs(remainingSec);
  const mm = String(Math.floor(abs / 60)).padStart(2, '0');
  const ss = String(abs % 60).padStart(2, '0');

  const timerColor =
    overtime || remainingSec <= 60
      ? 'text-[#EF4444]'
      : remainingSec <= 180
        ? 'text-[#FFDE2E]'
        : 'text-[#4ADE80]';

  return (
    <div
      className="fixed inset-x-0 bottom-0 z-50 border-t border-[#F5F4EF]/14 bg-[#0A0A09]/95 text-[#F5F4EF] shadow-2xl backdrop-blur-xl"
      role="region"
      aria-label="Presenter Overlay"
    >
      <div className="mx-auto grid max-w-[1600px] grid-cols-12 items-start gap-6 px-6 py-4">
        <div className="col-span-3 flex flex-col gap-2.5 border-r border-[#F5F4EF]/10 pr-5">
          <div className="flex items-center justify-between font-mono text-[11px] text-[#8F8D82]">
            <span className="flex items-center gap-1.5 tracking-[0.14em] uppercase">
              <Clock className="h-3.5 w-3.5 text-[#FFDE2E]" /> 15:00 TIMER
            </span>
            <span>{slide.timeWindow}</span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className={`font-mono text-4xl font-bold tracking-tight ${timerColor}`}>
              {overtime ? '-' : ''}
              {mm}:{ss}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleTimer}
                className="flex items-center gap-1 rounded-lg border border-[#F5F4EF]/15 bg-[#141412] px-3 py-1.5 font-mono text-xs font-medium text-[#F5F4EF] transition hover:border-[#FFDE2E] hover:text-[#FFDE2E]"
              >
                {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {timerRunning ? 'PAUSE' : 'START'}
              </button>
              <button
                type="button"
                onClick={onResetTimer}
                className="rounded-lg border border-[#F5F4EF]/12 bg-[#141412] p-1.5 text-[#8F8D82] transition hover:text-[#F5F4EF]"
                title="Reset 15:00 timer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-1">
            {SLIDES.map((s, idx) => (
              <button
                key={s.id}
                type="button"
                onClick={() => onJump(idx)}
                className={`h-6 w-7 rounded font-mono text-[11px] font-semibold transition ${
                  idx === slideIndex
                    ? 'bg-[#FFDE2E] text-[#0A0A09]'
                    : 'bg-[#141412] text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                {s.id}
              </button>
            ))}
          </div>
        </div>

        <div className="col-span-6 flex flex-col gap-2 border-r border-[#F5F4EF]/10 pr-5">
          <div className="font-mono text-xs font-semibold tracking-wider text-[#FFDE2E] uppercase">
            {slide.label} — {slide.title}
          </div>
          <ul className="space-y-1 text-sm leading-snug text-[#F5F4EF]/90">
            {slide.cues.map((cue, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FFDE2E]" />
                <span>{cue}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-3 flex flex-col justify-between gap-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono text-[11px] tracking-[0.14em] text-[#8F8D82] uppercase">
                NEXT TRANSITION
              </span>
              <p className="mt-1 text-xs leading-relaxed text-[#F5F4EF]/85 italic">
                &ldquo;{slide.transition}&rdquo;
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#F5F4EF]/12 bg-[#141412] p-1.5 text-[#8F8D82] transition hover:text-[#F5F4EF]"
              aria-label="Close presenter overlay"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {next && (
            <div className="flex items-center gap-1.5 font-mono text-[11px] text-[#8F8D82]">
              <ArrowRight className="h-3.5 w-3.5 text-[#FFDE2E]" />
              <span>
                Next: <strong className="text-[#F5F4EF]">{next.id}. {next.title}</strong>
              </span>
            </div>
          )}

          <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10px] text-[#8F8D82]/80">
            <span>←/→ Space</span>
            <span>1–9,0,-</span>
            <span>V: V1</span>
            <span>A/S/C/M/T: Brain</span>
            <span>L: Loop</span>
            <span>Shift+D</span>
            <span>F/N</span>
          </div>
        </div>
      </div>
    </div>
  );
}
