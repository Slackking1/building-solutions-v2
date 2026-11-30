import { Maximize2, X } from 'lucide-react';

export interface PortfolioItem {
  id: string;
  num: string;
  name: string;
  tag: string;
  image: string;
  description: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'ocplan',
    num: '01',
    name: 'OCplan',
    tag: 'STRUCTURAL ENGINEERING',
    image: './portfolio/ocplan-editor.png',
    description:
      'Structural engineering platform: 2D/3D editors, live calculations, and code-verified documentation.',
  },
  {
    id: 'ocvoice',
    num: '02',
    name: 'OCvoice',
    tag: 'LIVE CHURCH TRANSLATION',
    image: './portfolio/ocvoice-hero.png',
    description:
      'Live AI translation for churches in 60 languages — scan a QR code and listen or read on your phone.',
  },
  {
    id: 'ocassist',
    num: '03',
    name: 'OCassist',
    tag: 'PERSONAL ASSISTANT & CONTROL CENTER',
    image: './portfolio/ocassist-loop.jpg',
    description:
      'Our personal assistant & closed-loop control center — where AI works inside deterministic gates and feedback loops.',
  },
];

interface Slide04PortfolioProps {
  zoomedId: string | null;
  onZoom: (id: string | null) => void;
}

export function Slide04Portfolio({ zoomedId, onZoom }: Slide04PortfolioProps) {
  const zoomedItem = PORTFOLIO_ITEMS.find((p) => p.id === zoomedId) ?? null;

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-20 py-14">
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            04 / 11 · REAL PROOF
          </span>
          <span className="font-mono text-[13px] tracking-[0.16em] text-[#8F8D82]/80 uppercase">
            CLICK ANY SCREENSHOT TO ZOOM
          </span>
        </div>

        <h1 className="mt-6 font-display text-[64px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Three Systems <span className="text-[#FFDE2E]">Running Today.</span>
        </h1>
      </div>

      {/* 3 generous visual portfolio cards with REAL product screenshots */}
      <div className="my-auto grid grid-cols-3 gap-7">
        {PORTFOLIO_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onZoom(item.id)}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#F5F4EF]/12 bg-[#141412] text-left transition duration-200 hover:border-[#FFDE2E]/60"
          >
            {/* Screenshot stage */}
            <div className="relative h-[410px] w-full overflow-hidden border-b border-[#F5F4EF]/10 bg-[#0A0A09]">
              <img
                src={item.image}
                alt={`${item.name} product screenshot`}
                className="h-full w-full object-cover object-top transition duration-300 group-hover:scale-[1.03]"
              />
              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5F4EF]/20 bg-[#0A0A09]/80 text-[#F5F4EF] opacity-0 backdrop-blur-sm transition group-hover:opacity-100">
                <Maximize2 className="h-4 w-4 text-[#FFDE2E]" />
              </div>
            </div>

            {/* Clean caption */}
            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[12px] font-semibold tracking-[0.16em] text-[#8F8D82] uppercase">
                    {item.tag}
                  </span>
                  <span className="font-mono text-[13px] font-bold text-[#FFDE2E]">
                    {item.num}
                  </span>
                </div>

                <h2 className="mt-2 font-display text-[36px] font-extrabold tracking-[-0.02em] text-[#F5F4EF]">
                  {item.name}
                </h2>

                <p className="mt-3 text-[20px] leading-[1.45] text-[#8F8D82]">
                  {item.description}
                </p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between font-mono text-[13px] tracking-[0.14em] text-[#8F8D82]/75 uppercase">
        <span>REAL PRODUCTION SCREENSHOTS · CARPENTER, STRUCTURAL ENGINEER + AI</span>
        <span>04 / 11</span>
      </div>

      {/* Fullscreen Lightbox Zoom Overlay (Esc or click to close) */}
      {zoomedItem && (
        <div
          className="absolute inset-0 z-50 flex flex-col justify-between bg-[#0A0A09]/96 p-12 backdrop-blur-md"
          onClick={() => onZoom(null)}
          role="dialog"
          aria-label={`${zoomedItem.name} zoomed preview`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-baseline gap-5">
              <span className="font-mono text-[15px] font-bold text-[#FFDE2E]">
                {zoomedItem.num}
              </span>
              <h2 className="font-display text-[36px] font-extrabold text-[#F5F4EF]">
                {zoomedItem.name}
              </h2>
              <span className="text-[20px] text-[#8F8D82]">
                {zoomedItem.description}
              </span>
            </div>
            <button
              type="button"
              onClick={() => onZoom(null)}
              className="inline-flex items-center gap-2 rounded-full border border-[#F5F4EF]/20 bg-[#141412] px-4 py-2 font-mono text-[13px] text-[#F5F4EF] hover:border-[#FFDE2E] hover:text-[#FFDE2E]"
            >
              <X className="h-4 w-4" /> ESC · CLOSE
            </button>
          </div>

          <div
            className="mx-auto my-6 flex flex-1 items-center justify-center overflow-hidden rounded-2xl border border-[#F5F4EF]/14 bg-[#0A0A09]"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={zoomedItem.image}
              alt={`${zoomedItem.name} enlarged`}
              className="max-h-[840px] max-w-[1680px] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
