import { motion } from 'framer-motion';
import { Hammer, Languages, ShieldCheck } from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader';

const PROOF_SYSTEMS = [
  {
    name: 'OCplan',
    badge: 'CONSTRUCTION ENGINEERING',
    icon: Hammer,
    accentClass: 'text-[#FFDE2E]',
    problem: 'Structural engineering docs and calculations eat days of repetitive manual work.',
    system: 'Construction engineering platform paired with a local AI workbench.',
    result: 'Faster, consistent documentation built on real domain standards.',
  },
  {
    name: 'OCvoice',
    badge: 'COMMERCIAL · IN PRODUCTION',
    icon: Languages,
    accentClass: 'text-[#4ADE80]',
    problem: 'Multilingual church congregations cannot follow one live sermon together.',
    system: 'Live AI speech-to-translation streaming directly to audience phones.',
    result: 'A real commercial product running live in churches today.',
  },
  {
    name: '“Jarvis” / OCassist',
    badge: 'PERSONAL AI OPERATOR',
    icon: ShieldCheck,
    accentClass: 'text-[#EF4444]',
    problem: 'Voice notes, inbox triage, and calendar logistics fragment every workday.',
    system: 'Voice dictation, mail & calendar prep wired to strict human approval gates.',
    result: 'AI prepares the action; a human clicks approve. Nothing runs blind.',
  },
];

export function Slide03RealSystems() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-20 py-14">
      <div className="relative z-10">
        <SlideHeader tag="03 · REAL PROBLEMS → REAL SYSTEMS" />

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-7 font-display text-[68px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F6F1]"
        >
          Real Problems <span className="text-[#FFDE2E]">→</span> Real Systems.
        </motion.h1>
      </div>

      {/* 3 Proof cards strictly Problem -> System -> Result */}
      <div className="relative z-10 grid grid-cols-3 gap-7">
        {PROOF_SYSTEMS.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
              className="flex flex-col justify-between rounded-3xl border border-[#F7F6F1]/10 bg-[#171713] p-9"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <span className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#9E9C8E] uppercase">
                      {item.badge}
                    </span>
                    <h2 className="mt-2 font-display text-[38px] font-extrabold leading-tight tracking-[-0.02em] text-[#F7F6F1]">
                      {item.name}
                    </h2>
                  </div>
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#F7F6F1]/10 bg-[#0E0E0C]">
                    <Icon className={`h-7 w-7 ${item.accentClass}`} />
                  </div>
                </div>

                <div className="mt-8 space-y-5">
                  <div className="rounded-2xl border border-[#F7F6F1]/8 bg-[#0E0E0C]/80 p-5">
                    <span className="font-mono text-[12px] font-bold tracking-[0.18em] text-[#9E9C8E] uppercase">
                      01 · PROBLEM
                    </span>
                    <p className="mt-2 text-[21px] leading-[1.38] text-[#F7F6F1]/85">
                      {item.problem}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#FFDE2E]/22 bg-[#0E0E0C]/80 p-5">
                    <span className="font-mono text-[12px] font-bold tracking-[0.18em] text-[#FFDE2E] uppercase">
                      02 · SYSTEM
                    </span>
                    <p className="mt-2 text-[21px] leading-[1.38] text-[#F7F6F1]">
                      {item.system}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#4ADE80]/25 bg-[#4ADE80]/[0.06] p-5">
                    <span className="font-mono text-[12px] font-bold tracking-[0.18em] text-[#4ADE80] uppercase">
                      03 · RESULT
                    </span>
                    <p className="mt-2 text-[21px] font-medium leading-[1.38] text-[#F7F6F1]">
                      {item.result}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
