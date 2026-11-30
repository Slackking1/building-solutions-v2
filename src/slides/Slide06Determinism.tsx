import { useEffect, useRef } from 'react';

function LikelihoodCurveCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 760;
    const H = 205;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let t = 0;

    const render = () => {
      t += 0.025;
      ctx.fillStyle = '#141412';
      ctx.fillRect(0, 0, W, H);

      // Baseline
      ctx.strokeStyle = 'rgba(245, 244, 239, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(24, H - 36);
      ctx.lineTo(W - 24, H - 36);
      ctx.stroke();

      // Shimmering likelihood distribution curve
      const mean = W * 0.5 + Math.sin(t * 0.9) * 32;
      const sigma = 112 + Math.cos(t * 0.6) * 12;

      ctx.beginPath();
      ctx.moveTo(24, H - 36);
      for (let x = 24; x <= W - 24; x += 4) {
        const z = (x - mean) / sigma;
        const y = H - 36 - Math.exp(-0.5 * z * z) * 130;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W - 24, H - 36);
      ctx.closePath();

      const grad = ctx.createLinearGradient(0, 28, 0, H - 36);
      grad.addColorStop(0, 'rgba(255, 222, 46, 0.30)');
      grad.addColorStop(1, 'rgba(255, 222, 46, 0.02)');
      ctx.fillStyle = grad;
      ctx.fill();

      ctx.strokeStyle = '#FFDE2E';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      for (let x = 24; x <= W - 24; x += 4) {
        const z = (x - mean) / sigma;
        const y = H - 36 - Math.exp(-0.5 * z * z) * 130;
        if (x === 24) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Likelihood guesses landing across spread
      const guesses = [
        { offset: -130, label: '$1,420?' },
        { offset: -32, label: '$1,485?' },
        { offset: 54, label: '$1,490?' },
        { offset: 145, label: '$1,540?' },
      ];
      guesses.forEach((g, idx) => {
        const x = mean + g.offset + Math.sin(t * 1.7 + idx * 1.6) * 8;
        const z = (x - mean) / sigma;
        const y = H - 36 - Math.exp(-0.5 * z * z) * 130;
        ctx.fillStyle = idx === 1 ? '#FFDE2E' : 'rgba(245, 244, 239, 0.72)';
        ctx.beginPath();
        ctx.arc(x, y, idx === 1 ? 5.5 : 3.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#8F8D82';
        ctx.textAlign = 'center';
        ctx.fillText(g.label, x, H - 15);
      });

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#FFDE2E';
      ctx.textAlign = 'left';
      ctx.fillText('LIKELIHOOD CURVE · ANSWER CAN VARY EVERY RUN', 24, 24);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block h-[205px] w-full rounded-xl border border-[#F5F4EF]/10"
    />
  );
}

function DeterministicRailsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 760;
    const H = 205;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let t = 0;

    const rails = [
      { label: 'CALCULATOR', y: 54 },
      { label: 'PRICE LIST', y: 94 },
      { label: 'CHECKLIST', y: 134 },
      { label: 'APPROVAL', y: 174 },
    ];

    const render = () => {
      t += 0.018;
      ctx.fillStyle = '#141412';
      ctx.fillRect(0, 0, W, H);

      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillStyle = '#4ADE80';
      ctx.textAlign = 'left';
      ctx.fillText('DETERMINISTIC RAILS · EXACT · EVERY TIME', 24, 22);

      rails.forEach((rail, idx) => {
        ctx.strokeStyle = 'rgba(245, 244, 239, 0.14)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(28, rail.y);
        ctx.lineTo(W - 142, rail.y);
        ctx.stroke();

        const progress = (t * 0.44 + idx * 0.22) % 1;
        const px = 28 + progress * (W - 186);
        const passed = px > 395;

        ctx.fillStyle = passed ? '#4ADE80' : '#F5F4EF';
        ctx.fillRect(px - 6, rail.y - 6, 12, 12);

        // Rule box
        ctx.fillStyle = '#0A0A09';
        ctx.strokeStyle = passed ? '#4ADE80' : 'rgba(245, 244, 239, 0.28)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.roundRect(268, rail.y - 14, 152, 28, 6);
        ctx.fill();
        ctx.stroke();

        ctx.font = '700 11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#F5F4EF';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(rail.label, 344, rail.y);

        // Exact badge
        ctx.fillStyle = 'rgba(74, 222, 128, 0.14)';
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
        ctx.beginPath();
        ctx.roundRect(W - 132, rail.y - 12, 108, 24, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4ADE80';
        ctx.font = '700 10px "JetBrains Mono", monospace';
        ctx.fillText('EXACT ✓', W - 78, rail.y);
      });

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="block h-[205px] w-full rounded-xl border border-[#F5F4EF]/10"
    />
  );
}

export function Slide06Determinism() {
  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-24 py-14">
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            06 / 11 · SYSTEM DESIGN PRINCIPLE
          </span>
          <span className="font-mono text-[13px] tracking-[0.16em] text-[#8F8D82]/75 uppercase">
            RELIABILITY FIRST
          </span>
        </div>

        <h1 className="mt-5 font-display text-[66px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Use As Little{' '}
          <span className="text-[#FFDE2E]">AI</span> As Possible.
        </h1>

        <p className="mt-3 max-w-[1480px] text-[24px] leading-[1.42] text-[#8F8D82]">
          Build deterministic rules into every layer you can.{' '}
          <span className="text-[#F5F4EF]">
            Never ask AI to do math when a calculator exists.
          </span>
        </p>
      </div>

      {/* Crisp 2-column business-friendly visual */}
      <div className="my-auto grid grid-cols-2 divide-x divide-[#F5F4EF]/12 border-y border-[#F5F4EF]/12 py-7">
        {/* Left: Probabilistic (AI) */}
        <div className="flex flex-col justify-between pr-12">
          <div>
            <span className="font-mono text-[13px] font-bold tracking-[0.18em] text-[#FFDE2E] uppercase">
              PROBABILISTIC · AI (LIKELY, NOT GUARANTEED)
            </span>
            <h2 className="mt-2 font-display text-[34px] font-extrabold text-[#F5F4EF]">
              Where AI Shines
            </h2>
            <p className="mt-2.5 text-[21px] leading-[1.42] text-[#8F8D82]">
              Reading messy client messages, translating speech, brainstorming, and structuring rough notes.
            </p>
          </div>

          <div className="mt-5">
            <LikelihoodCurveCanvas />
          </div>

          <div className="mt-4 rounded-xl border border-[#FFDE2E]/25 bg-[#141412] px-5 py-3 font-mono text-[15px] text-[#F5F4EF]/90">
            Asking AI for an invoice total →{' '}
            <span className="font-bold text-[#FFDE2E]">guesses by likelihood</span>
          </div>
        </div>

        {/* Right: Deterministic (Rules & Tools) */}
        <div className="flex flex-col justify-between pl-12">
          <div>
            <span className="font-mono text-[13px] font-bold tracking-[0.18em] text-[#4ADE80] uppercase">
              DETERMINISTIC · RULES &amp; TOOLS (EXACT EVERY TIME)
            </span>
            <h2 className="mt-2 font-display text-[34px] font-extrabold text-[#F5F4EF]">
              Where Tools &amp; Rules Win
            </h2>
            <p className="mt-2.5 text-[21px] leading-[1.42] text-[#8F8D82]">
              <strong className="font-semibold text-[#F5F4EF]">A calculator</strong>, a fixed price list, a checklist, a calendar, and your approval click.
            </p>
          </div>

          <div className="mt-5">
            <DeterministicRailsCanvas />
          </div>

          <div className="mt-4 rounded-xl border border-[#4ADE80]/30 bg-[#141412] px-5 py-3 font-mono text-[15px] text-[#F5F4EF]/90">
            Using a calculator for an invoice total →{' '}
            <span className="font-bold text-[#4ADE80]">100% exact, every time</span>
          </div>
        </div>
      </div>

      {/* Bottom golden rule bar */}
      <div className="flex items-center justify-between rounded-2xl border border-[#FFDE2E]/40 bg-[#141412] px-9 py-5">
        <div className="flex items-center gap-5">
          <span className="h-9 w-1.5 rounded-full bg-[#FFDE2E]" />
          <p className="font-display text-[26px] font-bold tracking-[-0.015em] text-[#F5F4EF]">
            Push determinism into as many layers as possible —{' '}
            <span className="text-[#FFDE2E]">
              use AI only where the world is messy.
            </span>
          </p>
        </div>
        <span className="font-mono text-[13px] text-[#8F8D82]">06 / 11</span>
      </div>
    </div>
  );
}
