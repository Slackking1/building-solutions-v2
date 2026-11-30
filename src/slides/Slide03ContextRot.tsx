import { useEffect, useRef } from 'react';

export type ContextSlideMode = 'single' | 'subagents';
export type TeamScale = 5 | 15 | 40;

export interface ContextRotState {
  mode: ContextSlideMode;
  fillPct: number; // 0..100
  teamScale: TeamScale;
}

interface Slide03ContextRotProps {
  state: ContextRotState;
  onSetMode: (mode: ContextSlideMode) => void;
  onSetFill: (fillPct: number) => void;
  onSetTeamScale: (scale: TeamScale) => void;
}

export const ZONE_PRESETS = [
  { pct: 10, label: 'Tooling & Rules', range: '0–10%', color: '#FFDE2E' },
  { pct: 35, label: 'Peak Zone', range: '10–50%', color: '#4ADE80' },
  { pct: 72, label: 'Context Rot', range: '50–80%', color: '#F59E0B' },
  { pct: 94, label: 'Auto-Erase', range: '80–100%', color: '#EF4444' },
] as const;

export function reasoningQuality(pct: number): number {
  const x = Math.max(0, Math.min(100, pct));
  if (x <= 10) {
    // Baseline setup rises smoothly into peak
    return Math.round(78 + (x / 10) * 18);
  }
  if (x <= 50) {
    // Peak zone: high accuracy ~96% -> 90%
    const t = (x - 10) / 40;
    return Math.round(96 - t * t * 6);
  }
  if (x <= 80) {
    // Context Rot: steep degradation ~90% -> 42%
    const t = (x - 50) / 30;
    return Math.round(90 - (0.35 * t + 0.65 * t * t) * 48);
  }
  // Auto-Erase / Compaction collapse ~42% -> 14%
  const t = (x - 80) / 20;
  return Math.round(42 - Math.pow(t, 0.85) * 28);
}

function getZoneMeta(pct: number): {
  name: string;
  color: string;
  desc: string;
} {
  if (pct <= 10) {
    return {
      name: 'TOOLING & RULES',
      color: '#FFDE2E',
      desc: 'Baseline instructions & tools loaded cleanly at the foundation.',
    };
  }
  if (pct <= 50) {
    return {
      name: 'PEAK ZONE',
      color: '#4ADE80',
      desc: 'High reasoning accuracy. Clean, fast, sharp working memory.',
    };
  }
  if (pct <= 80) {
    return {
      name: 'CONTEXT ROT',
      color: '#F59E0B',
      desc: 'Memory grows cluttered. Signal blurs and reasoning degrades.',
    };
  }
  return {
    name: 'AUTO-ERASE',
    color: '#EF4444',
    desc: 'Memory full. Earliest rules and facts are erased to make room.',
  };
}

/**
 * Draws a crisp, unmistakable architectural side-profile human brain silhouette
 * centered around (cx, cy) scaled by `s` (default silhouette ~ 320w x 250h at s=1).
 */
function traceBrainPath(ctx: CanvasRenderingContext2D, cx: number, cy: number, s: number) {
  ctx.beginPath();
  // Start at base of frontal lobe (left-bottom) and trace clockwise around full cortex
  ctx.moveTo(cx - 118 * s, cy + 32 * s);
  // Frontal lobe curve (left -> top-left)
  ctx.bezierCurveTo(
    cx - 156 * s, cy + 16 * s,
    cx - 158 * s, cy - 52 * s,
    cx - 114 * s, cy - 86 * s
  );
  // Upper frontal -> parietal crown (top)
  ctx.bezierCurveTo(
    cx - 86 * s, cy - 118 * s,
    cx - 22 * s, cy - 128 * s,
    cx + 34 * s, cy - 116 * s
  );
  // Parietal -> occipital lobe (top-right -> far right)
  ctx.bezierCurveTo(
    cx + 96 * s, cy - 110 * s,
    cx + 150 * s, cy - 66 * s,
    cx + 152 * s, cy - 8 * s
  );
  // Occipital -> cerebellum tuck (right-bottom)
  ctx.bezierCurveTo(
    cx + 154 * s, cy + 36 * s,
    cx + 124 * s, cy + 68 * s,
    cx + 84 * s, cy + 72 * s
  );
  // Cerebellum rounded lower lobe
  ctx.bezierCurveTo(
    cx + 76 * s, cy + 94 * s,
    cx + 38 * s, cy + 104 * s,
    cx + 12 * s, cy + 84 * s
  );
  // Brainstem descent (clean architectural stem)
  ctx.lineTo(cx + 18 * s, cy + 124 * s);
  ctx.lineTo(cx - 12 * s, cy + 124 * s);
  ctx.lineTo(cx - 20 * s, cy + 74 * s);
  // Temporal lobe underside back to frontal base
  ctx.bezierCurveTo(
    cx - 56 * s, cy + 78 * s,
    cx - 94 * s, cy + 64 * s,
    cx - 118 * s, cy + 32 * s
  );
  ctx.closePath();
}

function drawBrainFolds(
  ctx: CanvasRenderingContext2D,
  cx: number,
  cy: number,
  s: number,
  strokeStyle: string,
  lineWidth = 1.6
) {
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';

  // Primary lateral sulcus (Sylvian fissure)
  ctx.beginPath();
  ctx.moveTo(cx - 82 * s, cy + 20 * s);
  ctx.bezierCurveTo(cx - 32 * s, cy + 4 * s, cx + 24 * s, cy - 8 * s, cx + 68 * s, cy - 22 * s);
  ctx.stroke();

  // Central sulcus
  ctx.beginPath();
  ctx.moveTo(cx - 4 * s, cy - 112 * s);
  ctx.bezierCurveTo(cx - 12 * s, cy - 72 * s, cx - 22 * s, cy - 38 * s, cx - 14 * s, cy - 4 * s);
  ctx.stroke();

  // Frontal fold
  ctx.beginPath();
  ctx.moveTo(cx - 114 * s, cy - 36 * s);
  ctx.bezierCurveTo(cx - 82 * s, cy - 44 * s, cx - 64 * s, cy - 22 * s, cx - 44 * s, cy - 34 * s);
  ctx.stroke();

  // Parietal/occipital fold
  ctx.beginPath();
  ctx.moveTo(cx + 34 * s, cy - 84 * s);
  ctx.bezierCurveTo(cx + 68 * s, cy - 76 * s, cx + 96 * s, cy - 50 * s, cx + 114 * s, cy - 18 * s);
  ctx.stroke();

  // Temporal / cerebellum fold
  ctx.beginPath();
  ctx.moveTo(cx + 16 * s, cy + 46 * s);
  ctx.bezierCurveTo(cx + 48 * s, cy + 42 * s, cx + 78 * s, cy + 52 * s, cx + 92 * s, cy + 66 * s);
  ctx.stroke();

  ctx.restore();
}

function SingleBrainCanvas({ fillPct }: { fillPct: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pctRef = useRef<number>(fillPct);

  useEffect(() => {
    pctRef.current = fillPct;
  }, [fillPct]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 690;
    const H = 485;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    // Deterministic clean neural nodes inside brain coordinates
    const cleanNodes = [
      { dx: -95, dy: 28, tier: 0 },
      { dx: -42, dy: 52, tier: 0 },
      { dx: 18, dy: 58, tier: 0 },
      { dx: 68, dy: 46, tier: 0 },
      { dx: -108, dy: -22, tier: 1 },
      { dx: -58, dy: -16, tier: 1 },
      { dx: -8, dy: -26, tier: 1 },
      { dx: 48, dy: -20, tier: 1 },
      { dx: 102, dy: -6, tier: 1 },
      { dx: -76, dy: -68, tier: 2 },
      { dx: -22, dy: -82, tier: 2 },
      { dx: 36, dy: -78, tier: 2 },
      { dx: 88, dy: -54, tier: 2 },
    ];

    let rafId = 0;
    let time = 0;
    let smoothPct = pctRef.current;

    const render = () => {
      time += 0.022;
      smoothPct += (pctRef.current - smoothPct) * 0.14;

      const cx = W * 0.5;
      const cy = H * 0.46;
      const s = 1.48;

      ctx.fillStyle = '#11110F';
      ctx.fillRect(0, 0, W, H);

      const rotFactor = Math.max(0, Math.min(1, (smoothPct - 50) / 30));
      const eraseFactor = Math.max(0, Math.min(1, (smoothPct - 80) / 18));

      // Ambient outer aura matching active zone
      const auraColor =
        smoothPct > 80
          ? 'rgba(239, 68, 68, 0.22)'
          : smoothPct > 50
            ? 'rgba(245, 158, 11, 0.16)'
            : smoothPct > 10
              ? 'rgba(74, 222, 128, 0.16)'
              : 'rgba(255, 222, 46, 0.14)';

      const halo = ctx.createRadialGradient(cx, cy, 24, cx, cy, 255);
      halo.addColorStop(0, auraColor);
      halo.addColorStop(1, 'rgba(17, 17, 15, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, 255, 0, Math.PI * 2);
      ctx.fill();

      // Clip inside brain silhouette to draw live fill levels & neural pathways
      ctx.save();
      traceBrainPath(ctx, cx, cy, s);
      ctx.fillStyle = '#0B0B0A';
      ctx.fill();
      ctx.clip();

      // Vertical fill bands from bottom of brain (yBottom) to top (yTop)
      const yBottom = cy + 124 * s;
      const yTop = cy - 126 * s;
      const span = yBottom - yTop;
      const fillTopY = yBottom - (smoothPct / 100) * span;

      // 1. 0–10% Tooling & Rules foundation band (fades into hollow static under Auto-Erase!)
      const y10 = yBottom - 0.14 * span;
      if (smoothPct > 0) {
        const bandTop = Math.max(fillTopY, y10);
        const fade = Math.max(0.12, 1 - eraseFactor * 0.88);
        ctx.fillStyle = `rgba(255, 222, 46, ${0.26 * fade})`;
        ctx.fillRect(cx - 240, bandTop, 480, yBottom - bandTop);
      }

      // 2. 10–50% Peak Zone emerald band
      const y50 = yBottom - 0.52 * span;
      if (smoothPct > 10) {
        const bandTop = Math.max(fillTopY, y50);
        const fade = Math.max(0.18, 1 - eraseFactor * 0.72 - rotFactor * 0.25);
        ctx.fillStyle = `rgba(74, 222, 128, ${0.22 * fade})`;
        ctx.fillRect(cx - 240, bandTop, 480, y10 - bandTop);
      }

      // 3. 50–80% Context Rot amber -> red band
      const y80 = yBottom - 0.8 * span;
      if (smoothPct > 50) {
        const bandTop = Math.max(fillTopY, y80);
        const grad = ctx.createLinearGradient(0, y50, 0, y80);
        grad.addColorStop(0, 'rgba(245, 158, 11, 0.24)');
        grad.addColorStop(1, 'rgba(239, 68, 68, 0.30)');
        ctx.fillStyle = grad;
        ctx.fillRect(cx - 240, bandTop, 480, y50 - bandTop);
      }

      // 4. 80–100% Auto-Erase red overload band
      if (smoothPct > 80) {
        ctx.fillStyle = `rgba(239, 68, 68, ${0.34 + Math.sin(time * 4) * 0.08})`;
        ctx.fillRect(cx - 240, fillTopY, 480, y80 - fillTopY);
      }

      // Clean neural pathways (bright in Peak, crowded in Rot, dissolving at bottom in Auto-Erase)
      for (let i = 0; i < cleanNodes.length; i++) {
        const a = cleanNodes[i];
        const ax = cx + a.dx * s;
        const ay = cy + a.dy * s;
        const isBase = a.tier === 0;
        const active = ay >= fillTopY - 12;
        if (!active) continue;

        // Connect to 2 neighbors
        for (const step of [1, 3]) {
          const b = cleanNodes[(i + step) % cleanNodes.length];
          const bx = cx + b.dx * s;
          const by = cy + b.dy * s;
          const dist = Math.hypot(bx - ax, by - ay);
          if (dist > 190) continue;

          ctx.save();
          if (isBase && eraseFactor > 0.1) {
            ctx.setLineDash([4, 6]);
            ctx.strokeStyle = `rgba(255, 222, 46, ${Math.max(0.12, 0.55 * (1 - eraseFactor))})`;
          } else if (smoothPct <= 50) {
            ctx.strokeStyle = isBase ? 'rgba(255, 222, 46, 0.65)' : 'rgba(74, 222, 128, 0.65)';
          } else {
            ctx.strokeStyle = `rgba(245, 158, 11, ${Math.max(0.18, 0.55 - rotFactor * 0.28)})`;
          }
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(ax, ay);
          ctx.lineTo(bx, by);
          ctx.stroke();
          ctx.restore();

          // Clean traveling signal pulse in Peak Zone
          if (smoothPct > 10 && smoothPct <= 55) {
            const p = (time * 0.55 + i * 0.23) % 1;
            const px = ax + (bx - ax) * p;
            const py = ay + (by - ay) * p;
            ctx.fillStyle = '#4ADE80';
            ctx.beginPath();
            ctx.arc(px, py, 2.8, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Node dot
        ctx.save();
        if (isBase && eraseFactor > 0.15) {
          ctx.strokeStyle = `rgba(255, 222, 46, ${Math.max(0.2, 1 - eraseFactor)})`;
          ctx.setLineDash([2, 3]);
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.arc(ax, ay, 5.5, 0, Math.PI * 2);
          ctx.stroke();
        } else {
          ctx.fillStyle = isBase
            ? '#FFDE2E'
            : smoothPct <= 50
              ? '#4ADE80'
              : smoothPct <= 80
                ? '#F59E0B'
                : '#EF4444';
          ctx.beginPath();
          ctx.arc(ax, ay, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      // Context Rot tangled clutter & noisy cross-talk arcs (visible above 50%)
      if (rotFactor > 0.02) {
        const clutterCount = Math.round(rotFactor * 46 + eraseFactor * 26);
        for (let k = 0; k < clutterCount; k++) {
          const ang1 = k * 2.39996 + time * (0.4 + (k % 5) * 0.08);
          const ang2 = ang1 + 1.4 + Math.sin(time + k) * 0.5;
          const r1 = 30 + ((k * 37) % 145);
          const r2 = 25 + ((k * 53) % 150);
          const x1 = cx + Math.cos(ang1) * r1 * 1.15;
          const y1 = cy - 28 + Math.sin(ang1) * r1 * 0.72;
          const x2 = cx + Math.cos(ang2) * r2 * 1.15;
          const y2 = cy - 28 + Math.sin(ang2) * r2 * 0.72;

          ctx.strokeStyle =
            k % 3 === 0
              ? `rgba(239, 68, 68, ${0.18 + rotFactor * 0.38})`
              : `rgba(245, 158, 11, ${0.14 + rotFactor * 0.28})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.quadraticCurveTo(cx + Math.sin(k + time) * 40, cy - 30, x2, y2);
          ctx.stroke();

          ctx.fillStyle = k % 2 === 0 ? 'rgba(239, 68, 68, 0.75)' : 'rgba(245, 158, 11, 0.65)';
          ctx.beginPath();
          ctx.arc(x1, y1, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Auto-Erase static dissolve in the earliest memory band (bottom of brain)
      if (eraseFactor > 0.05) {
        ctx.save();
        for (let m = 0; m < 28; m++) {
          const sx = cx - 150 + ((m * 47 + Math.floor(time * 24)) % 300);
          const sy = y10 + ((m * 29) % Math.max(12, yBottom - y10));
          ctx.fillStyle = `rgba(245, 244, 239, ${0.14 * eraseFactor})`;
          ctx.fillRect(sx, sy, 14, 2);
        }
        ctx.restore();
      }

      // Crisp horizontal fill waterline inside brain
      ctx.save();
      ctx.strokeStyle =
        smoothPct > 80
          ? '#EF4444'
          : smoothPct > 50
            ? '#F59E0B'
            : smoothPct > 10
              ? '#4ADE80'
              : '#FFDE2E';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.moveTo(cx - 230, fillTopY);
      ctx.lineTo(cx + 230, fillTopY);
      ctx.stroke();
      ctx.restore();

      ctx.restore(); // end clip

      // Crisp brain outline & anatomical folds on top
      const outlineColor =
        smoothPct > 80
          ? '#EF4444'
          : smoothPct > 50
            ? '#F59E0B'
            : smoothPct > 10
              ? '#4ADE80'
              : '#FFDE2E';

      drawBrainFolds(ctx, cx, cy, s, 'rgba(245, 244, 239, 0.22)', 1.6);

      ctx.save();
      traceBrainPath(ctx, cx, cy, s);
      ctx.strokeStyle = outlineColor;
      ctx.lineWidth = 2.8;
      ctx.stroke();
      ctx.restore();

      // Auto-Erase overlay warning pill across bottom of brain when >= 80%
      if (eraseFactor > 0.08) {
        ctx.save();
        const warnW = 310;
        const warnH = 34;
        const wx = cx - warnW / 2;
        const wy = cy + 92;
        ctx.fillStyle = 'rgba(10, 10, 9, 0.92)';
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.roundRect(wx, wy, warnW, warnH, 999);
        ctx.fill();
        ctx.stroke();

        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillStyle = '#EF4444';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('⚠ ERASING EARLIER MEMORY', cx, wy + warnH / 2);
        ctx.restore();
      }

      // Top-left panel tag
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#8F8D82';
      ctx.textAlign = 'left';
      ctx.fillText('AI WORKING MEMORY', 24, 30);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="block h-[485px] w-full" />;
}

function PerformanceCurveCanvas({ fillPct }: { fillPct: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pctRef = useRef<number>(fillPct);

  useEffect(() => {
    pctRef.current = fillPct;
  }, [fillPct]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 990;
    const H = 370;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const padL = 78;
    const padR = 32;
    const padT = 56;
    const padB = 54;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;

    const xOf = (pct: number) => padL + (pct / 100) * plotW;
    const yOf = (q: number) => padT + (1 - q / 100) * plotH;

    let rafId = 0;
    let time = 0;
    let smoothPct = pctRef.current;

    const zones = [
      { from: 0, to: 10, name: 'TOOLING', sub: '0–10%', fill: 'rgba(255, 222, 46, 0.08)', text: '#FFDE2E' },
      { from: 10, to: 50, name: 'PEAK ZONE', sub: '10–50%', fill: 'rgba(74, 222, 128, 0.09)', text: '#4ADE80' },
      { from: 50, to: 80, name: 'CONTEXT ROT', sub: '50–80%', fill: 'rgba(245, 158, 11, 0.09)', text: '#F59E0B' },
      { from: 80, to: 100, name: 'AUTO-ERASE', sub: '80–100%', fill: 'rgba(239, 68, 68, 0.12)', text: '#EF4444' },
    ];

    const render = () => {
      time += 0.04;
      smoothPct += (pctRef.current - smoothPct) * 0.16;

      ctx.fillStyle = '#11110F';
      ctx.fillRect(0, 0, W, H);

      // 4 shaded background zones + top labels
      for (const z of zones) {
        const x0 = xOf(z.from);
        const x1 = xOf(z.to);
        ctx.fillStyle = z.fill;
        ctx.fillRect(x0, padT, x1 - x0, plotH);

        // Vertical zone divider
        if (z.from > 0) {
          ctx.strokeStyle = 'rgba(245, 244, 239, 0.14)';
          ctx.lineWidth = 1;
          ctx.setLineDash([4, 5]);
          ctx.beginPath();
          ctx.moveTo(x0, padT);
          ctx.lineTo(x0, padT + plotH);
          ctx.stroke();
          ctx.setLineDash([]);
        }

        // Zone label cleanly centered above plot
        const midX = (x0 + x1) / 2;
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = z.text;
        ctx.textAlign = 'center';
        ctx.fillText(z.name, midX, 24);

        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#8F8D82';
        ctx.fillText(z.sub, midX, 42);
      }

      // Horizontal subtle Y grid lines (25%, 50%, 75%, 100%)
      for (const q of [25, 50, 75, 100]) {
        const y = yOf(q);
        ctx.strokeStyle = 'rgba(245, 244, 239, 0.06)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padL, y);
        ctx.lineTo(W - padR, y);
        ctx.stroke();

        ctx.font = '500 11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#8F8D82';
        ctx.textAlign = 'right';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${q}%`, padL - 12, y);
      }

      // Axes border
      ctx.strokeStyle = 'rgba(245, 244, 239, 0.18)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(padL, padT);
      ctx.lineTo(padL, padT + plotH);
      ctx.lineTo(W - padR, padT + plotH);
      ctx.stroke();

      // Axis titles
      ctx.save();
      ctx.translate(22, padT + plotH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#8F8D82';
      ctx.textAlign = 'center';
      ctx.fillText('REASONING QUALITY', 0, 0);
      ctx.restore();

      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#8F8D82';
      ctx.textAlign = 'center';
      ctx.fillText('CONTEXT WINDOW USED (0% → 100%)', padL + plotW / 2, H - 14);

      // X ticks
      for (const tick of [0, 10, 50, 80, 100]) {
        ctx.font = '600 11px "JetBrains Mono", monospace';
        ctx.fillStyle = '#8F8D82';
        ctx.textAlign = 'center';
        ctx.fillText(`${tick}%`, xOf(tick), padT + plotH + 18);
      }

      // Draw full gradient performance curve
      const curveGrad = ctx.createLinearGradient(padL, 0, W - padR, 0);
      curveGrad.addColorStop(0, '#FFDE2E');
      curveGrad.addColorStop(0.12, '#4ADE80');
      curveGrad.addColorStop(0.5, '#4ADE80');
      curveGrad.addColorStop(0.75, '#F59E0B');
      curveGrad.addColorStop(0.84, '#EF4444');
      curveGrad.addColorStop(1, '#EF4444');

      ctx.save();
      ctx.strokeStyle = curveGrad;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      for (let p = 0; p <= 100; p += 1) {
        const x = xOf(p);
        const y = yOf(reasoningQuality(p));
        if (p === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.restore();

      // Live vertical cursor & glowing tracker dot at smoothPct
      const curQ = reasoningQuality(smoothPct);
      const curX = xOf(smoothPct);
      const curY = yOf(curQ);
      const dotColor =
        smoothPct > 80
          ? '#EF4444'
          : smoothPct > 50
            ? '#F59E0B'
            : smoothPct > 10
              ? '#4ADE80'
              : '#FFDE2E';

      ctx.save();
      ctx.strokeStyle = dotColor;
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(curX, padT);
      ctx.lineTo(curX, padT + plotH);
      ctx.stroke();
      ctx.setLineDash([]);

      // Glow ring
      const pulse = 13 + Math.sin(time * 2) * 3;
      const g = ctx.createRadialGradient(curX, curY, 3, curX, curY, pulse + 8);
      g.addColorStop(0, dotColor);
      g.addColorStop(1, 'rgba(17, 17, 15, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(curX, curY, pulse + 8, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#0A0A09';
      ctx.strokeStyle = dotColor;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(curX, curY, 7.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Auto-positioned callout pill next to tracker dot (never clips right edge!)
      const pillText = `${Math.round(smoothPct)}% USED → ${curQ}% QUALITY`;
      ctx.font = '700 13px "JetBrains Mono", monospace';
      const pillW = ctx.measureText(pillText).width + 26;
      const pillH = 30;
      const flipLeft = smoothPct > 62;
      const pillX = flipLeft ? curX - pillW - 16 : curX + 16;
      const pillY = Math.max(padT + 8, Math.min(padT + plotH - pillH - 8, curY - pillH / 2));

      ctx.fillStyle = 'rgba(10, 10, 9, 0.94)';
      ctx.strokeStyle = dotColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, 8);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = dotColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(pillText, pillX + pillW / 2, pillY + pillH / 2);
      ctx.restore();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="block h-[370px] w-full" />;
}

function MiniBrainIcon({ pct, overloaded = false }: { pct: number; overloaded?: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 132;
    const H = 108;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const cx = W * 0.5;
    const cy = H * 0.48;
    const s = 0.34;

    ctx.clearRect(0, 0, W, H);

    ctx.save();
    traceBrainPath(ctx, cx, cy, s);
    ctx.fillStyle = '#0B0B0A';
    ctx.fill();
    ctx.clip();

    const yBottom = cy + 124 * s;
    const yTop = cy - 126 * s;
    const fillTop = yBottom - (pct / 100) * (yBottom - yTop);

    ctx.fillStyle = overloaded ? 'rgba(239, 68, 68, 0.35)' : 'rgba(74, 222, 128, 0.30)';
    ctx.fillRect(0, fillTop, W, yBottom - fillTop);
    ctx.restore();

    drawBrainFolds(
      ctx,
      cx,
      cy,
      s,
      overloaded ? 'rgba(239, 68, 68, 0.45)' : 'rgba(74, 222, 128, 0.45)',
      1.1
    );

    traceBrainPath(ctx, cx, cy, s);
    ctx.strokeStyle = overloaded ? '#EF4444' : '#4ADE80';
    ctx.lineWidth = 2;
    ctx.stroke();
  }, [pct, overloaded]);

  return <canvas ref={canvasRef} className="block h-[108px] w-[132px]" />;
}

const SCALE_CONFIG: Record<
  TeamScale,
  {
    leaderPct: number;
    multiplier: string;
    subtitle: string;
  }
> = {
  5: {
    leaderPct: 24,
    multiplier: '5×',
    subtitle: '5 focused specialists — each discards ~78% raw research',
  },
  15: {
    leaderPct: 31,
    multiplier: '15×',
    subtitle: '15 parallel workers — heavy trials thrown away locally',
  },
  40: {
    leaderPct: 42,
    multiplier: '40×',
    subtitle: '40 disposable windows — Leader still calm in the green zone',
  },
};

const FIVE_AGENT_ROLES = [
  { id: '01', name: 'Research', load: 82, summary: '3 key facts' },
  { id: '02', name: 'Pricing', load: 76, summary: 'Verified table' },
  { id: '03', name: 'Design', load: 84, summary: 'Final layout' },
  { id: '04', name: 'Build', load: 79, summary: 'Clean diff' },
  { id: '05', name: 'Verify', load: 74, summary: 'All checks ✓' },
];

function ReturnStreamCanvas({ scale }: { scale: TeamScale }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 124;
    const H = 430;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const streamCount = scale === 5 ? 5 : scale === 15 ? 7 : 11;
    let rafId = 0;
    let t = 0;

    const render = () => {
      t += 0.025;
      ctx.clearRect(0, 0, W, H);

      const targetX = 8;
      const targetY = H * 0.48;

      for (let i = 0; i < streamCount; i++) {
        const startY = 34 + (i / Math.max(1, streamCount - 1)) * (H - 68);
        const startX = W - 6;

        // Subtle curved green return line (right -> left)
        ctx.strokeStyle = 'rgba(74, 222, 128, 0.28)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.bezierCurveTo(W * 0.55, startY, W * 0.45, targetY, targetX, targetY);
        ctx.stroke();

        // Moving tiny green distilled summary packet
        const u = (t * 0.55 + i * (1 / streamCount)) % 1;
        const inv = 1 - u;
        const px =
          inv * inv * inv * startX +
          3 * inv * inv * u * (W * 0.55) +
          3 * inv * u * u * (W * 0.45) +
          u * u * u * targetX;
        const py =
          inv * inv * inv * startY +
          3 * inv * inv * u * startY +
          3 * inv * u * u * targetY +
          u * u * u * targetY;

        const g = ctx.createRadialGradient(px, py, 1, px, py, 10);
        g.addColorStop(0, 'rgba(74, 222, 128, 0.95)');
        g.addColorStop(1, 'rgba(74, 222, 128, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, 10, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#F5F4EF';
        ctx.beginPath();
        ctx.arc(px, py, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [scale]);

  return <canvas ref={canvasRef} className="block h-[430px] w-full" />;
}

function LeaderBrainCanvas({ pct }: { pct: number }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pctRef = useRef<number>(pct);

  useEffect(() => {
    pctRef.current = pct;
  }, [pct]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 250;
    const H = 190;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let smoothPct = pctRef.current;
    let t = 0;

    const render = () => {
      t += 0.03;
      smoothPct += (pctRef.current - smoothPct) * 0.14;

      const cx = W * 0.5;
      const cy = H * 0.48;
      const s = 0.62;

      ctx.clearRect(0, 0, W, H);

      const halo = ctx.createRadialGradient(cx, cy, 12, cx, cy, 105);
      halo.addColorStop(0, 'rgba(74, 222, 128, 0.22)');
      halo.addColorStop(1, 'rgba(17, 17, 15, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, 105, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      traceBrainPath(ctx, cx, cy, s);
      ctx.fillStyle = '#0B0B0A';
      ctx.fill();
      ctx.clip();

      const yBottom = cy + 124 * s;
      const yTop = cy - 126 * s;
      const fillTop = yBottom - (smoothPct / 100) * (yBottom - yTop);

      ctx.fillStyle = 'rgba(74, 222, 128, 0.28)';
      ctx.fillRect(0, fillTop, W, yBottom - fillTop);

      // Gentle green waterline
      ctx.strokeStyle = '#4ADE80';
      ctx.lineWidth = 1.6;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, fillTop);
      ctx.lineTo(W, fillTop);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();

      drawBrainFolds(ctx, cx, cy, s, 'rgba(74, 222, 128, 0.45)', 1.3);

      ctx.save();
      traceBrainPath(ctx, cx, cy, s);
      ctx.strokeStyle = '#4ADE80';
      ctx.lineWidth = 2.4;
      ctx.stroke();
      ctx.restore();

      // Gentle breathing ring
      ctx.strokeStyle = `rgba(74, 222, 128, ${0.14 + Math.sin(t) * 0.06})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(cx, cy, 86 + Math.sin(t) * 3, 0, Math.PI * 2);
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="block h-[190px] w-[250px]" />;
}

function SubAgentsView({
  teamScale,
  onSetTeamScale,
}: {
  teamScale: TeamScale;
  onSetTeamScale: (scale: TeamScale) => void;
}) {
  const cfg = SCALE_CONFIG[teamScale];

  return (
    <div className="flex h-[628px] w-full flex-col justify-between gap-4">
      <div className="grid flex-1 grid-cols-12 items-stretch gap-3">
        {/* LEFT (4 cols): The Leader Brain (Coordinator) + Live Multiplier Readout */}
        <div className="col-span-4 flex flex-col justify-between rounded-2xl border border-[#4ADE80]/35 bg-[#11110F] p-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[12px] font-bold tracking-[0.16em] text-[#4ADE80] uppercase">
              LEADER / COORDINATOR
            </span>
            <span className="rounded-full border border-[#4ADE80]/45 bg-[#4ADE80]/12 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#4ADE80]">
              IN SWEET SPOT ✓
            </span>
          </div>

          <div className="flex flex-col items-center text-center">
            <LeaderBrainCanvas pct={cfg.leaderPct} />
            <p className="mt-1 max-w-[440px] text-[17px] leading-[1.38] text-[#F5F4EF]/85">
              Decides from distilled summaries.{' '}
              <span className="text-[#8F8D82]">Never drowns in raw research.</span>
            </p>
          </div>

          {/* Leader 0–100% memory bar staying inside green Sweet Spot */}
          <div>
            <div className="relative h-3.5 w-full overflow-hidden rounded-full bg-[#0A0A09] ring-1 ring-[#F5F4EF]/14">
              <div
                className="absolute inset-y-0 bg-[#4ADE80]/18"
                style={{ left: '10%', width: '40%' }}
              />
              <div
                className="h-full rounded-full bg-[#4ADE80] transition-all duration-300"
                style={{ width: `${cfg.leaderPct}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="font-bold text-[#4ADE80]">
                {cfg.leaderPct}% USED (10–50% PEAK)
              </span>
              <span className="text-[#8F8D82]">STILL SHARP</span>
            </div>
          </div>

          {/* Live Multiplier Readout Box */}
          <div className="grid grid-cols-2 gap-3 border-t border-[#F5F4EF]/10 pt-4">
            <div className="rounded-xl border border-[#FFDE2E]/30 bg-[#141412] px-4 py-3">
              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#8F8D82] uppercase">
                DISPOSABLE CAPACITY
              </div>
              <div className="mt-1 font-display text-[36px] font-black leading-none text-[#FFDE2E]">
                {cfg.multiplier}
              </div>
            </div>
            <div className="rounded-xl border border-[#4ADE80]/30 bg-[#141412] px-4 py-3">
              <div className="font-mono text-[10px] font-semibold tracking-[0.12em] text-[#8F8D82] uppercase">
                LEADER MEMORY
              </div>
              <div className="mt-1 font-display text-[36px] font-black leading-none text-[#4ADE80]">
                {cfg.leaderPct}%
              </div>
            </div>
          </div>
        </div>

        {/* CENTER (1 col): Animated Return Stream (TINY SUMMARY BACK) */}
        <div className="col-span-1 flex flex-col items-center justify-center">
          <span className="mb-1 text-center font-mono text-[10px] font-bold leading-tight tracking-[0.12em] text-[#4ADE80] uppercase">
            ← TINY
            <br />
            SUMMARY
            <br />
            BACK
          </span>
          <ReturnStreamCanvas scale={teamScale} />
        </div>

        {/* RIGHT (7 cols): Disposable Sub-Agent Grid (5 / 15 / 40 Agents) */}
        <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-[#F5F4EF]/12 bg-[#11110F] p-6">
          {/* Top bar with Team Scale selector (5 / 15 / 40 + KEY: T) */}
          <div className="flex items-center justify-between gap-3">
            <div>
              <span className="font-mono text-[12px] font-bold tracking-[0.15em] text-[#FFDE2E] uppercase">
                DISPOSABLE SUB-AGENT WINDOWS
              </span>
              <p className="mt-0.5 text-[15px] text-[#8F8D82]">{cfg.subtitle}</p>
            </div>

            <div className="flex items-center gap-2">
              <div className="inline-flex items-center gap-1 rounded-full border border-[#F5F4EF]/14 bg-[#141412] p-1">
                {([5, 15, 40] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => onSetTeamScale(n)}
                    className={`rounded-full px-3.5 py-1 font-mono text-[12px] font-bold transition ${
                      teamScale === n
                        ? 'bg-[#FFDE2E] text-[#0A0A09]'
                        : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                    }`}
                  >
                    {n} Agents
                  </button>
                ))}
              </div>
              <span className="rounded-full border border-[#F5F4EF]/14 bg-[#141412] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#FFDE2E]">
                T
              </span>
            </div>
          </div>

          {/* Dynamic Scaling Grid */}
          <div className="my-4 flex-1">
            {teamScale === 5 && (
              <div className="grid h-full grid-cols-5 gap-3">
                {FIVE_AGENT_ROLES.map((a) => (
                  <div
                    key={a.id}
                    className="flex flex-col justify-between rounded-xl border border-[#F5F4EF]/12 bg-[#161613] p-4"
                  >
                    <div className="flex items-center justify-between font-mono text-[11px]">
                      <span className="text-[#8F8D82]">A-{a.id}</span>
                      <span className="font-bold text-[#F59E0B]">{a.load}%</span>
                    </div>

                    <div className="flex flex-col items-center text-center">
                      <MiniBrainIcon pct={a.load} overloaded />
                      <div className="mt-2 font-display text-[20px] font-extrabold text-[#F5F4EF]">
                        {a.name}
                      </div>
                      <span className="mt-1 font-mono text-[10px] text-[#8F8D82]">
                        heavy research discarded
                      </span>
                    </div>

                    <div className="space-y-2">
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[#0A0A09]">
                        <div
                          className="h-full rounded-full bg-[#F59E0B]/80"
                          style={{ width: `${a.load}%` }}
                        />
                      </div>
                      <div className="rounded-md border border-[#4ADE80]/40 bg-[#4ADE80]/10 px-2 py-1 text-center font-mono text-[11px] font-bold text-[#4ADE80]">
                        ← {a.summary}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {teamScale === 15 && (
              <div className="grid h-full grid-cols-5 grid-rows-3 gap-2.5">
                {Array.from({ length: 15 }, (_, i) => {
                  const load = 72 + ((i * 7) % 15);
                  return (
                    <div
                      key={i}
                      className="flex flex-col justify-between rounded-xl border border-[#F5F4EF]/10 bg-[#161613] px-3.5 py-3"
                    >
                      <div className="flex items-center justify-between font-mono text-[11px]">
                        <span className="font-bold text-[#F5F4EF]">
                          AGENT {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="text-[#F59E0B]">{load}%</span>
                      </div>
                      <div className="my-1.5">
                        <div className="h-2 w-full overflow-hidden rounded-full bg-[#0A0A09]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EF4444]/85"
                            style={{ width: `${load}%` }}
                          />
                        </div>
                        <div className="mt-1 font-mono text-[9px] text-[#8F8D82]">
                          heavy research discarded
                        </div>
                      </div>
                      <div className="flex items-center justify-between font-mono text-[10px] font-bold text-[#4ADE80]">
                        <span>← summary</span>
                        <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {teamScale === 40 && (
              <div className="grid h-full grid-cols-8 grid-rows-5 gap-2">
                {Array.from({ length: 40 }, (_, i) => {
                  const load = 70 + ((i * 11) % 19);
                  return (
                    <div
                      key={i}
                      className="flex flex-col justify-between rounded-lg border border-[#F5F4EF]/10 bg-[#161613] px-2.5 py-2"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="text-[#8F8D82]">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#0A0A09]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EF4444]/90"
                          style={{ width: `${load}%` }}
                        />
                      </div>
                      <div className="flex items-center justify-between font-mono text-[9px]">
                        <span className="text-[#F59E0B]/85">{load}%</span>
                        <span className="text-[#4ADE80]">→ 1%</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Compact legend strip */}
          <div className="flex items-center justify-between border-t border-[#F5F4EF]/10 pt-3 font-mono text-[11px] text-[#8F8D82]">
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-2">
                <span className="h-2 w-5 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#EF4444]" />
                70–88% disposable work (heavy research discarded)
              </span>
              <span className="inline-flex items-center gap-2 text-[#4ADE80]">
                <span className="h-2 w-2 rounded-full bg-[#4ADE80]" />
                ~1% distilled summary sent to Leader
              </span>
            </div>
            <span>PRESS T · CYCLE 5 / 15 / 40</span>
          </div>
        </div>
      </div>

      {/* Bottom Punchline Banner connecting AI to real-life leadership */}
      <div className="flex items-center justify-between rounded-2xl border border-[#4ADE80]/40 bg-[#141412] px-8 py-4">
        <div className="flex items-center gap-5">
          <span className="h-9 w-1.5 shrink-0 rounded-full bg-[#4ADE80]" />
          <p className="font-display text-[23px] font-bold tracking-[-0.015em] text-[#F5F4EF]">
            Good AI architecture is real-life leadership:{' '}
            <span className="text-[#4ADE80]">
              delegate the heavy research, return short summaries, and keep the decision-maker&apos;s mind clear.
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export function Slide03ContextRot({
  state,
  onSetMode,
  onSetFill,
  onSetTeamScale,
}: Slide03ContextRotProps) {
  const { mode, fillPct, teamScale } = state;
  const quality = reasoningQuality(fillPct);
  const zone = getZoneMeta(fillPct);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-20 py-12">
      {/* Header + Mode Switch */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            03 / 11 · AI BASICS
          </span>

          {/* Clean Mode A / Mode B pill switch (hotkey M) */}
          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1 rounded-full border border-[#F5F4EF]/14 bg-[#141412] p-1">
              <button
                type="button"
                onClick={() => onSetMode('single')}
                className={`rounded-full px-4 py-1.5 font-mono text-[13px] font-semibold transition ${
                  mode === 'single'
                    ? 'bg-[#FFDE2E] text-[#0A0A09]'
                    : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                Single Brain · Context Rot
              </button>
              <button
                type="button"
                onClick={() => onSetMode('subagents')}
                className={`rounded-full px-4 py-1.5 font-mono text-[13px] font-semibold transition ${
                  mode === 'subagents'
                    ? 'bg-[#4ADE80] text-[#0A0A09]'
                    : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                Sub-Agents · Leadership Scale
              </button>
            </div>
            <span className="rounded-full border border-[#F5F4EF]/14 bg-[#141412] px-3 py-1.5 font-mono text-[12px] font-semibold text-[#FFDE2E]">
              KEY: M
            </span>
          </div>
        </div>

        <h1 className="mt-4 font-display text-[62px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Context &amp;{' '}
          <span style={{ color: mode === 'subagents' ? '#4ADE80' : zone.color }}>
            Context Rot.
          </span>
        </h1>

        <p className="mt-2.5 max-w-[1520px] text-[23px] leading-[1.4] text-[#8F8D82]">
          {mode === 'subagents' ? (
            <>
              Multiply disposable working memory like a real-life leader.{' '}
              <span className="text-[#F5F4EF]">
                Sub-agents burn clutter in throwaway windows and pass back only short summaries.
              </span>
            </>
          ) : (
            <>
              An AI works like a brain with finite memory.{' '}
              <span className="text-[#F5F4EF]">
                Fill it past the sweet spot and performance degrades
              </span>{' '}
              — until it starts erasing what came first.
            </>
          )}
        </p>
      </div>

      {/* Main Content Area */}
      <div className="mt-5">
        {mode === 'subagents' ? (
          <SubAgentsView
            teamScale={teamScale}
            onSetTeamScale={onSetTeamScale}
          />
        ) : (
          <div className="grid h-[628px] grid-cols-12 gap-6">
            {/* LEFT (~42% -> 5 cols): Architectural Brain Visualization */}
            <div className="col-span-5 flex flex-col justify-between overflow-hidden rounded-2xl border border-[#F5F4EF]/12 bg-[#11110F]">
              <SingleBrainCanvas fillPct={fillPct} />

              {/* Crisp status strip inside brain panel */}
              <div className="flex items-center justify-between border-t border-[#F5F4EF]/10 bg-[#141412] px-7 py-4">
                <div>
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-[32px] font-extrabold leading-none"
                      style={{ color: zone.color }}
                    >
                      {fillPct}%
                    </span>
                    <span
                      className="rounded-full border px-3 py-1 font-mono text-[12px] font-bold tracking-[0.12em]"
                      style={{
                        color: zone.color,
                        borderColor: `${zone.color}66`,
                        backgroundColor: `${zone.color}18`,
                      }}
                    >
                      {zone.name}
                    </span>
                  </div>
                  <p className="mt-2 text-[16px] leading-[1.35] text-[#8F8D82]">
                    {zone.desc}
                  </p>
                </div>

                <div className="shrink-0 pl-4 text-right">
                  <div className="font-mono text-[11px] tracking-[0.14em] text-[#8F8D82] uppercase">
                    QUALITY
                  </div>
                  <div
                    className="font-mono text-[32px] font-extrabold leading-tight"
                    style={{ color: zone.color }}
                  >
                    {quality}%
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT (~58% -> 7 cols): Performance-vs-Context Curve + Segmented Bar + Controls */}
            <div className="col-span-7 flex flex-col justify-between rounded-2xl border border-[#F5F4EF]/12 bg-[#11110F] p-6">
              {/* 0% -> 100% Live Curve */}
              <div className="overflow-hidden rounded-xl border border-[#F5F4EF]/10">
                <PerformanceCurveCanvas fillPct={fillPct} />
              </div>

              {/* Segmented 0–100% Memory Bar + Smooth Draggable Slider */}
              <div className="mt-4">
                <div className="mb-2 flex items-center justify-between font-mono text-[12px] text-[#8F8D82]">
                  <span>DRAG OR CLICK ZONE TO FILL MEMORY</span>
                  <span style={{ color: zone.color }} className="font-bold">
                    {fillPct}% CONTEXT USED
                  </span>
                </div>

                {/* Segmented visual bar */}
                <div className="relative flex h-4 w-full overflow-hidden rounded-full bg-[#0A0A09] ring-1 ring-[#F5F4EF]/14">
                  <div className="h-full border-r border-[#0A0A09]" style={{ width: '10%', backgroundColor: 'rgba(255,222,46,0.28)' }} />
                  <div className="h-full border-r border-[#0A0A09]" style={{ width: '40%', backgroundColor: 'rgba(74,222,128,0.24)' }} />
                  <div className="h-full border-r border-[#0A0A09]" style={{ width: '30%', backgroundColor: 'rgba(245,158,11,0.24)' }} />
                  <div className="h-full" style={{ width: '20%', backgroundColor: 'rgba(239,68,68,0.28)' }} />

                  {/* Solid active fill overlay */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-0 rounded-full transition-all duration-150"
                    style={{
                      width: `${fillPct}%`,
                      backgroundColor: zone.color,
                      opacity: 0.85,
                    }}
                  />
                </div>

                {/* Interactive smooth range slider */}
                <input
                  type="range"
                  min={5}
                  max={98}
                  value={fillPct}
                  onChange={(e) => onSetFill(Number(e.target.value))}
                  aria-label="Context window fill percentage"
                  className="mt-2.5 h-2 w-full cursor-pointer accent-[#FFDE2E]"
                />
              </div>

              {/* 4 Instant Zone Preset Buttons */}
              <div className="mt-3 grid grid-cols-4 gap-3">
                {ZONE_PRESETS.map((preset) => {
                  const isActive = Math.abs(fillPct - preset.pct) <= 8;
                  return (
                    <button
                      key={preset.pct}
                      type="button"
                      onClick={() => onSetFill(preset.pct)}
                      className={`rounded-xl border px-3.5 py-3 text-left transition ${
                        isActive
                          ? 'bg-[#1A1A16]'
                          : 'border-[#F5F4EF]/10 bg-[#141412] hover:border-[#F5F4EF]/30'
                      }`}
                      style={
                        isActive
                          ? { borderColor: preset.color }
                          : undefined
                      }
                    >
                      <div className="flex items-center justify-between font-mono text-[12px]">
                        <span style={{ color: preset.color }} className="font-bold">
                          {preset.pct}%
                        </span>
                        <span className="text-[#8F8D82]">{preset.range}</span>
                      </div>
                      <div className="mt-1 font-display text-[16px] font-bold text-[#F5F4EF]">
                        {preset.label}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-3 flex items-center justify-between font-mono text-[12px] tracking-[0.12em] text-[#8F8D82] uppercase">
        <span>
          {mode === 'subagents'
            ? 'HOTKEYS: T (CYCLE 5 / 15 / 40 AGENTS) · M (BACK TO SINGLE BRAIN)'
            : 'HOTKEYS: A (STEP ZONES 10→35→72→94%) · S (ROT 75%) · C (PEAK 30%) · M (LEADERSHIP SCALE)'}
        </span>
        <span>ILLUSTRATIVE CURVE · NOT MEASURED · 03 / 11</span>
      </div>
    </div>
  );
}
