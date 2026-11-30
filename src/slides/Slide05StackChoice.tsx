import { useEffect, useRef, useState } from 'react';

type StackTab = 'js' | 'remotion' | 'generative';

const BASE_PROMPT =
  '"Visualize a feedback loop: one-shot attempt misses, measures the error, corrects itself, and locks on target"';

const TAB_META: Record<
  StackTab,
  {
    label: string;
    suffix: string;
    takeaway: string;
  }
> = {
  js: {
    label: '1 · Raw JS Canvas',
    suffix: '+ in raw HTML5 Canvas + JS',
    takeaway: 'Interactive · 0 KB video · reacts to live data & clicks · edits in 1 second.',
  },
  remotion: {
    label: '2 · Remotion (Code → MP4)',
    suffix: '+ as a Remotion code-to-video MP4',
    takeaway:
      'Exact typography & frame-accurate timing · exportable MP4 for YouTube, socials, or stage.',
  },
  generative: {
    label: '3 · AI Video, Image & Audio',
    suffix: '+ as a cinematic AI film with voiceover',
    takeaway:
      'High emotional cinema & sound · probabilistic · harder to edit one exact word or pixel.',
  },
};

const FOUR_BEATS = [
  { num: '01', label: 'Attempt Misses' },
  { num: '02', label: 'Measure Gap Δ' },
  { num: '03', label: 'Recalculate Angle' },
  { num: '04', label: 'Lock On Target' },
];

/**
 * Tab 1: Interactive 60fps HTML5 Canvas showing the exact 4-beat feedback loop.
 * Clicking anywhere on the canvas moves the target live so the loop re-locks in real time!
 */
function InteractiveFourBeatCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const targetRef = useRef<{ x: number; y: number }>({ x: 1360, y: 218 });
  const resetSignalRef = useRef<number>(0);
  const [activeBeat, setActiveBeat] = useState<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1728;
    const H = 452;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    const emitterX = 185;
    const emitterY = H * 0.5;

    let rafId = 0;
    let cycleStart = performance.now();
    let lastResetSeen = resetSignalRef.current;
    let lastReportedBeat = -1;

    const render = (now: number) => {
      if (resetSignalRef.current !== lastResetSeen) {
        lastResetSeen = resetSignalRef.current;
        cycleStart = now;
      }

      // 4-beat cycle over 6.4s (repeats smoothly; moving target restarts at Beat 1!)
      const cycleMs = 6400;
      const elapsed = (now - cycleStart) % cycleMs;
      const tx = targetRef.current.x;
      const ty = targetRef.current.y;

      // Determine active beat 0..3
      const beat =
        elapsed < 1500 ? 0 : elapsed < 2900 ? 1 : elapsed < 4300 ? 2 : 3;
      if (beat !== lastReportedBeat) {
        lastReportedBeat = beat;
        setActiveBeat(beat);
      }

      // Clear & subtle grid
      ctx.fillStyle = '#0A0A09';
      ctx.fillRect(0, 0, W, H);

      ctx.strokeStyle = 'rgba(245, 244, 239, 0.035)';
      ctx.lineWidth = 1;
      for (let x = 72; x < W; x += 72) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, H);
        ctx.stroke();
      }
      for (let y = 72; y < H; y += 72) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(W, y);
        ctx.stroke();
      }

      // Ideal direct vector angle vs intentional off-axis first-shot miss
      const dx = tx - emitterX;
      const dy = ty - emitterY;
      const missOffsetY = ty > H * 0.52 ? -128 : 128;
      const missY = Math.max(58, Math.min(H - 58, ty + missOffsetY));

      // Compute current beam angle & progress across the 4 beats
      let beamProgress = 1;
      let aimY = missY;
      let beamColor = '#EF4444';

      if (beat === 0) {
        // Beat 1: One-shot attempt fires off-axis & misses
        beamProgress = Math.min(1, elapsed / 1050);
        aimY = missY;
        beamColor = '#EF4444';
      } else if (beat === 1) {
        // Beat 2: Hold missed endpoint and measure Δ gap bracket cleanly
        beamProgress = 1;
        aimY = missY;
        beamColor = '#EF4444';
      } else if (beat === 2) {
        // Beat 3: Feedback returns & launch angle sweeps smoothly toward target
        const k = Math.min(1, (elapsed - 2900) / 1150);
        const eased = 1 - Math.pow(1 - k, 3);
        aimY = missY + (ty - missY) * eased;
        beamProgress = 1;
        beamColor = k > 0.72 ? '#4ADE80' : '#FFDE2E';
      } else {
        // Beat 4: Locked dead-center green!
        aimY = ty;
        beamProgress = 1;
        beamColor = '#4ADE80';
      }

      // Faint ideal sightline
      ctx.save();
      ctx.setLineDash([5, 7]);
      ctx.strokeStyle = 'rgba(245, 244, 239, 0.10)';
      ctx.beginPath();
      ctx.moveTo(emitterX, emitterY);
      ctx.lineTo(tx, ty);
      ctx.stroke();
      ctx.restore();

      // Feedback return arc during Beat 2 & Beat 3
      if (beat >= 1 && beat <= 2) {
        const arcProgress =
          beat === 1
            ? Math.min(1, (elapsed - 1500) / 1200)
            : 1;
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 222, 46, 0.45)';
        ctx.lineWidth = 1.8;
        ctx.setLineDash([6, 6]);
        ctx.beginPath();
        ctx.moveTo(tx, missY);
        ctx.quadraticCurveTo((emitterX + tx) * 0.5, H - 36, emitterX, emitterY + 38);
        ctx.stroke();
        ctx.restore();

        // Moving golden feedback pulse packet
        const pt = beat === 1 ? arcProgress : ((elapsed - 2900) / 1200) % 1;
        const inv = 1 - pt;
        const qx = inv * inv * tx + 2 * inv * pt * ((emitterX + tx) * 0.5) + pt * pt * emitterX;
        const qy = inv * inv * missY + 2 * inv * pt * (H - 36) + pt * pt * (emitterY + 38);
        const pg = ctx.createRadialGradient(qx, qy, 2, qx, qy, 20);
        pg.addColorStop(0, '#FFDE2E');
        pg.addColorStop(1, 'rgba(10, 10, 9, 0)');
        ctx.fillStyle = pg;
        ctx.beginPath();
        ctx.arc(qx, qy, 20, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F5F4EF';
        ctx.beginPath();
        ctx.arc(qx, qy, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw active parabolic/arc beam from emitter -> (tx, aimY)
      const steps = 40;
      const maxStep = Math.max(1, Math.floor(steps * beamProgress));
      ctx.save();
      ctx.strokeStyle = beamColor;
      ctx.lineWidth = beat === 3 ? 3.5 : 2.8;
      ctx.beginPath();
      let headX = emitterX;
      let headY = emitterY;
      for (let i = 0; i <= maxStep; i++) {
        const u = i / steps;
        const bx = emitterX + dx * u;
        const arch = Math.sin(u * Math.PI) * -32;
        const by = emitterY + (aimY - emitterY) * u + arch;
        if (i === 0) ctx.moveTo(bx, by);
        else ctx.lineTo(bx, by);
        headX = bx;
        headY = by;
      }
      ctx.stroke();

      // Glowing beam head
      const hg = ctx.createRadialGradient(headX, headY, 2, headX, headY, 18);
      hg.addColorStop(0, beamColor);
      hg.addColorStop(1, 'rgba(10, 10, 9, 0)');
      ctx.fillStyle = hg;
      ctx.beginPath();
      ctx.arc(headX, headY, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#F5F4EF';
      ctx.beginPath();
      ctx.arc(headX, headY, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Beat 2: Vertical error measurement bracket Δ between missY and ty
      if (beat === 1 || (beat === 0 && beamProgress >= 0.98)) {
        const bx = tx + 44;
        ctx.save();
        ctx.strokeStyle = '#FFDE2E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(bx - 10, ty);
        ctx.lineTo(bx, ty);
        ctx.lineTo(bx, missY);
        ctx.lineTo(bx - 10, missY);
        ctx.stroke();

        // Red X at miss impact
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(tx - 8, missY - 8);
        ctx.lineTo(tx + 8, missY + 8);
        ctx.moveTo(tx + 8, missY - 8);
        ctx.lineTo(tx - 8, missY + 8);
        ctx.stroke();

        const deltaPx = Math.round(Math.abs(missY - ty));
        ctx.font = '700 13px "JetBrains Mono", monospace';
        ctx.fillStyle = '#FFDE2E';
        ctx.textAlign = 'left';
        ctx.textBaseline = 'middle';
        ctx.fillText(`Δ ERROR = ${deltaPx}px`, bx + 14, (ty + missY) / 2);
        ctx.restore();
      }

      // Emitter block on left
      ctx.save();
      ctx.fillStyle = '#141412';
      ctx.strokeStyle = beat === 3 ? '#4ADE80' : '#FFDE2E';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(emitterX - 66, emitterY - 38, 108, 76, 12);
      ctx.fill();
      ctx.stroke();
      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = beat === 3 ? '#4ADE80' : '#FFDE2E';
      ctx.textAlign = 'center';
      ctx.fillText('SYSTEM', emitterX - 12, emitterY - 6);
      ctx.fillStyle = '#F5F4EF';
      ctx.font = '600 11px "JetBrains Mono", monospace';
      ctx.fillText(beat === 3 ? 'LOCKED' : `BEAT 0${beat + 1}`, emitterX - 12, emitterY + 14);
      ctx.restore();

      // Target crosshair (draggable/clickable anywhere on right!)
      ctx.save();
      const locked = beat === 3;
      const tColor = locked ? '#4ADE80' : '#FFDE2E';
      if (locked) {
        const pulseR = 64 + Math.sin(now * 0.01) * 6;
        const glow = ctx.createRadialGradient(tx, ty, 4, tx, ty, pulseR);
        glow.addColorStop(0, 'rgba(74, 222, 128, 0.34)');
        glow.addColorStop(1, 'rgba(10, 10, 9, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(tx, ty, pulseR, 0, Math.PI * 2);
        ctx.fill();
      }
      for (const r of [38, 22]) {
        ctx.strokeStyle = tColor;
        ctx.lineWidth = r === 22 ? 2.4 : 1.2;
        ctx.beginPath();
        ctx.arc(tx, ty, r, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.fillStyle = tColor;
      ctx.beginPath();
      ctx.arc(tx, ty, 5, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = '700 12px "JetBrains Mono", monospace';
      ctx.fillStyle = tColor;
      ctx.textAlign = 'center';
      ctx.fillText(locked ? 'TARGET LOCKED ✓' : 'TARGET (CLICK TO MOVE)', tx, ty - 52);
      ctx.restore();

      // Top-left live HUD
      ctx.save();
      ctx.font = '600 12px "JetBrains Mono", monospace';
      ctx.fillStyle = '#4ADE80';
      ctx.textAlign = 'left';
      ctx.fillText('● 60 FPS PURE JS · CLICK ANYWHERE TO MOVE TARGET & WATCH IT RE-LOCK', 26, 30);
      ctx.restore();

      // Suppress unused-var lint on dy
      void dy;
      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * 1728;
    const relY = ((e.clientY - rect.top) / rect.height) * 452;
    targetRef.current = {
      x: Math.max(540, Math.min(1540, relX)),
      y: Math.max(76, Math.min(376, relY)),
    };
    resetSignalRef.current += 1;
  };

  return (
    <div className="flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border border-[#F5F4EF]/14 bg-[#0A0A09]">
      <canvas
        ref={canvasRef}
        onClick={handleCanvasClick}
        className="block h-[452px] w-full cursor-crosshair"
      />
      {/* Synchronized 4-beat indicator bar */}
      <div className="grid grid-cols-4 divide-x divide-[#F5F4EF]/10 border-t border-[#F5F4EF]/10 bg-[#141412]">
        {FOUR_BEATS.map((b, idx) => {
          const isCurrent = idx === activeBeat;
          const color =
            idx === 3 ? '#4ADE80' : idx === 0 ? '#EF4444' : '#FFDE2E';
          return (
            <div
              key={b.num}
              className={`flex items-center justify-center gap-2.5 py-2.5 font-mono text-[12px] transition ${
                isCurrent ? 'bg-[#1D1D19] font-bold' : 'text-[#8F8D82]'
              }`}
              style={isCurrent ? { color } : undefined}
            >
              <span>{b.num}</span>
              <span>{b.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Tab 2: Real Remotion MP4 framed inside deterministic keyframe/timeline scrubber chrome.
 */
function RemotionTimelinePlayer() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [curSec, setCurSec] = useState(0);

  return (
    <div className="flex h-full w-full flex-col overflow-hidden rounded-xl border border-[#F5F4EF]/14 bg-[#0A0A09]">
      {/* Top chrome */}
      <div className="flex items-center justify-between border-b border-[#F5F4EF]/10 bg-[#141412] px-6 py-2.5 font-mono text-[12px]">
        <div className="flex items-center gap-2.5 font-semibold tracking-[0.12em] text-[#FFDE2E]">
          <span className="h-2 w-2 rounded-full bg-[#FFDE2E]" />
          1920×1080 · 60FPS · DETERMINISTIC MP4
        </div>
        <span className="text-[#8F8D82]">
          FRAME {String(Math.floor(curSec * 60)).padStart(4, '0')} / 1200 · {curSec.toFixed(1)}s / 20.0s
        </span>
      </div>

      {/* Embedded real Remotion video */}
      <div className="flex min-h-0 flex-1 items-center justify-center bg-[#0A0A09] px-4 py-1.5">
        <video
          ref={videoRef}
          src="./media/remotion-loop.mp4"
          autoPlay
          loop
          muted
          playsInline
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration > 0) {
              setCurSec(v.currentTime);
              setProgress(v.currentTime / v.duration);
            }
          }}
          className="h-full w-full object-contain"
        />
      </div>

      {/* Keyframe timeline scrubber chrome aligned to the 4 beats */}
      <div className="border-t border-[#F5F4EF]/10 bg-[#141412] px-6 py-2.5">
        <div className="relative h-2 w-full overflow-hidden rounded-full bg-[#0A0A09]">
          <div
            className="h-full bg-[#FFDE2E] transition-[width] duration-100 ease-linear"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
        <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-[#8F8D82]">
          <span>0:00 · 01 ATTEMPT MISSES</span>
          <span>0:06 · 02 MEASURE GAP Δ</span>
          <span>0:12 · 03 SELF-CORRECT</span>
          <span className="text-[#4ADE80]">0:16 · 04 LOCKED GREEN</span>
        </div>
      </div>
    </div>
  );
}

/**
 * Tab 3: Volumetric cinema shot canvas for the 3-shot AI film storyboard
 * depicting the exact same 4-beat feedback loop narrative.
 */
function CinemaShotCanvas({ shot }: { shot: 1 | 2 | 3 }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 520;
    const H = 225;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let t = 0;

    const render = () => {
      t += 0.025;
      // Moody dark cinema gradient background
      const bg = ctx.createLinearGradient(0, 0, W, H);
      bg.addColorStop(0, '#0C0B09');
      bg.addColorStop(1, shot === 3 ? '#0F1812' : '#16120C');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);

      // Floating atmospheric dust motes
      for (let i = 0; i < 24; i++) {
        const dx = ((i * 73 + t * (10 + (i % 5) * 4)) % W);
        const dy = (i * 39 + Math.sin(t + i) * 14) % H;
        ctx.fillStyle = 'rgba(255, 222, 46, 0.16)';
        ctx.beginPath();
        ctx.arc(dx, dy, 1.3 + (i % 2) * 0.7, 0, Math.PI * 2);
        ctx.fill();
      }

      if (shot === 1) {
        // Shot 01: Volumetric amber/red beam firing off-axis & missing brass ring
        const cone = ctx.createLinearGradient(20, 145, 470, 48);
        cone.addColorStop(0, 'rgba(239, 68, 68, 0.42)');
        cone.addColorStop(1, 'rgba(239, 68, 68, 0.02)');
        ctx.fillStyle = cone;
        ctx.beginPath();
        ctx.moveTo(20, 148);
        ctx.lineTo(485, 26);
        ctx.lineTo(485, 72);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2.6;
        ctx.beginPath();
        ctx.moveTo(20, 148);
        ctx.lineTo(478, 48 + Math.sin(t * 2) * 3);
        ctx.stroke();

        // Missed target ring lower right
        ctx.strokeStyle = 'rgba(255, 222, 46, 0.6)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.ellipse(425, 148, 22, 34, 0, 0, Math.PI * 2);
        ctx.stroke();
      } else if (shot === 2) {
        // Shot 02: Warm glowing optical prism catching the drift & refracting back
        const cx = 260;
        const cy = 114;
        const halo = ctx.createRadialGradient(cx, cy, 8, cx, cy, 115);
        halo.addColorStop(0, 'rgba(255, 222, 46, 0.34)');
        halo.addColorStop(1, 'rgba(12, 11, 9, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(cx, cy, 115, 0, Math.PI * 2);
        ctx.fill();

        // Incoming red drift ray -> Prism -> Outgoing golden correction ray
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(24, 62);
        ctx.lineTo(cx, cy);
        ctx.stroke();

        ctx.strokeStyle = '#FFDE2E';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(496, 134 + Math.sin(t * 2) * 4);
        ctx.stroke();

        // Glass prism triangle
        ctx.fillStyle = 'rgba(255, 222, 46, 0.14)';
        ctx.strokeStyle = '#FFDE2E';
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(cx, cy - 52);
        ctx.lineTo(cx + 50, cy + 40);
        ctx.lineTo(cx - 50, cy + 40);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Shot 03: Radiant golden-emerald beam locking dead-center with cinematic bokeh bloom
        const tx = 415;
        const ty = 112;
        const bloom = ctx.createRadialGradient(tx, ty, 6, tx, ty, 120 + Math.sin(t * 3) * 8);
        bloom.addColorStop(0, 'rgba(74, 222, 128, 0.55)');
        bloom.addColorStop(0.45, 'rgba(255, 222, 46, 0.22)');
        bloom.addColorStop(1, 'rgba(12, 11, 9, 0)');
        ctx.fillStyle = bloom;
        ctx.beginPath();
        ctx.arc(tx, ty, 120 + Math.sin(t * 3) * 8, 0, Math.PI * 2);
        ctx.fill();

        const beamGrad = ctx.createLinearGradient(0, ty, tx, ty);
        beamGrad.addColorStop(0, '#FFDE2E');
        beamGrad.addColorStop(1, '#4ADE80');
        ctx.strokeStyle = beamGrad;
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.moveTo(0, ty);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.strokeStyle = '#4ADE80';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.arc(tx, ty, 28, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = '#F5F4EF';
        ctx.beginPath();
        ctx.arc(tx, ty, 6, 0, Math.PI * 2);
        ctx.fill();
      }

      // Cinema letterbox bars & timecode stamp
      ctx.fillStyle = 'rgba(0, 0, 0, 0.55)';
      ctx.fillRect(0, 0, W, 18);
      ctx.fillRect(0, H - 18, W, 18);

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, [shot]);

  return <canvas ref={canvasRef} className="block h-[225px] w-full" />;
}

function VoiceoverWaveformBar() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const W = 1640;
    const H = 68;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    ctx.scale(dpr, dpr);

    let rafId = 0;
    let t = 0;

    const render = () => {
      t += 0.04;
      ctx.fillStyle = '#0A0A09';
      ctx.fillRect(0, 0, W, H);

      const bars = 120;
      const gap = W / bars;
      const playhead = ((t * 14) % W);

      for (let i = 0; i < bars; i++) {
        const x = i * gap;
        const amp =
          8 +
          Math.abs(Math.sin(t * 1.6 + i * 0.28)) * 22 +
          Math.abs(Math.cos(t * 0.9 - i * 0.14)) * 18;
        const passed = x < playhead;
        ctx.fillStyle = passed
          ? i > 78
            ? '#4ADE80'
            : '#FFDE2E'
          : 'rgba(245, 244, 239, 0.22)';
        ctx.fillRect(x + 2, (H - amp) / 2, Math.max(3, gap - 5), amp);
      }

      // Playhead line
      ctx.strokeStyle = '#F5F4EF';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(playhead, 0);
      ctx.lineTo(playhead, H);
      ctx.stroke();

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="block h-[68px] w-full rounded-lg border border-[#F5F4EF]/10" />;
}

const CINEMA_SHOTS = [
  {
    shot: 1 as const,
    code: 'SHOT 01 · 00:00',
    beat: 'ATTEMPT MISSES',
    color: '#EF4444',
    caption: 'Dark workshop, beam fires off-axis & misses.',
  },
  {
    shot: 2 as const,
    code: 'SHOT 02 · 00:02',
    beat: 'MEASURE GAP',
    color: '#FFDE2E',
    caption: 'Warm prism sensor catches the drift.',
  },
  {
    shot: 3 as const,
    code: 'SHOT 03 · 00:05',
    beat: 'LOCK ON TARGET',
    color: '#4ADE80',
    caption: 'Golden beam locks dead-center + VO: “Context in. Feedback back.”',
  },
];

function GenerativeStoryboardView() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-xl border border-[#F5F4EF]/14 bg-[#141412] p-6">
      {/* 3-Shot Cinematic AI Storyboard */}
      <div className="grid grid-cols-3 gap-5">
        {CINEMA_SHOTS.map((s) => (
          <div
            key={s.shot}
            className="overflow-hidden rounded-xl border border-[#F5F4EF]/12 bg-[#0A0A09]"
          >
            <CinemaShotCanvas shot={s.shot} />
            <div className="border-t border-[#F5F4EF]/10 px-4 py-3">
              <div className="flex items-center justify-between font-mono text-[11px] font-bold">
                <span className="text-[#8F8D82]">{s.code}</span>
                <span style={{ color: s.color }}>{s.beat}</span>
              </div>
              <p className="mt-1.5 text-[16px] leading-[1.35] text-[#F5F4EF]/90">
                {s.caption}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Synchronized Audio + Voiceover Waveform Track */}
      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between font-mono text-[12px]">
          <span className="font-semibold text-[#FFDE2E]">
            SYNCHRONIZED AUDIO · VOICEOVER: &ldquo;Context in. Feedback back.&rdquo; + AMBIENT SCORE
          </span>
          <span className="text-[#8F8D82]">
            PROBABILISTIC · HARDER TO EDIT ONE EXACT WORD OR PIXEL
          </span>
        </div>
        <VoiceoverWaveformBar />
      </div>
    </div>
  );
}

export function Slide05StackChoice() {
  const [tab, setTab] = useState<StackTab>('js');
  const activeMeta = TAB_META[tab];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-[#0A0A09] px-20 py-12">
      {/* Header + 3-Tab Switcher */}
      <div>
        <div className="flex items-center justify-between">
          <span className="font-mono text-[14px] tracking-[0.2em] text-[#8F8D82]">
            05 / 11 · SAME PROMPT, DIFFERENT STACK
          </span>

          <div className="inline-flex items-center gap-1 rounded-full border border-[#F5F4EF]/14 bg-[#141412] p-1">
            {(['js', 'remotion', 'generative'] as const).map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`rounded-full px-4 py-1.5 font-mono text-[13px] font-semibold transition ${
                  tab === id
                    ? 'bg-[#FFDE2E] text-[#0A0A09]'
                    : 'text-[#8F8D82] hover:text-[#F5F4EF]'
                }`}
              >
                {TAB_META[id].label}
              </button>
            ))}
          </div>
        </div>

        <h1 className="mt-4 font-display text-[58px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#F5F4EF]">
          Your Stack Choice{' '}
          <span className="text-[#FFDE2E]">Changes Everything.</span>
        </h1>

        {/* Shared Visible Prompt Bar — identical base prompt, ONLY yellow stack suffix changes */}
        <div className="mt-4 flex items-center gap-4 rounded-xl border border-[#F5F4EF]/14 bg-[#141412] px-6 py-3.5">
          <span className="shrink-0 rounded bg-[#F5F4EF]/10 px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.14em] text-[#8F8D82] uppercase">
            SAME PROMPT
          </span>
          <p className="font-mono text-[17px] leading-snug text-[#F5F4EF]/90">
            {BASE_PROMPT}{' '}
            <span className="rounded bg-[#FFDE2E]/15 px-2 py-0.5 font-bold text-[#FFDE2E]">
              {activeMeta.suffix}
            </span>
          </p>
        </div>
      </div>

      {/* Main 505px Stage */}
      <div className="mt-4 h-[505px] w-full">
        {tab === 'js' && <InteractiveFourBeatCanvas />}
        {tab === 'remotion' && <RemotionTimelinePlayer />}
        {tab === 'generative' && <GenerativeStoryboardView />}
      </div>

      {/* Active Tab Trade-Off + Bottom Universal Takeaway */}
      <div className="mt-4 space-y-2.5">
        <div className="flex items-center justify-between rounded-xl border border-[#F5F4EF]/10 bg-[#141412] px-6 py-3">
          <span className="font-mono text-[13px] font-semibold text-[#4ADE80]">
            {activeMeta.label.toUpperCase()}
          </span>
          <span className="text-[19px] font-medium text-[#F5F4EF]">
            {activeMeta.takeaway}
          </span>
        </div>

        <div className="flex items-center justify-between font-mono text-[13px] tracking-[0.06em] text-[#8F8D82]">
          <span>
            Same prompt. Three completely different outputs. Know which stack to ask for — or ask AI to compare 3 stacks first.
          </span>
          <span>05 / 11</span>
        </div>
      </div>
    </div>
  );
}
