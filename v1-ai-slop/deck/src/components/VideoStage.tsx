import { useEffect, useRef, useState, type ReactNode } from 'react';
import { RotateCcw, Play, Pause } from 'lucide-react';

interface VideoStageProps {
  src: string;
  replaySignal: number;
  fallback: ReactNode;
  className?: string;
  rounded?: boolean;
}

export function VideoStage({
  src,
  replaySignal,
  fallback,
  className = '',
  rounded = false,
}: VideoStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [showReplayFlash, setShowReplayFlash] = useState(false);
  const [duration, setDuration] = useState(0);
  const [currentTime, setCurrentTime] = useState(0);
  const flashTimer = useRef<number | null>(null);

  const triggerReplay = () => {
    const v = videoRef.current;
    if (!v || failed) return;
    v.currentTime = 0;
    setProgress(0);
    setCurrentTime(0);
    setIsEnded(false);
    setIsPaused(false);
    v.play().catch(() => {});

    setShowReplayFlash(true);
    if (flashTimer.current) window.clearTimeout(flashTimer.current);
    flashTimer.current = window.setTimeout(() => setShowReplayFlash(false), 700);
  };

  useEffect(() => {
    if (replaySignal > 0) {
      triggerReplay();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [replaySignal]);

  useEffect(() => {
    const v = videoRef.current;
    if (v && v.readyState >= 2) {
      setDuration(v.duration || 0);
      setLoaded(true);
      setFailed(false);
      v.play().catch(() => {});
    }
    return () => {
      if (flashTimer.current) window.clearTimeout(flashTimer.current);
    };
  }, [src]);

  const togglePlayPause = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v || failed) return;
    if (v.ended) {
      triggerReplay();
      return;
    }
    if (v.paused) {
      v.play().catch(() => {});
      setIsPaused(false);
    } else {
      v.pause();
      setIsPaused(true);
    }
  };

  const formatSec = (s: number) => {
    if (!Number.isFinite(s) || s <= 0) return '0:00';
    const m = Math.floor(s / 60);
    const rem = Math.floor(s % 60);
    return `${m}:${rem.toString().padStart(2, '0')}`;
  };

  return (
    <div
      className={`group relative overflow-hidden bg-[#0E0E0C] ${rounded ? 'rounded-2xl' : ''} ${className}`}
      onClick={triggerReplay}
      role="button"
      tabIndex={-1}
      aria-label="Click or press R to replay video"
    >
      {/* Underlying HTML5 video */}
      <video
        ref={videoRef}
        src={src}
        autoPlay
        muted
        playsInline
        preload="auto"
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded && !failed ? 'opacity-100' : 'opacity-0'
        }`}
        onLoadedData={(e) => {
          const v = e.currentTarget;
          setDuration(v.duration || 0);
          setLoaded(true);
          setFailed(false);
          v.play().catch(() => {});
        }}
        onCanPlay={(e) => {
          const v = e.currentTarget;
          setDuration(v.duration || 0);
          setLoaded(true);
          setFailed(false);
          v.play().catch(() => {});
        }}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          if (v.duration > 0) {
            setCurrentTime(v.currentTime);
            setProgress(Math.min(1, v.currentTime / v.duration));
          }
        }}
        onPlay={() => {
          setIsPaused(false);
          setIsEnded(false);
        }}
        onPause={() => {
          const v = videoRef.current;
          if (v && !v.ended) setIsPaused(true);
        }}
        onEnded={() => {
          setIsEnded(true);
          setProgress(1);
        }}
        onError={() => {
          setFailed(true);
          setLoaded(false);
        }}
      />

      {/* Graceful fallback poster state if video not yet rendered or unavailable */}
      {(!loaded || failed) && (
        <div className="absolute inset-0 z-10">{fallback}</div>
      )}

      {/* Subtle replay flash feedback */}
      {showReplayFlash && loaded && !failed && (
        <div className="pointer-events-none absolute right-10 top-9 z-30 flex items-center gap-2 rounded-full border border-[#FFDE2E]/40 bg-[#0E0E0C]/85 px-4 py-2 font-mono text-xs font-medium tracking-wider text-[#FFDE2E] backdrop-blur-md">
          <RotateCcw className="h-3.5 w-3.5" />
          REPLAYING
        </div>
      )}

      {/* Subtle hover / ended controls */}
      {loaded && !failed && (
        <div
          className={`absolute bottom-6 right-8 z-30 flex items-center gap-2.5 transition-opacity duration-300 ${
            isEnded || isPaused ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          <span className="rounded-full border border-[#F7F6F1]/12 bg-[#0E0E0C]/80 px-3.5 py-1.5 font-mono text-xs tracking-wider text-[#9E9C8E] backdrop-blur-md">
            {formatSec(currentTime)} / {formatSec(duration)}
          </span>
          <button
            type="button"
            onClick={togglePlayPause}
            className="flex items-center gap-1.5 rounded-full border border-[#F7F6F1]/15 bg-[#171713]/90 px-3.5 py-1.5 font-mono text-xs text-[#F7F6F1] backdrop-blur-md transition hover:border-[#FFDE2E]/50 hover:text-[#FFDE2E]"
          >
            {isPaused || isEnded ? (
              <>
                <Play className="h-3.5 w-3.5" /> PLAY
              </>
            ) : (
              <>
                <Pause className="h-3.5 w-3.5" /> PAUSE
              </>
            )}
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              triggerReplay();
            }}
            className="flex items-center gap-1.5 rounded-full border border-[#FFDE2E]/35 bg-[#171713]/90 px-3.5 py-1.5 font-mono text-xs text-[#FFDE2E] backdrop-blur-md transition hover:bg-[#FFDE2E] hover:text-[#0E0E0C]"
          >
            <RotateCcw className="h-3.5 w-3.5" /> R · REPLAY
          </button>
        </div>
      )}

      {/* Clean subtle video progress bar along bottom edge */}
      {loaded && !failed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[4px] bg-[#F7F6F1]/10">
          <div
            className="h-full bg-[#FFDE2E] transition-[width] duration-150 ease-linear"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      )}
    </div>
  );
}
