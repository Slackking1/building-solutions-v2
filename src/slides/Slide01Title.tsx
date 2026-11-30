export function Slide01Title() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-16">
      <div className="flex items-center justify-between">
        <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
          01 / 11
        </span>
        <span className="font-mono text-[13px] tracking-[0.18em] text-[#8F8D82]/70 uppercase">
          V2 · OCCAM&apos;S RAZOR
        </span>
      </div>

      <div className="my-auto max-w-[1480px]">
        <div className="mb-10 h-[3px] w-16 bg-[#FFDE2E]" />

        <h1 className="font-display text-[104px] font-extrabold leading-[1.01] tracking-[-0.04em] text-[#F5F4EF]">
          Building Solutions,
          <br />
          <span className="text-[#FFDE2E]">Not Just Software.</span>
        </h1>

        <p className="mt-12 max-w-[1120px] text-[30px] font-normal leading-[1.48] tracking-[-0.01em] text-[#8F8D82]">
          Carpenter &amp; structural engineer — deep in computational &amp; parametric design before coding.{' '}
          <span className="text-[#F5F4EF]/90">
            Beyond tutorial noise: real patterns for building systems with AI.
          </span>
        </p>
      </div>

      <div className="flex items-center justify-between border-t border-[#F5F4EF]/10 pt-6 font-mono text-[14px] tracking-[0.14em] text-[#8F8D82] uppercase">
        <span>Daniel Bo Olesen</span>
        <span>Ruka Hub Inspiration Day · Kutaisi</span>
      </div>
    </div>
  );
}
