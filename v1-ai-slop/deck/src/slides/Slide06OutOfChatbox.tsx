import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare,
  Terminal,
  FolderGit2,
  Monitor,
  ArrowRight,
  Globe,
  Film,
  BarChart3,
  Workflow,
} from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader';

const CAPABILITIES = [
  {
    id: 'terminal',
    icon: Terminal,
    title: 'Terminal & Scripts',
    cmd: '$ npm run build && ./verify.sh',
    desc: 'Runs real commands, installs tools, compiles software, and ships production builds.',
    color: '#FFDE2E',
  },
  {
    id: 'files',
    icon: FolderGit2,
    title: 'Files & Workspaces',
    cmd: 'read → edit → refactor → git diff',
    desc: 'Reads entire repositories, structures data, and edits real files across your system.',
    color: '#4ADE80',
  },
  {
    id: 'computer',
    icon: Monitor,
    title: 'Browser & Computer Use',
    cmd: 'open → click → screenshot → verify',
    desc: 'Operates live browsers, tests UI pixels, fills workflows, and controls real desktop apps.',
    color: '#F7F6F1',
  },
];

const OUTPUTS = [
  { icon: Globe, label: 'Build Sites & Apps' },
  { icon: Film, label: 'Render 60fps Video' },
  { icon: BarChart3, label: 'Analyze Business Data' },
  { icon: Workflow, label: 'Automate Any Computer Workflow' },
];

export function Slide06OutOfChatbox() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] bg-arch-grid px-20 py-14">
      <div className="pointer-events-none absolute inset-0 bg-ruka-glow" />

      <div className="relative z-10">
        <SlideHeader tag="06 · OUT OF THE CHATBOX" rightLabel="CLICK ANY LAYER TO FOCUS" />

        <motion.h1
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mt-7 font-display text-[66px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#F7F6F1]"
        >
          Out of the Chatbox:{' '}
          <span className="text-[#FFDE2E]">Terminal &amp; Computer Use.</span>
        </motion.h1>
      </div>

      {/* Main architecture visual: Browser Chatbox -> System Operator */}
      <div className="relative z-10 grid grid-cols-12 items-center gap-6">
        {/* Left: Trapped in browser chatbox */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="col-span-3 flex h-[480px] flex-col justify-between rounded-3xl border border-[#F7F6F1]/10 bg-[#141411] p-8 opacity-75"
        >
          <div>
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9E9C8E] uppercase">
                WHAT MOST PEOPLE USE
              </span>
              <MessageSquare className="h-6 w-6 text-[#9E9C8E]" />
            </div>

            <h2 className="mt-6 font-display text-[34px] font-bold leading-tight text-[#F7F6F1]/80">
              Browser Chatbox
            </h2>

            <p className="mt-4 text-[21px] leading-[1.45] text-[#9E9C8E]">
              Trapped behind a text input. Copy-paste in, copy-paste out.
            </p>
          </div>

          <div className="space-y-3 border-t border-[#F7F6F1]/10 pt-5 font-mono text-sm text-[#9E9C8E]">
            <div className="rounded-xl border border-[#F7F6F1]/8 bg-[#0E0E0C] px-4 py-3">
              ✗ No access to files
            </div>
            <div className="rounded-xl border border-[#F7F6F1]/8 bg-[#0E0E0C] px-4 py-3">
              ✗ Cannot run or verify
            </div>
            <div className="rounded-xl border border-[#F7F6F1]/8 bg-[#0E0E0C] px-4 py-3">
              ✗ Can only talk about work
            </div>
          </div>
        </motion.div>

        {/* Center arrow */}
        <div className="col-span-1 flex flex-col items-center justify-center gap-3">
          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            className="flex h-16 w-16 items-center justify-center rounded-full border border-[#FFDE2E]/50 bg-[#FFDE2E]/15 text-[#FFDE2E] shadow-[0_0_32px_rgba(255,222,46,0.2)]"
          >
            <ArrowRight className="h-8 w-8" />
          </motion.div>
          <span className="text-center font-mono text-[11px] font-bold tracking-[0.14em] text-[#FFDE2E] uppercase">
            REAL HANDS
          </span>
        </div>

        {/* Right: AI Operator with Terminal + Files + Browser/Computer Use */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, delay: 0.18 }}
          className="col-span-8 flex h-[480px] flex-col justify-between rounded-3xl border border-[#FFDE2E]/35 bg-[#171713] p-8 shadow-[0_24px_80px_rgba(0,0,0,0.5)]"
        >
          <div className="flex items-center justify-between">
            <div>
              <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#FFDE2E] uppercase">
                WHAT PROS KNOW
              </span>
              <h2 className="mt-1 font-display text-[32px] font-extrabold text-[#F7F6F1]">
                AI Connected to Your Computer
              </h2>
            </div>
            <span className="rounded-full border border-[#4ADE80]/35 bg-[#4ADE80]/10 px-4 py-1.5 font-mono text-xs font-semibold text-[#4ADE80]">
              LIVE EXECUTION ACCESS
            </span>
          </div>

          <div className="grid grid-cols-3 gap-5">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon;
              const isSelected = selectedId === cap.id;
              const isDimmed = selectedId !== null && !isSelected;

              return (
                <button
                  key={cap.id}
                  type="button"
                  onClick={() => setSelectedId(isSelected ? null : cap.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-6 text-left transition-all duration-200 ${
                    isSelected
                      ? 'scale-[1.02] border-[#FFDE2E] bg-[#1F1F1A] shadow-[0_0_35px_rgba(255,222,46,0.16)]'
                      : isDimmed
                        ? 'border-[#F7F6F1]/8 bg-[#0E0E0C]/60 opacity-45 hover:opacity-80'
                        : 'border-[#F7F6F1]/12 bg-[#0E0E0C] hover:border-[#FFDE2E]/50'
                  }`}
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#F7F6F1]/12 bg-[#171713]">
                      <Icon className="h-6 w-6" style={{ color: cap.color }} />
                    </div>
                    <h3 className="mt-5 font-display text-[25px] font-bold leading-snug text-[#F7F6F1]">
                      {cap.title}
                    </h3>
                    <p className="mt-3 text-[18px] leading-[1.4] text-[#9E9C8E]">
                      {cap.desc}
                    </p>
                  </div>

                  <div className="mt-5 rounded-lg border border-[#F7F6F1]/10 bg-[#171713] px-3 py-2 font-mono text-[12px] text-[#FFDE2E]">
                    {cap.cmd}
                  </div>
                </button>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Bottom real-world outputs bar */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.35 }}
        className="relative z-10 grid grid-cols-4 gap-5"
      >
        {OUTPUTS.map((out) => {
          const Icon = out.icon;
          return (
            <div
              key={out.label}
              className="flex items-center gap-4 rounded-2xl border border-[#F7F6F1]/10 bg-[#171713] px-6 py-4"
            >
              <Icon className="h-6 w-6 shrink-0 text-[#FFDE2E]" />
              <span className="font-display text-[20px] font-semibold text-[#F7F6F1]">
                {out.label}
              </span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}
