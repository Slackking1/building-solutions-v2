import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import QRCode from 'qrcode';
import { ExternalLink, Sparkles } from 'lucide-react';
import { SlideHeader } from '../components/SlideHeader';
import { STARTER_KIT_URL } from '../data/slides';

const KIT_PILLS = [
  { num: '01', title: 'From Chat to Systems' },
  { num: '02', title: 'Context & Feedback Loops' },
  { num: '03', title: 'Trigger Words Playbook' },
  { num: '04', title: 'Tools Beyond Chat (Hermes & Terminal AI)' },
  { num: '05', title: 'Your First 30-Min System' },
];

export function Slide10ScanAndBuild() {
  const [qrDataUrl, setQrDataUrl] = useState<string>('');

  useEffect(() => {
    let cancelled = false;
    QRCode.toDataURL(STARTER_KIT_URL, {
      errorCorrectionLevel: 'M',
      margin: 4,
      width: 1024,
      color: {
        dark: '#000000',
        light: '#FFFFFF',
      },
    })
      .then((url) => {
        if (!cancelled) setQrDataUrl(url);
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0E0E0C] bg-arch-grid px-20 py-14">
      <div className="pointer-events-none absolute inset-0 bg-ruka-glow" />

      <div className="relative z-10">
        <SlideHeader tag="10 · SCAN & BUILD TODAY" rightLabel="FREE GITHUB STARTER KIT" />
      </div>

      {/* Main 2-column hero layout */}
      <div className="relative z-10 grid flex-1 grid-cols-12 items-center gap-14 py-6">
        {/* Left: Copy + URL + 5 Starter Kit pill previews */}
        <div className="col-span-7 flex flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex w-fit items-center gap-2 rounded-full border border-[#4ADE80]/35 bg-[#4ADE80]/10 px-4 py-1.5 font-mono text-sm font-semibold tracking-[0.12em] text-[#4ADE80] uppercase"
          >
            <Sparkles className="h-4 w-4" />
            READY ON MOBILE RIGHT NOW
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="mt-6 font-display text-[76px] font-black leading-[1.03] tracking-[-0.035em] text-[#F7F6F1]"
          >
            Scan &amp; Build{' '}
            <span className="text-[#FFDE2E]">Today.</span>
          </motion.h1>

          <p className="mt-5 max-w-[780px] text-[26px] leading-[1.42] text-[#9E9C8E]">
            Five zero-fluff guides, the exact trigger words from this talk, and a 30-minute blueprint to build your first system.
          </p>

          {/* Readable URL badge */}
          <div className="mt-8 inline-flex w-fit max-w-full items-center gap-3 rounded-2xl border border-[#FFDE2E]/40 bg-[#171713] px-6 py-4">
            <ExternalLink className="h-5 w-5 shrink-0 text-[#FFDE2E]" />
            <span className="font-mono text-[18px] font-semibold tracking-tight text-[#F7F6F1] break-all">
              {STARTER_KIT_URL}
            </span>
          </div>

          {/* 5 pill previews of what's inside the Starter Kit */}
          <div className="mt-8">
            <span className="font-mono text-xs font-semibold tracking-[0.16em] text-[#9E9C8E] uppercase">
              INSIDE THE STARTER KIT
            </span>
            <div className="mt-4 flex flex-wrap gap-3">
              {KIT_PILLS.map((pill) => (
                <div
                  key={pill.num}
                  className="inline-flex items-center gap-3 rounded-full border border-[#F7F6F1]/14 bg-[#171713] px-5 py-2.5"
                >
                  <span className="font-mono text-sm font-bold text-[#FFDE2E]">
                    {pill.num}
                  </span>
                  <span className="text-[19px] font-medium text-[#F7F6F1]">
                    {pill.title}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Giant ultra-high-contrast scannable QR card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.14 }}
          className="col-span-5 flex flex-col items-center justify-center"
        >
          <div className="rounded-[36px] border-4 border-[#FFDE2E] bg-[#FFFFFF] p-7 shadow-[0_32px_100px_rgba(0,0,0,0.75)]">
            {qrDataUrl ? (
              <img
                src={qrDataUrl}
                alt={`QR code linking to ${STARTER_KIT_URL}`}
                data-qr-url={STARTER_KIT_URL}
                className="block h-[470px] w-[470px]"
                style={{ imageRendering: 'pixelated' }}
              />
            ) : (
              <div className="flex h-[470px] w-[470px] items-center justify-center bg-white font-mono text-sm text-black">
                Generating QR…
              </div>
            )}
          </div>

          <div className="mt-6 flex items-center gap-3 font-mono text-[15px] font-semibold tracking-[0.16em] text-[#FFDE2E] uppercase">
            <span>POINT YOUR CAMERA</span>
            <span className="text-[#9E9C8E]">·</span>
            <span className="text-[#F7F6F1]">STARTER KIT + SLIDES</span>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="relative z-10 flex items-center justify-between border-t border-[#F7F6F1]/10 pt-5 font-mono text-[14px] tracking-[0.14em] text-[#9E9C8E] uppercase">
        <span>DANIEL BO OLESEN · THANK YOU, KUTAISI</span>
        <span>SEE YOU AT COFFEE &amp; NETWORKING</span>
      </div>
    </div>
  );
}
