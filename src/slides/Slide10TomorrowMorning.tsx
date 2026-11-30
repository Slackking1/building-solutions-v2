interface StartRow {
  num: string;
  title: string;
  cautionTag?: string;
  meta: string;
  body: string;
  boldCallout?: string;
  bodyAfter?: string;
}

const STARTING_POINTS: StartRow[] = [
  {
    num: '01',
    title: 'Desktop Apps — Set Them Up Once',
    meta: 'Claude Desktop · Codex · Google Antigravity',
    body: 'Move out of the browser chatbox. Install the desktop app, point it at a real project folder, and give it a short context file so it works directly on your real files and tools.',
  },
  {
    num: '02',
    title: 'Scheduled Tasks & Recurring Loops',
    meta: 'Drafts · Summaries · Weekly Checklists',
    body: 'Pick one repeating weekly job and automate it on a schedule — keeping a human review step before anything leaves your computer.',
  },
  {
    num: '03',
    title: 'Always-On Assistants Like Hermes',
    cautionTag: 'USE WITH CARE',
    meta: 'Email · Telegram · WhatsApp · Open-Source',
    body: 'Open-source agents like Hermes Agent can connect to email, Telegram, or WhatsApp. Powerful — ',
    boldCallout: 'but be careful:',
    bodyAfter:
      ' start read-only, never grant blind send, delete, or payment rights, and always keep a human approval gate.',
  },
];

export function Slide10TomorrowMorning() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-14">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            10 / 11 · GETTING STARTED
          </span>
          <span className="font-mono text-[13px] tracking-[0.16em] text-[#8F8D82]/70 uppercase">
            PRACTICAL &amp; SAFE
          </span>
        </div>

        <h1 className="mt-5 font-display text-[64px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Getting Started{' '}
          <span className="text-[#FFDE2E]">Tomorrow Morning.</span>
        </h1>
      </div>

      {/* 3 clean horizontal rows — zero card clutter */}
      <div className="my-auto flex flex-col divide-y divide-[#F5F4EF]/12 border-y border-[#F5F4EF]/12">
        {STARTING_POINTS.map((row) => (
          <div
            key={row.num}
            className="grid grid-cols-12 items-baseline gap-8 py-8"
          >
            <div className="col-span-5 flex items-baseline gap-5">
              <span className="font-mono text-[15px] font-bold text-[#FFDE2E]">
                {row.num}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <h2 className="font-display text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#F5F4EF]">
                    {row.title}
                  </h2>
                  {row.cautionTag && (
                    <span className="rounded-full border border-[#EF4444]/55 bg-[#EF4444]/12 px-2.5 py-0.5 font-mono text-[11px] font-bold tracking-[0.12em] text-[#EF4444]">
                      {row.cautionTag}
                    </span>
                  )}
                </div>
                <span className="mt-1.5 block font-mono text-[13px] font-medium text-[#8F8D82]">
                  {row.meta}
                </span>
              </div>
            </div>

            <div className="col-span-7">
              <p className="text-[22px] leading-[1.44] text-[#F5F4EF]/85">
                {row.body}
                {row.boldCallout && (
                  <strong className="font-bold text-[#EF4444]">
                    {row.boldCallout}
                  </strong>
                )}
                {row.bodyAfter}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Strong bottom banner: Provider-Agnostic by Design */}
      <div className="flex items-center justify-between rounded-2xl border border-[#4ADE80]/35 bg-[#141412] px-9 py-5">
        <div className="flex items-center gap-5">
          <span className="h-11 w-1.5 shrink-0 rounded-full bg-[#4ADE80]" />
          <p className="text-[21px] leading-[1.42] text-[#F5F4EF]/90">
            <strong className="font-display font-extrabold text-[#4ADE80]">
              Provider-Agnostic by Design:{' '}
            </strong>
            Context, trigger words, deterministic rules, desktop setups, and feedback loops work across Google, Anthropic, OpenAI, and open-source —{' '}
            <span className="font-semibold text-[#F5F4EF]">
              never locked to one vendor.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
