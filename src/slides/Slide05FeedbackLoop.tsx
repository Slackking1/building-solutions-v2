import { useEffect, useRef } from 'react';

export type LoopMode = 'prompt' | 'context' | 'feedback';

interface Slide05Props {
  loopMode: LoopMode;
  onToggleMode: () => void;
  onSetMode: (mode: LoopMode) => void;
}

interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  firedBias: number;
  trail: Array<{ x: number; y: number }>;
  settled: boolean;
  hit: boolean;
  color: string;
}

interface FeedbackPulse {
  t: number; // 0 -> 1 from target back to emitter
  errorPx: number;
  sourceBias: number;
}

interface ImpactMark {
  y: number;
  hit: boolean;
  age: number;
}

export function Slide05FeedbackLoop({
  loopMode,
  onToggleMode,
  onSetMode,
}: Slide05Props) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const modeRef = useRef<LoopMode>(loopMode);

  useEffect(() => {
    modeRef.current = loopMode;
  }, [loopMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1728;
    const H = 648;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const emitterX = 210;
    const emitterY = 290;
    const targetX = 1485;
    const targetY = 290;
    const bullseyeRadius = 30;
    const gravity = 0.11;
    const speedX = 22.0;
    const flightFrames = (targetX - emitterX) / speedX;
    const idealVy = -0.5 * gravity * flightFrames;

    let projectiles: Projectile[] = [];
    let pulses: FeedbackPulse[] = [];
    let impacts: ImpactMark[] = [];
    let shotIndex = 0;
    let aimBiasVy = 0;
    let locked = false;
    let totalShots = 0;
    let totalHits = 0;
    let lastErrorPx = 0;
    let activeMode: LoopMode = modeRef.current;
    let lastFireMs = 0;
    let rafId = 0;

    const resetSim = (nextMode: LoopMode) => {
      activeMode = nextMode;
      projectiles = [];
      pulses = [];
      impacts = [];
      shotIndex = 0;
      totalShots = 0;
      totalHits = 0;
      lastErrorPx = 0;
      locked = false;
      // Step 3 starts with a visible narrowed-context drift so shot 1 calibrates into 95-100% green lock!
      aimBiasVy = nextMode === 'feedback' ? -1.45 : 0;
      lastFireMs = 0;
    };

    resetSim(modeRef.current);

    // Deterministic calibrated offset patterns so live telemetry naturally lands near ~50% (Step 1) and ~75% (Step 2)
    // With flightFrames ≈ 58, |vyOffset| <= 0.50 lands inside bullseyeRadius (30px); |vyOffset| > 0.75 misses cleanly.
    const promptOffsets = [-2.55, 0.24, 2.35, -0.32, -2.15, 0.18, 2.65, -0.28, -1.95, 0.35];
    const contextOffsets = [0.22, -0.28, 1.08, 0.16, -0.34, 0.26, -1.12, 0.14, 0.30, -0.20, 0.96, 0.18];

    const fireShot = () => {
      shotIndex += 1;
      let vy = idealVy;
      let usedBias = 0;
      let color = '#EF4444';

      if (activeMode === 'prompt') {
        const err = promptOffsets[(shotIndex - 1) % promptOffsets.length];
        vy = idealVy + err;
        color = Math.abs(err) <= 0.5 ? '#FFDE2E' : '#EF4444';
      } else if (activeMode === 'context') {
        const err = contextOffsets[(shotIndex - 1) % contextOffsets.length];
        vy = idealVy + err;
        color = '#FFDE2E';
      } else {
        usedBias = aimBiasVy;
        const microJitter = locked ? Math.sin(shotIndex * 2.1) * 0.04 : 0;
        vy = idealVy + usedBias + microJitter;
        color = locked ? '#4ADE80' : '#FFDE2E';
      }

      projectiles.push({
        x: emitterX + 26,
        y: emitterY,
        vx: speedX,
        vy,
        firedBias: usedBias,
        trail: [{ x: emitterX + 26, y: emitterY }],
        settled: false,
        hit: false,
        color,
      });
    };

    const drawGrid = () => {
      ctx.strokeStyle = 'rgba(245, 244, 239, 0.035)';
      ctx.lineWidth = 1;
      for (let x = 80; x < W; x += 80) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 80; y < H; y += 80) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      ctx.save();
      ctx.setLineDash([6, 8]);
      ctx.strokeStyle = 'rgba(245, 244, 239, 0.09)';
      ctx.beginPath();
      ctx.moveTo(emitterX, emitterY);
      ctx.lineTo(targetX, targetY);
      ctx.stroke();
      ctx.restore();
    };

    const drawUncertaintyHalo = () => {
      ctx.save();
      if (activeMode === 'prompt') {
        // Wide fuzzy uncertainty halo around target
        const halo = ctx.createRadialGradient(targetX, targetY, 18, targetX, targetY, 195);
        halo.addColorStop(0, 'rgba(239, 68, 68, 0.14)');
        halo.addColorStop(0.6, 'rgba(239, 68, 68, 0.08)');
        halo.addColorStop(1, 'rgba(10, 10, 9, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.ellipse(targetX, targetY, 130, 185, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(239, 68, 68, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.setLineDash([7, 7]);
        ctx.beginPath();
        ctx.ellipse(targetX, targetY, 120, 175, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = '#EF4444';
        ctx.textAlign = 'center';
        ctx.fillText('TARGET IS SOMEWHERE IN THIS AREA', targetX, targetY - 190);
      } else if (activeMode === 'context') {
        // Tightened crisp warm-yellow narrowed zone
        const halo = ctx.createRadialGradient(targetX, targetY, 12, targetX, targetY, 96);
        halo.addColorStop(0, 'rgba(255, 222, 46, 0.18)');
        halo.addColorStop(0.7, 'rgba(255, 222, 46, 0.08)');
        halo.addColorStop(1, 'rgba(10, 10, 9, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.ellipse(targetX, targetY, 82, 92, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = 'rgba(255, 222, 46, 0.65)';
        ctx.lineWidth = 2;
        ctx.setLineDash([6, 5]);
        ctx.beginPath();
        ctx.ellipse(targetX, targetY, 76, 86, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = '#FFDE2E';
        ctx.textAlign = 'center';
        ctx.fillText('GOOD CONTEXT NARROWS THE ZONE', targetX, targetY - 104);
      }
      ctx.restore();
    };

    const drawFeedbackChannel = (now: number) => {
      const channelY = 548;
      const isFeedback = activeMode === 'feedback';

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(targetX, targetY + 62);
      ctx.lineTo(targetX, channelY);
      ctx.lineTo(emitterX, channelY);
      ctx.lineTo(emitterX, emitterY + 56);

      if (isFeedback) {
        ctx.strokeStyle = locked
          ? 'rgba(74, 222, 128, 0.65)'
          : 'rgba(255, 222, 46, 0.55)';
        ctx.lineWidth = 2.2;
        ctx.setLineDash([]);
      } else if (activeMode === 'context') {
        ctx.strokeStyle = 'rgba(255, 222, 46, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([8, 10]);
      } else {
        ctx.strokeStyle = 'rgba(239, 68, 68, 0.22)';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([8, 10]);
      }
      ctx.stroke();
      ctx.restore();

      const midX = (emitterX + targetX) / 2;
      ctx.save();
      ctx.fillStyle = '#0A0A09';
      ctx.fillRect(midX - 295, channelY - 18, 590, 36);
      ctx.strokeStyle = isFeedback
        ? locked
          ? 'rgba(74, 222, 128, 0.55)'
          : 'rgba(255, 222, 46, 0.5)'
        : activeMode === 'context'
          ? 'rgba(255, 222, 46, 0.35)'
          : 'rgba(239, 68, 68, 0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(midX - 295, channelY - 18, 590, 36);

      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isFeedback
        ? locked
          ? '#4ADE80'
          : '#FFDE2E'
        : activeMode === 'context'
          ? '#FFDE2E'
          : '#EF4444';

      const label = isFeedback
        ? locked
          ? '← FEEDBACK SENSOR: Δ ERROR 0px · LOCKED & SELF-CORRECTING'
          : `← FEEDBACK SENSOR: Δ ERROR ${Math.round(Math.abs(lastErrorPx))}px → RECALIBRATE`
        : activeMode === 'context'
          ? '● CONTEXT NARROWS THE ZONE · STILL OPEN LOOP (NO SELF-CORRECTION)'
          : '✕ OPEN LOOP · NO CONTEXT · NO VERIFICATION';
      ctx.fillText(label, midX, channelY);
      ctx.restore();

      if (isFeedback) {
        for (let i = pulses.length - 1; i >= 0; i--) {
          const p = pulses[i];
          p.t += 0.06;
          if (p.t >= 1) {
            const targetBias = p.sourceBias - (p.errorPx / flightFrames) * 0.85;
            if (Math.abs(targetBias) < Math.abs(aimBiasVy)) {
              aimBiasVy = targetBias;
            }
            if (Math.abs(aimBiasVy) < 0.25) {
              aimBiasVy = 0;
              locked = true;
            }
            pulses.splice(i, 1);
            continue;
          }

          let px = targetX;
          let py = targetY + 62;
          if (p.t < 0.14) {
            const k = p.t / 0.14;
            px = targetX;
            py = targetY + 62 + (channelY - (targetY + 62)) * k;
          } else if (p.t < 0.86) {
            const k = (p.t - 0.14) / 0.72;
            px = targetX - (targetX - emitterX) * k;
            py = channelY;
          } else {
            const k = (p.t - 0.86) / 0.14;
            px = emitterX;
            py = channelY - (channelY - (emitterY + 56)) * k;
          }

          const pulseColor = Math.abs(p.errorPx) <= bullseyeRadius ? '#4ADE80' : '#FFDE2E';
          const grad = ctx.createRadialGradient(px, py, 2, px, py, 22);
          grad.addColorStop(0, pulseColor);
          grad.addColorStop(1, 'rgba(10, 10, 9, 0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(px, py, 22, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = '#F5F4EF';
          ctx.beginPath();
          ctx.arc(px, py, 4.5, 0, Math.PI * 2);
          ctx.fill();
        }

        if (locked) {
          const r = 46 + Math.sin(now * 0.006) * 4;
          ctx.strokeStyle = 'rgba(74, 222, 128, 0.35)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.arc(emitterX, emitterY, r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }
    };

    const drawEmitterAndTarget = (now: number) => {
      const isFeedback = activeMode === 'feedback';
      const isContext = activeMode === 'context';

      // Launch cone width shrinks dramatically from Step 1 -> Step 2 -> Step 3
      ctx.save();
      const spread = isFeedback ? (locked ? 14 : 52) : isContext ? 95 : 225;
      const coneGrad = ctx.createLinearGradient(emitterX, emitterY, emitterX + 340, emitterY);
      coneGrad.addColorStop(
        0,
        isFeedback && locked
          ? 'rgba(74, 222, 128, 0.18)'
          : isContext || isFeedback
            ? 'rgba(255, 222, 46, 0.15)'
            : 'rgba(239, 68, 68, 0.13)'
      );
      coneGrad.addColorStop(1, 'rgba(10, 10, 9, 0)');
      ctx.fillStyle = coneGrad;
      ctx.beginPath();
      ctx.moveTo(emitterX + 20, emitterY);
      ctx.lineTo(emitterX + 340, emitterY - spread);
      ctx.lineTo(emitterX + 340, emitterY + spread);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Emitter housing
      ctx.save();
      ctx.fillStyle = '#141412';
      ctx.strokeStyle =
        isFeedback && locked
          ? '#4ADE80'
          : isContext || isFeedback
            ? '#FFDE2E'
            : 'rgba(239, 68, 68, 0.6)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(emitterX - 72, emitterY - 42, 118, 84, 14);
      ctx.fill();
      ctx.stroke();

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle =
        isFeedback && locked ? '#4ADE80' : isContext || isFeedback ? '#FFDE2E' : '#EF4444';
      ctx.textAlign = 'center';
      ctx.fillText(isFeedback ? 'CONTEXT' : isContext ? '+ GOOD' : 'PROMPT', emitterX - 13, emitterY - 8);
      ctx.fillStyle = '#F5F4EF';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText(isFeedback ? '+ LOOP' : isContext ? 'CONTEXT' : 'ONLY', emitterX - 13, emitterY + 14);
      ctx.restore();

      // Target vertical plane
      ctx.save();
      ctx.strokeStyle = 'rgba(245, 244, 239, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(targetX, 74);
      ctx.lineTo(targetX, 495);
      ctx.stroke();

      // Target rings
      const targetColor = isFeedback && locked ? '#4ADE80' : '#FFDE2E';
      const pulse = isFeedback && locked ? Math.sin(now * 0.008) * 5 : 0;
      if (isFeedback && locked) {
        const glow = ctx.createRadialGradient(targetX, targetY, 6, targetX, targetY, 85 + pulse);
        glow.addColorStop(0, 'rgba(74, 222, 128, 0.34)');
        glow.addColorStop(1, 'rgba(10, 10, 9, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(targetX, targetY, 85 + pulse, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const [r, alpha] of [
        [54, 0.25],
        [bullseyeRadius, 0.92],
      ] as const) {
        ctx.strokeStyle =
          isFeedback && locked
            ? `rgba(74, 222, 128, ${alpha})`
            : `rgba(255, 222, 46, ${alpha})`;
        ctx.lineWidth = r === bullseyeRadius ? 2.5 : 1.2;
        ctx.beginPath();
        ctx.arc(targetX, targetY, r, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = targetColor;
      ctx.beginPath();
      ctx.arc(targetX, targetY, 5, 0, Math.PI * 2);
      ctx.fill();

      if (isFeedback) {
        ctx.font = '700 12px "JetBrains Mono", monospace';
        ctx.fillStyle = targetColor;
        ctx.textAlign = 'center';
        ctx.fillText('TARGET', targetX, targetY - 108);
      }
      ctx.restore();
    };

    const drawHud = () => {
      const hitPct = totalShots > 0 ? Math.round((totalHits / totalShots) * 100) : 0;

      ctx.save();
      const statusText =
        activeMode === 'prompt'
          ? '● ~50% HIT RATE · PROMPT ONLY'
          : activeMode === 'context'
            ? '● ~75% HIT RATE · GOOD CONTEXT (OPEN LOOP)'
            : locked
              ? '● 95–100% LOCKED · CONTEXT + FEEDBACK LOOP'
              : `● CALIBRATING · SHOT ${totalShots}`;

      const badgeColor =
        activeMode === 'prompt'
          ? '#EF4444'
          : activeMode === 'context'
            ? '#FFDE2E'
            : locked
              ? '#4ADE80'
              : '#FFDE2E';

      ctx.font = '700 14px "JetBrains Mono", monospace';
      const tw = ctx.measureText(statusText).width + 36;
      ctx.fillStyle = 'rgba(10, 10, 9, 0.88)';
      ctx.strokeStyle = badgeColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.roundRect(28, 22, tw, 36, 999);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = badgeColor;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText(statusText, 46, 40);

      // Live shot telemetry top-right
      const rightText = `SHOTS ${String(totalShots).padStart(2, '0')}  ·  HITS ${String(totalHits).padStart(2, '0')}  ·  LIVE ACCURACY ${hitPct}%`;
      ctx.font = '600 13px "JetBrains Mono", monospace';
      ctx.fillStyle = '#8F8D82';
      ctx.textAlign = 'right';
      ctx.fillText(rightText, W - 34, 40);
      ctx.restore();
    };

    const render = (now: number) => {
      if (modeRef.current !== activeMode) {
        resetSim(modeRef.current);
      }

      const fireInterval =
        activeMode === 'feedback' ? (locked ? 380 : 780) : 560;
      if (lastFireMs === 0 || now - lastFireMs >= fireInterval) {
        fireShot();
        lastFireMs = now;
      }

      ctx.fillStyle = '#0A0A09';
      ctx.fillRect(0, 0, W, H);

      drawGrid();
      drawUncertaintyHalo();
      drawFeedbackChannel(now);
      drawEmitterAndTarget(now);

      for (let i = projectiles.length - 1; i >= 0; i--) {
        const p = projectiles[i];
        if (!p.settled) {
          p.x += p.vx;
          p.vy += gravity;
          p.y += p.vy;
          p.trail.push({ x: p.x, y: p.y });
          if (p.trail.length > 44) p.trail.shift();

          if (p.x >= targetX) {
            p.settled = true;
            const err = p.y - targetY;
            const hit = Math.abs(err) <= bullseyeRadius;
            p.hit = hit;
            totalShots += 1;
            if (hit) totalHits += 1;
            lastErrorPx = err;

            impacts.push({ y: Math.max(82, Math.min(485, p.y)), hit, age: 0 });
            if (impacts.length > 16) impacts.shift();

            if (activeMode === 'feedback') {
              pulses.push({ t: 0, errorPx: err, sourceBias: p.firedBias });
            }
          }
        }

        if (p.trail.length > 1) {
          ctx.save();
          ctx.strokeStyle = p.settled
            ? p.hit
              ? 'rgba(74, 222, 128, 0.35)'
              : 'rgba(239, 68, 68, 0.22)'
            : p.color;
          ctx.lineWidth = p.settled ? 1.5 : 3;
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j++) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.stroke();

          if (!p.settled) {
            const head = p.trail[p.trail.length - 1];
            ctx.fillStyle = '#F5F4EF';
            ctx.beginPath();
            ctx.arc(head.x, head.y, 4.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }

        if (p.settled && p.trail.length > 0) {
          p.trail.shift();
          if (p.trail.length <= 1) {
            projectiles.splice(i, 1);
          }
        }
      }

      for (const m of impacts) {
        m.age += 1;
        const alpha = Math.max(0.2, 1 - m.age / 420);
        ctx.save();
        if (m.hit) {
          ctx.fillStyle =
            activeMode === 'feedback'
              ? `rgba(74, 222, 128, ${alpha})`
              : `rgba(255, 222, 46, ${alpha})`;
          ctx.beginPath();
          ctx.arc(targetX, m.y, 6, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.strokeStyle = `rgba(239, 68, 68, ${alpha})`;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(targetX - 7, m.y - 7);
          ctx.lineTo(targetX + 7, m.y + 7);
          ctx.moveTo(targetX + 7, m.y - 7);
          ctx.lineTo(targetX - 7, m.y + 7);
          ctx.stroke();
        }
        ctx.restore();
      }

      drawHud();
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-20 py-12">
      {/* Header + 3-Step Interactive Pill Switch */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            08 / 11 · CONTEXT + FEEDBACK LOOPS
          </span>

          <div className="flex items-center gap-2.5">
            <div className="inline-flex items-center gap-1 rounded-full border border-[#F5F4EF]/14 bg-[#141412] p-1">
              <button
                type="button"
                onClick={() => onSetMode('prompt')}
                className={`rounded-full px-4 py-1.5 font-mono text-[13px] font-semibold transition ${
                  loopMode === 'prompt'
                    ? 'bg-[#EF4444] text-[#0A0A09]'
                    : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                1 · Prompt Only (~50%)
              </button>
              <button
                type="button"
                onClick={() => onSetMode('context')}
                className={`rounded-full px-4 py-1.5 font-mono text-[13px] font-semibold transition ${
                  loopMode === 'context'
                    ? 'bg-[#FFDE2E] text-[#0A0A09]'
                    : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                2 · + Good Context (~75%)
              </button>
              <button
                type="button"
                onClick={() => onSetMode('feedback')}
                className={`rounded-full px-4 py-1.5 font-mono text-[13px] font-semibold transition ${
                  loopMode === 'feedback'
                    ? 'bg-[#4ADE80] text-[#0A0A09]'
                    : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                3 · + Feedback Loop (95–100%)
              </button>
            </div>
            <button
              type="button"
              onClick={onToggleMode}
              className="rounded-full border border-[#F5F4EF]/14 bg-[#141412] px-3.5 py-2 font-mono text-[12px] font-semibold text-[#FFDE2E] transition hover:border-[#FFDE2E]"
            >
              KEY: L
            </button>
          </div>
        </div>

        <h1 className="mt-5 font-display text-[60px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Prompting Is Half.{' '}
          <span className="text-[#FFDE2E]">Context + Feedback</span> Is the System.
        </h1>
      </div>

      {/* Full-stage 60fps pure HTML5 Canvas physics simulation */}
      <div className="mt-5 h-[648px] w-full overflow-hidden rounded-xl border border-[#F5F4EF]/12 bg-[#0A0A09]">
        <canvas ref={canvasRef} className="block h-full w-full" />
      </div>

      {/* Quiet bottom legend */}
      <div className="mt-4 flex items-center justify-between font-mono text-[13px] tracking-[0.08em] text-[#8F8D82]">
        <span>
          {loopMode === 'prompt' ? (
            'PROMPT ONLY (~50%) — WIDE UNCERTAINTY ZONE · NO CONTEXT · NO CHECK'
          ) : loopMode === 'context' ? (
            <>
              <strong className="font-bold text-[#FFDE2E]">+ Good Context (~75%)</strong>
              {' — narrows the target zone sharply, yet still open-loop with no self-correction.'}
            </>
          ) : (
            <>
              <strong className="font-bold text-[#4ADE80]">Recursive improvement</strong>
              {' — tricky, but possible when every pass measures real error against a deterministic check.'}
            </>
          )}
        </span>
        <span className="uppercase">ILLUSTRATIVE RATES · PRESS L TO CYCLE 1 → 2 → 3</span>
      </div>
    </div>
  );
}
