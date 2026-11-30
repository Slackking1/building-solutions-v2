const TOOL_NAMES = [
  {
    term: 'JavaScript / Canvas',
    effect: 'Interactive tools and live 60fps motion directly in the browser.',
  },
  {
    term: 'TypeScript & SQL',
    effect: 'Structured data and real databases that do not break silently.',
  },
  {
    term: 'Terminal & CLI',
    effect: 'Leaves the browser chatbox and works directly on real files.',
  },
  {
    term: 'Computer Use',
    effect: 'Sees the screen and operates software even without an API.',
  },
];

const CUT_WORDS = [
  {
    term: "Occam's razor",
    effect: 'Cut everything non-essential until only the truth remains.',
  },
  {
    term: 'Concise',
    effect: 'Strip corporate filler and buzzwords straight down to the point.',
  },
  {
    term: 'Source of truth',
    effect: 'Read the real file, database, or calendar — never guess.',
  },
  {
    term: 'Verify & Feedback loop',
    effect: 'Test the real output, catch mistakes, and fix before delivering.',
  },
];

function ToolMark({ children }: { children: string }) {
  return (
    <mark className="rounded bg-[#FFDE2E]/18 px-1.5 py-0.5 font-mono font-semibold text-[#FFDE2E] ring-1 ring-[#FFDE2E]/40">
      {children}
    </mark>
  );
}

function CutMark({ children }: { children: string }) {
  return (
    <mark className="rounded bg-[#4ADE80]/16 px-1.5 py-0.5 font-mono font-semibold text-[#4ADE80] ring-1 ring-[#4ADE80]/40">
      {children}
    </mark>
  );
}

export function Slide04TwoVocabularies() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-12">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            07 / 11 · TWO VOCABULARIES
          </span>
          <span className="font-mono text-[13px] tracking-[0.16em] text-[#8F8D82]/70 uppercase">
            STEERING PRECISION
          </span>
        </div>

        <h1 className="mt-4 font-display text-[64px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Words Are Levers,{' '}
          <span className="text-[#FFDE2E]">Not Politeness.</span>
        </h1>
      </div>

      {/* Clean 2-column typographic layout with single vertical hairline */}
      <div className="my-auto grid grid-cols-2 divide-x divide-[#F5F4EF]/14 border-y border-[#F5F4EF]/12 py-6">
        {/* Left: Know the Tool Names */}
        <div className="pr-14">
          <div className="mb-5">
            <span className="font-mono text-[12px] font-semibold tracking-[0.18em] text-[#FFDE2E] uppercase">
              CHANGES WHAT AI BUILDS
            </span>
            <h2 className="mt-1 font-display text-[32px] font-extrabold tracking-[-0.02em] text-[#F5F4EF]">
              Know the Tool Names
            </h2>
          </div>

          <div className="space-y-4">
            {TOOL_NAMES.map((row) => (
              <div key={row.term} className="border-t border-[#F5F4EF]/8 pt-3.5">
                <div className="font-mono text-[20px] font-bold text-[#FFDE2E]">
                  {row.term}
                </div>
                <p className="mt-1 text-[19px] leading-[1.36] text-[#F5F4EF]/80">
                  {row.effect}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Know the Cut Words */}
        <div className="pl-14">
          <div className="mb-5">
            <span className="font-mono text-[12px] font-semibold tracking-[0.18em] text-[#4ADE80] uppercase">
              KILLS AI SLOP &amp; CHANGES HOW IT WORKS
            </span>
            <h2 className="mt-1 font-display text-[32px] font-extrabold tracking-[-0.02em] text-[#F5F4EF]">
              Know the Cut Words
            </h2>
          </div>

          <div className="space-y-4">
            {CUT_WORDS.map((row) => (
              <div key={row.term} className="border-t border-[#F5F4EF]/8 pt-3.5">
                <div className="font-mono text-[20px] font-bold text-[#4ADE80]">
                  {row.term}
                </div>
                <p className="mt-1 text-[19px] leading-[1.36] text-[#F5F4EF]/80">
                  {row.effect}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compact inline-highlighted example prompt bar */}
      <div className="rounded-2xl border border-[#F5F4EF]/14 bg-[#141412] px-8 py-4">
        <div className="mb-2 flex items-center justify-between font-mono text-[11px] tracking-[0.14em] uppercase">
          <span className="font-bold text-[#8F8D82]">BOTH VOCABULARIES IN ONE REAL PROMPT</span>
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-2 text-[#FFDE2E]">
              <span className="h-2 w-2 rounded-full bg-[#FFDE2E]" />
              Tool Words
            </span>
            <span className="inline-flex items-center gap-2 text-[#4ADE80]">
              <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
              Cut / Process Words
            </span>
          </div>
        </div>

        <p className="text-[20px] leading-[1.6] text-[#F5F4EF]/90">
          &ldquo;Check the <CutMark>source of truth</CutMark> in my{' '}
          <ToolMark>calendar</ToolMark> and price list first.{' '}
          <CutMark>Interview me first</CutMark> if anything is missing. Calculate totals with a{' '}
          <ToolMark>SQL / calculator</ToolMark> script in the{' '}
          <ToolMark>terminal</ToolMark>, keep the proposal{' '}
          <CutMark>concise</CutMark> using{' '}
          <CutMark>Occam&apos;s razor</CutMark>, and{' '}
          <CutMark>verify</CutMark> every number before showing me.&rdquo;
        </p>
      </div>
    </div>
  );
}
