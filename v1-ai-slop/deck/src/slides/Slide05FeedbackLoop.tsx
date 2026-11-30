import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCw, CheckCircle2 } from 'lucide-react';
import { VideoStage } from '../components/VideoStage';
import { SlideHeader } from '../components/SlideHeader';

interface Slide5Props {
  replaySignal: number;
}

function FeedbackLoopFallbackPoster() {
  return (
    <div className="grid h-full w-full grid-cols-2 gap-8 bg-[#12120F] p-12">
      <div className="flex flex-col justify-between rounded-2xl border border-[#EF4444]/25 bg-[#0E0E0C] p-9">
        <div className="flex items-center gap-3 font-mono text-sm font-semibold tracking-wider text-[#EF4444] uppercase">
          <AlertTriangle className="h-5 w-5" />
          LINEAR CHATBOT · ONE-SHOT GUESS
        </div>
        <div className="space-y-4 font-mono text-2xl text-[#9E9C8E]">
          <div className="rounded-xl border border-[#F7F6F1]/10 bg-[#171713] px-5 py-4 text-[#F7F6F1]">
            Prompt →
          </div>
          <div className="rounded-xl border border-[#F7F6F1]/10 bg-[#171713] px-5 py-4">
            Blind single guess →
          </div>
          <div className="rounded-xl border border-[#EF4444]/35 bg-[#EF4444]/10 px-5 py-4 text-[#EF4444]">
            Fragile output
          </div>
        </div>
        <span className="font-mono text-xs text-[#9E9C8E]">NO VERIFICATION · NO SELF-CORRECTION</span>
      </div>

      <div className="flex flex-col justify-between rounded-2xl border border-[#4ADE80]/30 bg-[#0E0E0C] p-9">
        <div className="flex items-center gap-3 font-mono text-sm font-semibold tracking-wider text-[#4ADE80] uppercase">
          <RefreshCw className="h-5 w-5" />
          AI SYSTEM · CLOSED FEEDBACK LOOP
        </div>
        <div className="space-y-4 font-mono text-2xl text-[#F7F6F1]">
          <div className="rounded-xl border border-[#FFDE2E]/35 bg-[#FFDE2E]/10 px-5 py-4 text-[#FFDE2E]">
            Rich Context In (files, rules, calendar)
          </div>
          <div className="rounded-xl border border-[#F7F6F1]/12 bg-[#171713] px-5 py-4">
            Agent + Tools → Verify → Self-Correct
          </div>
          <div className="flex items-center gap-3 rounded-xl border border-[#4ADE80]/40 bg-[#4ADE80]/12 px-5 py-4 font-bold text-[#4ADE80]">
            <CheckCircle2 className="h-6 w-6" /> Reliable, Verified Output
          </div>
        </div>
        <span className="font-mono text-xs text-[#4ADE80]">LOOP CLOSES ONLY WHEN CHECKS PASS</span>
      </div>
    </div>
  );
}

export function Slide05FeedbackLoop({ replaySignal }: Slide5Props) {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-16 py-10">
      {/* Compact editorial punchline header above 16:9 video */}
      <div className="relative z-10">
        <SlideHeader tag="05 · THE HALF NOBODY TALKS ABOUT" rightLabel="R · REPLAY CLIP" />

        <motion.h1
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mt-4 font-display text-[42px] font-extrabold leading-[1.14] tracking-[-0.025em] text-[#F7F6F1]"
        >
          Half of AI isn&apos;t explaining what you want. It&apos;s feeding{' '}
          <span className="text-[#FFDE2E]">context in</span> — and{' '}
          <span className="text-[#4ADE80]">verified feedback back.</span>
        </motion.h1>
      </div>

      {/* Exact 16:9 crisp framed player (1422 x 800) centered with zero cropping */}
      <div className="relative z-10 mx-auto mt-4 flex w-full flex-1 items-center justify-center">
        <div className="aspect-video h-full max-h-[810px] w-auto overflow-hidden rounded-2xl border border-[#F7F6F1]/14 shadow-[0_30px_90px_rgba(0,0,0,0.65)]">
          <VideoStage
            src="./videos/clip3-feedback-loop.mp4"
            replaySignal={replaySignal}
            fallback={<FeedbackLoopFallbackPoster />}
            className="h-full w-full"
            rounded
          />
        </div>
      </div>
    </div>
  );
}
