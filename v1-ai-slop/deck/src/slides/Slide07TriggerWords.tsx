import { useState } from 'react';
import { motion } from 'framer-motion';
import { SlideHeader } from '../components/SlideHeader';

const TRIGGER_WORDS = [
  {
    num: '01',
    command: '/swarm · Delegate',
    effect: 'Parallel specialists with clear ownership',
    detail: 'Splits research, build, motion, and verification across dedicated agents simultaneously.',
  },
  {
    num: '02',
    command: '/goal',
    effect: 'Don’t stop until every acceptance gate is verified',
    detail: 'Replaces single-turn stopping with a strict definition of done that checks real results.',
  },
  {
    num: '03',
    command: 'Interview me first',
    effect: 'Clarify edge cases before building',
    detail: 'Forces the AI to ask sharp questions up front instead of guessing wrong for 20 minutes.',
  },
  {
    num: '04',
    command: 'Plan before acting',
    effect: 'Architecture first, zero blind guessing',
    detail: 'Lets you approve structure, boundaries, and risks before a single file is touched.',
  },
  {
    num: '05',
    command: 'Verify your own output',
    effect: 'Open browser, run tests, check real pixels',
    detail: 'Closes the feedback loop so the agent sees errors and fixes them before reporting done.',
  },
  {
    num: '06',
    command: 'Turn this into a reusable skill',
    effect: 'Solve once, automate forever',
    detail: 'Captures a working workflow into a repeatable instruction set your whole system remembers.',
  },
];

export function Slide07TriggerWords() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-20 py-14">
      <div className="pointer-events-none absolute inset-0 bg-ruka-glow" />

      <div className="relative z-10">
        <SlideHeader tag="07 · TRIGGER WORDS" rightLabel="CLICK ANY CARD TO SPOTLIGHT" />

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-6 font-display text-[64px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F6F1]"
        >
          Trigger Words That{' '}
          <span className="text-[#FFDE2E]">Unlock New Processes.</span>
        </motion.h1>
      </div>

      {/* 6 interactive power cards in crisp 3x2 architectural grid */}
      <div className="relative z-10 grid grid-cols-3 gap-6">
        {TRIGGER_WORDS.map((item, idx) => {
          const isActive = activeIdx === idx;
          const isDimmed = activeIdx !== null && !isActive;

          return (
            <motion.button
              key={item.num}
              type="button"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.08 + idx * 0.06 }}
              onClick={() => setActiveIdx(isActive ? null : idx)}
              className={`group flex h-[310px] flex-col justify-between rounded-3xl border p-8 text-left transition-all duration-200 ${
                isActive
                  ? 'scale-[1.02] border-[#FFDE2E] bg-[#1E1E18] shadow-[0_0_45px_rgba(255,222,46,0.18)]'
                  : isDimmed
                    ? 'border-[#F7F6F1]/8 bg-[#141411] opacity-40 hover:opacity-80'
                    : 'border-[#F7F6F1]/12 bg-[#171713] hover:border-[#FFDE2E]/50 hover:bg-[#1B1B16]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold tracking-[0.16em] text-[#9E9C8E]">
                    {item.num}
                  </span>
                  <span
                    className={`h-2.5 w-2.5 rounded-full transition ${
                      isActive ? 'bg-[#FFDE2E]' : 'bg-[#F7F6F1]/15 group-hover:bg-[#FFDE2E]/70'
                    }`}
                  />
                </div>

                {/* Monospace trigger command */}
                <div className="mt-4 inline-block rounded-xl border border-[#FFDE2E]/35 bg-[#0E0E0C] px-4 py-2 font-mono text-[23px] font-bold tracking-[-0.02em] text-[#FFDE2E]">
                  {item.command}
                </div>

                {/* Plain-English process effect */}
                <h2 className="mt-5 font-display text-[27px] font-bold leading-[1.2] tracking-[-0.015em] text-[#F7F6F1]">
                  {item.effect}
                </h2>
              </div>

              <p className="border-t border-[#F7F6F1]/10 pt-4 text-[17px] leading-[1.35] text-[#9E9C8E]">
                {item.detail}
              </p>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
