import { motion } from 'framer-motion';
import { Mic, Sparkles, CheckCircle2 } from 'lucide-react';
import { VideoStage } from '../components/VideoStage';

interface Slide1Props {
  replaySignal: number;
}

function OpenerFallbackPoster() {
  const waveformHeights = [14, 28, 42, 22, 48, 36, 18, 44, 30, 20, 38, 16];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] bg-arch-grid px-24 py-20">
      <div className="pointer-events-none absolute inset-0 bg-ruka-glow" />

      {/* Top spacing for floating corner tag */}
      <div className="relative z-10 flex justify-end">
        <div className="flex items-center gap-2.5 rounded-full border border-[#EF4444]/35 bg-[#EF4444]/10 px-4 py-1.5 font-mono text-sm font-medium text-[#EF4444]">
          <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-[#EF4444]" />
          ⌥ LEFT OPTION · VOICE DICTATION READY
        </div>
      </div>

      {/* Center keynote opener preview */}
      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-col items-center text-center">
        <div className="mb-8 inline-flex items-center gap-3 rounded-2xl border border-[#F7F6F1]/12 bg-[#171713] px-6 py-3.5 shadow-2xl">
          <Mic className="h-5 w-5 text-[#EF4444]" />
          <div className="flex items-center gap-1">
            {waveformHeights.map((h, i) => (
              <span
                key={i}
                className="w-1 rounded-full bg-[#EF4444]"
                style={{ height: `${h * 0.55}px` }}
              />
            ))}
          </div>
          <span className="ml-2 font-mono text-sm font-medium text-[#F7F6F1]">
            Listening · 00:18
          </span>
          <span className="rounded-full bg-[#F7F6F1]/10 px-3 py-1 font-mono text-xs text-[#9E9C8E]">
            Insert at cursor
          </span>
        </div>

        <h1 className="font-display text-[84px] font-extrabold leading-[1.03] tracking-[-0.03em] text-[#F7F6F1]">
          Building Solutions,
          <br />
          <span className="text-[#FFDE2E]">Not Just Software.</span>
        </h1>

        <p className="mt-7 max-w-[1060px] text-[28px] leading-[1.45] text-[#9E9C8E]">
          One spoken prompt. Four parallel agents.{' '}
          <span className="font-semibold text-[#F7F6F1]">Then I polished it.</span>
        </p>

        <div className="mt-10 flex items-center gap-4">
          <span className="inline-flex items-center gap-2 rounded-xl border border-[#FFDE2E]/45 bg-[#FFDE2E]/12 px-5 py-2.5 font-mono text-lg font-bold text-[#FFDE2E]">
            <Sparkles className="h-5 w-5" /> /swarm
          </span>
          <span className="inline-flex items-center gap-2 rounded-xl border border-[#FFDE2E]/45 bg-[#FFDE2E]/12 px-5 py-2.5 font-mono text-lg font-bold text-[#FFDE2E]">
            <CheckCircle2 className="h-5 w-5" /> /goal
          </span>
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#F7F6F1]/10 pt-6 font-mono text-base text-[#9E9C8E]">
        <span>DANIEL BO OLESEN</span>
        <span>RUKA HUB INSPIRATION DAY · KUTAISI · 30 NOV 2026</span>
      </div>
    </div>
  );
}

export function Slide01Opener({ replaySignal }: Slide1Props) {
  return (
    <div className="relative h-full w-full bg-[#0E0E0C]">
      <VideoStage
        src="./videos/clip1-opener.mp4"
        replaySignal={replaySignal}
        fallback={<OpenerFallbackPoster />}
        className="h-full w-full"
      />

      {/* Minimal floating tag centered in the clear top architectural margin */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="pointer-events-none absolute left-1/2 top-5 z-30 inline-flex -translate-x-1/2 items-center gap-2.5 rounded-full border border-[#F7F6F1]/14 bg-[#0E0E0C]/85 px-4 py-1.5 backdrop-blur-md"
      >
        <span className="h-2 w-2 rounded-full bg-[#FFDE2E]" />
        <span className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#F7F6F1]/90 uppercase">
          01 · HOW THIS WAS MADE
        </span>
      </motion.div>
    </div>
  );
}
