import { motion } from 'framer-motion';
import { Terminal, Bot, MousePointerClick } from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader';

const TOOLKIT = [
  {
    icon: Terminal,
    eyebrow: 'BUILD & SHIP SYSTEMS',
    title: 'Terminal AI Agents',
    highlight: false,
    tools: ['Google Antigravity', 'Claude Code', 'Codex'],
    description:
      'Give AI direct access to your workspace, terminal, and tests so plain English turns into real websites, scripts, and apps.',
    footer: 'START WITH ONE REAL WORKFLOW',
  },
  {
    icon: Bot,
    eyebrow: 'FREE · OPEN-SOURCE · BY NOUS RESEARCH',
    title: 'Hermes Agent',
    highlight: true,
    tools: ['Telegram', 'WhatsApp', 'Terminal'],
    description:
      'A free, self-hosted personal AI assistant that remembers your context, learns reusable skills, and lives where you already message.',
    footer: 'YOUR OWN JARVIS — WITHOUT BUILDING FROM SCRATCH',
  },
  {
    icon: MousePointerClick,
    eyebrow: 'OPERATE REAL SOFTWARE',
    title: 'Computer Use & Automation',
    highlight: false,
    tools: ['Browser Agents', 'Local Scripts', 'Approval Gates'],
    description:
      'Let AI open browsers, organize files, inspect pages, and run local tools — while you stay in control of every final decision.',
    footer: 'AUTOMATE THE REPETITIVE WORK',
  },
];

export function Slide08Toolkit() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-20 py-14">
      <div className="pointer-events-none absolute inset-0 bg-ruka-glow" />

      <div className="relative z-10">
        <SlideHeader tag="08 · YOUR TOOLKIT TOMORROW MORNING" />

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-7 font-display text-[66px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F6F1]"
        >
          Your Toolkit{' '}
          <span className="text-[#FFDE2E]">Tomorrow Morning.</span>
        </motion.h1>

        <p className="mt-4 text-[26px] text-[#9E9C8E]">
          You don&apos;t need a computer science degree — or to build Jarvis from zero.
        </p>
      </div>

      {/* 3 accessible columns */}
      <div className="relative z-10 grid grid-cols-3 gap-7">
        {TOOLKIT.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + idx * 0.1 }}
              className={`flex h-[560px] flex-col justify-between rounded-3xl border p-10 ${
                card.highlight
                  ? 'border-[#FFDE2E]/60 bg-[#1B1B15] shadow-[0_0_60px_rgba(255,222,46,0.10)]'
                  : 'border-[#F7F6F1]/12 bg-[#171713]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div
                    className={`flex h-15 w-15 items-center justify-center rounded-2xl border ${
                      card.highlight
                        ? 'border-[#FFDE2E]/50 bg-[#FFDE2E]/15 text-[#FFDE2E]'
                        : 'border-[#F7F6F1]/12 bg-[#0E0E0C] text-[#F7F6F1]'
                    }`}
                  >
                    <Icon className="h-8 w-8" />
                  </div>
                  {card.highlight && (
                    <span className="rounded-full bg-[#FFDE2E] px-3.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#0E0E0C] uppercase">
                      OPEN SOURCE
                    </span>
                  )}
                </div>

                <span className="mt-7 block font-mono text-[12px] font-semibold tracking-[0.15em] text-[#9E9C8E] uppercase">
                  {card.eyebrow}
                </span>

                <h2 className="mt-2 font-display text-[36px] font-extrabold leading-[1.12] tracking-[-0.02em] text-[#F7F6F1]">
                  {card.title}
                </h2>

                {/* Tool pills */}
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {card.tools.map((tool) => (
                    <span
                      key={tool}
                      className={`rounded-xl border px-3.5 py-1.5 font-mono text-[15px] font-semibold ${
                        card.highlight
                          ? 'border-[#FFDE2E]/35 bg-[#0E0E0C] text-[#FFDE2E]'
                          : 'border-[#F7F6F1]/14 bg-[#0E0E0C] text-[#F7F6F1]'
                      }`}
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <p className="mt-6 text-[22px] leading-[1.45] text-[#9E9C8E]">
                  {card.description}
                </p>
              </div>

              <div className="border-t border-[#F7F6F1]/10 pt-5">
                <span
                  className={`font-mono text-[12px] font-bold tracking-[0.14em] uppercase ${
                    card.highlight ? 'text-[#FFDE2E]' : 'text-[#4ADE80]'
                  }`}
                >
                  {card.footer}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
