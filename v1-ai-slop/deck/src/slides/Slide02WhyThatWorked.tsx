import { motion } from 'framer-motion';
import { Compass, Zap, Sparkles } from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader';

const PILLARS = [
  {
    num: '01',
    icon: Compass,
    title: 'Context that knows me',
    accent: 'MY RULES · MY WORKSPACE · MY CALENDAR',
    body: 'I didn’t start from a blank chat. My standards, tools, and schedule were already wired in.',
  },
  {
    num: '02',
    icon: Zap,
    title: 'Trigger words start workflows',
    accent: '/SWARM + /GOAL IN GOOGLE ANTIGRAVITY',
    body: 'Two commands launched four parallel specialists — real execution pipelines, not chat replies.',
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Human polish at the end',
    accent: 'SYSTEM DOES THE HEAVY LIFT',
    body: 'The machine handles research, code, video, and QA. A human sets the taste, truth, and final cut.',
  },
];

export function Slide02WhyThatWorked() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-20 py-14">
      <div className="pointer-events-none absolute inset-0 bg-ruka-glow" />

      <div className="relative z-10">
        <SlideHeader tag="02 · WHY THAT WORKED" />

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-8 font-display text-[72px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F6F1]"
        >
          Why one spoken prompt built{' '}
          <span className="text-[#FFDE2E]">the whole package.</span>
        </motion.h1>
      </div>

      {/* 3 sharp editorial pillars */}
      <div className="relative z-10 grid grid-cols-3 gap-7">
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          return (
            <motion.div
              key={pillar.num}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.12 + idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-[#F7F6F1]/10 bg-[#171713] p-10"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[54px] font-bold leading-none tracking-tight text-[#FFDE2E]">
                    {pillar.num}
                  </span>
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#F7F6F1]/10 bg-[#0E0E0C]">
                    <Icon className="h-7 w-7 text-[#FFDE2E]" />
                  </div>
                </div>

                <h2 className="mt-8 font-display text-[34px] font-bold leading-[1.15] tracking-[-0.02em] text-[#F7F6F1]">
                  {pillar.title}
                </h2>

                <p className="mt-5 text-[24px] leading-[1.45] text-[#9E9C8E]">
                  {pillar.body}
                </p>
              </div>

              <div className="mt-8 border-t border-[#F7F6F1]/10 pt-5">
                <span className="font-mono text-[13px] font-semibold tracking-[0.14em] text-[#F7F6F1]/75 uppercase">
                  {pillar.accent}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Signature personal callout */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.42 }}
        className="relative z-10 flex items-center justify-between rounded-2xl border border-[#FFDE2E]/35 bg-[#171713] px-10 py-6"
      >
        <div className="flex items-center gap-5">
          <span className="h-10 w-1.5 rounded-full bg-[#FFDE2E]" />
          <p className="font-display text-[30px] font-semibold tracking-[-0.015em] text-[#F7F6F1]">
            &ldquo;I&apos;m a carpenter and constructor —{' '}
            <span className="text-[#FFDE2E]">not a classically trained programmer.</span>&rdquo;
          </p>
        </div>
        <span className="font-mono text-sm tracking-[0.16em] text-[#9E9C8E] uppercase">
          BUILDER FIRST
        </span>
      </motion.div>
    </div>
  );
}
