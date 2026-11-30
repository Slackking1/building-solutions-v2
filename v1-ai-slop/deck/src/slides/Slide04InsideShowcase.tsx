import { motion } from 'framer-motion';
import { Languages, ShieldCheck } from 'lucide-react';
import { VideoStage } from '../components/VideoStage';

interface Slide4Props {
  replaySignal: number;
}

function ShowcaseFallbackPoster() {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0E0E0C] bg-arch-grid px-20 py-20">
      <div className="mt-12 grid flex-1 grid-cols-2 items-center gap-10">
        <div className="flex h-full max-h-[680px] flex-col justify-between rounded-3xl border border-[#F7F6F1]/12 bg-[#171713] p-12">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm tracking-[0.16em] text-[#4ADE80] uppercase">
              PART A · LIVE TRANSLATION
            </span>
            <Languages className="h-8 w-8 text-[#4ADE80]" />
          </div>
          <div>
            <h2 className="font-display text-[54px] font-extrabold text-[#F7F6F1]">
              OCvoice
            </h2>
            <p className="mt-4 text-[26px] leading-[1.4] text-[#9E9C8E]">
              One speaker on stage → instant Georgian, Ukrainian, and Danish captions on phones in{' '}
              <span className="font-semibold text-[#4ADE80]">&lt; 1s</span>.
            </p>
          </div>
          <div className="flex gap-3 font-mono text-sm">
            <span className="rounded-lg border border-[#F7F6F1]/12 bg-[#0E0E0C] px-4 py-2 text-[#F7F6F1]">
              ქართული
            </span>
            <span className="rounded-lg border border-[#F7F6F1]/12 bg-[#0E0E0C] px-4 py-2 text-[#F7F6F1]">
              Українська
            </span>
            <span className="rounded-lg border border-[#F7F6F1]/12 bg-[#0E0E0C] px-4 py-2 text-[#F7F6F1]">
              Dansk
            </span>
          </div>
        </div>

        <div className="flex h-full max-h-[680px] flex-col justify-between rounded-3xl border border-[#FFDE2E]/25 bg-[#171713] p-12">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm tracking-[0.16em] text-[#FFDE2E] uppercase">
              PART B · PERSONAL OPERATOR
            </span>
            <ShieldCheck className="h-8 w-8 text-[#FFDE2E]" />
          </div>
          <div>
            <h2 className="font-display text-[54px] font-extrabold text-[#F7F6F1]">
              “Jarvis” / OCassist
            </h2>
            <p className="mt-4 text-[26px] leading-[1.4] text-[#9E9C8E]">
              Reads inbox, calendar &amp; tasks, prepares the action — then stops at a{' '}
              <span className="font-semibold text-[#FFDE2E]">Human Approval Gate</span>.
            </p>
          </div>
          <div className="inline-flex w-fit items-center gap-3 rounded-xl border border-[#4ADE80]/35 bg-[#4ADE80]/10 px-5 py-3 font-mono text-sm font-semibold text-[#4ADE80]">
            ✓ APPROVE ACTION · ZERO BLIND AUTOMATION
          </div>
        </div>
      </div>
    </div>
  );
}

export function Slide04InsideShowcase({ replaySignal }: Slide4Props) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-12 pb-8 pt-6">
      {/* Clean stage header bar — zero overlap with video overlays */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="relative z-20 flex items-center justify-between px-4 pb-3"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#F7F6F1]/14 bg-[#171713] px-4 py-1.5">
          <span className="h-2 w-2 rounded-full bg-[#FFDE2E]" />
          <span className="font-mono text-[13px] font-semibold tracking-[0.16em] text-[#F7F6F1]/90 uppercase">
            04 · INSIDE OCVOICE &amp; JARVIS
          </span>
        </div>
        <span className="font-mono text-[12px] tracking-[0.15em] text-[#9E9C8E] uppercase">
          R · REPLAY SHOWCASE
        </span>
      </motion.div>

      {/* Crisp framed 16:9 full-stage video */}
      <div className="relative z-10 mx-auto flex w-full flex-1 items-center justify-center">
        <div className="aspect-video h-full max-h-[976px] w-auto overflow-hidden rounded-2xl border border-[#F7F6F1]/14 shadow-[0_28px_90px_rgba(0,0,0,0.65)]">
          <VideoStage
            src="./videos/clip2-showcase.mp4"
            replaySignal={replaySignal}
            fallback={<ShowcaseFallbackPoster />}
            className="h-full w-full"
            rounded
          />
        </div>
      </div>
    </div>
  );
}
