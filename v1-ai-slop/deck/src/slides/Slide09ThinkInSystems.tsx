import { motion } from 'framer-motion';
import { SlideHeader } from '../components/SlideHeader';

export function Slide09ThinkInSystems() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] px-24 py-16">
      {/* Subtle architectural focal glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 55% 48% at 50% 52%, rgba(255, 222, 46, 0.09) 0%, rgba(255, 222, 46, 0.02) 48%, transparent 78%)',
        }}
      />

      <div className="relative z-10">
        <SlideHeader tag="09 · THINK IN SYSTEMS" rightLabel="RUKA HUB KEY QUESTION" />
      </div>

      {/* Center dramatic single-statement keynote reveal */}
      <div className="relative z-10 mx-auto flex max-w-[1560px] flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-12 inline-flex items-center gap-3 rounded-full border border-[#F7F6F1]/12 bg-[#171713] px-7 py-3"
        >
          <span className="font-mono text-[16px] tracking-[0.06em] text-[#9E9C8E]">
            &ldquo;How can technology help ordinary people solve extraordinary problems?&rdquo;
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, delay: 0.06 }}
          className="font-display text-[76px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#F7F6F1]/75"
        >
          Stop asking a chat for favors.
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.14 }}
          className="mt-5 font-display text-[82px] font-black leading-[1.06] tracking-[-0.035em] text-[#F7F6F1]"
        >
          Start building{' '}
          <span className="text-[#FFDE2E]">repeatable systems.</span>
        </motion.h2>
      </div>

      {/* Minimal keynote signature footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#F7F6F1]/10 pt-6 font-mono text-[15px] tracking-[0.14em] text-[#9E9C8E] uppercase">
        <span>DANIEL BO OLESEN</span>
        <span className="text-[#FFDE2E]">BUILDING SOLUTIONS, NOT JUST SOFTWARE</span>
        <span>KUTAISI · 30 NOV 2026</span>
      </div>
    </div>
  );
}
