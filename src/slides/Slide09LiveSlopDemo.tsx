interface Slide09Props {
  cutSlopFallback: boolean;
  onToggleFallback: () => void;
}


export function Slide09LiveSlopDemo({
  cutSlopFallback,
  onToggleFallback,
}: Slide09Props) {
  if (cutSlopFallback) {
    return (
      <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-16">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            09 / 11 · AFTER OCCAM&apos;S RAZOR
          </span>
          <button
            type="button"
            onClick={onToggleFallback}
            className="font-mono text-[12px] tracking-[0.16em] text-[#8F8D82]/80 uppercase hover:text-[#F5F4EF]"
          >
            SHIFT+R · RESET SLOP
          </button>
        </div>

        <div className="my-auto max-w-[1440px]">
          <div className="mb-10 h-[3px] w-16 bg-[#4ADE80]" />
          <h1 className="font-display text-[92px] font-extrabold leading-[1.05] tracking-[-0.04em] text-[#F5F4EF]">
            One human truth:{' '}
            <span className="text-[#FFDE2E]">
              cut everything the audience doesn&apos;t need.
            </span>
          </h1>
        </div>

        <div className="flex items-center justify-between border-t border-[#F5F4EF]/10 pt-6 font-mono text-[13px] tracking-[0.14em] text-[#8F8D82] uppercase">
          <span>SAME IDEA · 90% LESS NOISE</span>
          <span>LOCAL STAGE FALLBACK ACTIVE</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-14">
      <div>
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#FFDE2E]/40 bg-[#FFDE2E]/10 px-4 py-1.5 font-mono text-[13px] font-bold tracking-[0.18em] text-[#FFDE2E] uppercase">
            NEXT-GEN SYNERGY · AI-POWERED PARADIGM
          </span>

        </div>

        <h1 className="mt-7 font-display text-[56px] font-extrabold leading-[1.12] tracking-[-0.025em] text-[#F5F4EF]">
          Synergistically Leveraging Agentic Paradigms to Unlock Exponential Cross-Functional Value Creation
        </h1>

        <div className="mt-6 flex items-center gap-3">
          <span className="rounded-full border border-[#FFDE2E]/50 bg-[#141412] px-4 py-1.5 font-mono text-[14px] font-bold text-[#FFDE2E]">
            10x Velocity
          </span>
          <span className="rounded-full border border-[#F5F4EF]/25 bg-[#141412] px-4 py-1.5 font-mono text-[14px] font-bold text-[#F5F4EF]">
            Paradigm Shift
          </span>
          <span className="rounded-full border border-[#4ADE80]/45 bg-[#141412] px-4 py-1.5 font-mono text-[14px] font-bold text-[#4ADE80]">
            Best-in-Class
          </span>
        </div>
      </div>

      {/* Intentionally verbose corporate buzzword bullets for live stage editing */}
      <div className="my-auto space-y-5 rounded-2xl border border-[#F5F4EF]/14 bg-[#141412] p-11">
        <p className="text-[24px] leading-[1.45] text-[#F5F4EF]/90">
          • Seamlessly orchestrate holistic, enterprise-grade generative AI workflows to maximize stakeholder alignment and drive transformative organizational agility across every touchpoint.
        </p>
        <p className="text-[24px] leading-[1.45] text-[#F5F4EF]/90">
          • Empower next-generation knowledge workers with frictionless, hyper-scalable cognitive automation pipelines that future-proof mission-critical operational excellence.
        </p>
        <p className="text-[24px] leading-[1.45] text-[#F5F4EF]/90">
          • Strategically operationalize cutting-edge multi-modal intelligence ecosystems to catalyze disruptive innovation and unlock unprecedented end-to-end productivity gains.
        </p>
        <p className="text-[24px] leading-[1.45] text-[#F5F4EF]/90">
          • Continuously optimize synergistic human-in-the-loop feedback frameworks to deliver sustainable, data-driven competitive differentiation in today&apos;s fast-paced digital landscape.
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[#F5F4EF]/10 pt-5 font-mono text-[13px] tracking-[0.14em] text-[#8F8D82] uppercase">
        <span>09 / 11 · LIVE DEMO TARGET (INTENTIONAL AI SLOP)</span>
        <span>POINT &amp; CUT THIS LIVE</span>
      </div>
    </div>
  );
}
