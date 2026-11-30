import { ArrowUpRight } from 'lucide-react';

// On stage V1 is served locally (scripts/stage-start.sh); the GitHub Pages build
// sets these to the bundled copy in v1-ai-slop/ (pages/build.sh).
export const V1_ORIGIN_URL = import.meta.env.VITE_V1_ORIGIN_URL ?? 'http://127.0.0.1:4174/';
export const V1_SLIDES_URL = import.meta.env.VITE_V1_SLIDES_URL ?? 'http://127.0.0.1:4173/';

export function Slide02V1Portal() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-16">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
          02 / 11 · THE 1-PROMPT BASELINE
        </span>
        <span className="font-mono text-[13px] tracking-[0.18em] text-[#FFDE2E]/85 uppercase">
          HOTKEY: V
        </span>
      </div>

      <div className="my-auto max-w-[1440px]">
        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#F5F4EF]/14 bg-[#141412] px-5 py-2 font-mono text-[13px] font-semibold tracking-[0.16em] text-[#8F8D82] uppercase">
          <span className="h-2 w-2 rounded-full bg-[#FFDE2E]" />
          VERSION 1 · AUTONOMOUS 19-MINUTE RUN
        </div>

        <h1 className="font-display text-[84px] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#F5F4EF]">
          Before We Talk Craft:{' '}
          <span className="text-[#FFDE2E]">One Prompt, 19 Minutes.</span>
        </h1>

        <p className="mt-8 max-w-[1160px] text-[30px] leading-[1.48] text-[#8F8D82]">
          This is what AI built autonomously from one spoken prompt —{' '}
          <span className="text-[#F5F4EF]/90">
            impressive speed, and full of AI slop.
          </span>{' '}
          Click to inspect it before we talk about how to filter and fix it.
        </p>

        {/* Two large, high-contrast clickable stage buttons (open in new tab cleanly from fullscreen) */}
        <div className="mt-14 flex flex-wrap items-center gap-6">
          <a
            href={V1_ORIGIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 rounded-2xl bg-[#FFDE2E] px-10 py-6 font-display text-[26px] font-extrabold tracking-[-0.015em] text-[#0A0A09] shadow-[0_18px_50px_rgba(255,222,46,0.18)] transition hover:bg-[#ffe866] active:scale-[0.99]"
          >
            <span>Open V1 Origin &amp; Highlighted Prompt</span>
            <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>

          <a
            href={V1_SLIDES_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-4 rounded-2xl border border-[#F5F4EF]/25 bg-[#141412] px-10 py-6 font-display text-[26px] font-bold tracking-[-0.015em] text-[#F5F4EF] transition hover:border-[#FFDE2E] hover:text-[#FFDE2E] active:scale-[0.99]"
          >
            <span>Open V1 Raw Slides</span>
            <ArrowUpRight className="h-7 w-7 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </div>

      </div>

      <div className="flex items-center justify-between border-t border-[#F5F4EF]/10 pt-6 font-mono text-[13px] tracking-[0.14em] text-[#8F8D82] uppercase">
        <span>PRESS V TO OPEN V1 ORIGIN DIRECTLY · OPENS IN NEW TAB</span>
        <span>02 / 11</span>
      </div>
    </div>
  );
}
