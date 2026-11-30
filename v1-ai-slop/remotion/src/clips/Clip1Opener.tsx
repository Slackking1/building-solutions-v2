import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Calendar,
  Check,
  CheckCircle2,
  Cpu,
  Film,
  Layers,
  ShieldCheck,
  Sparkles,
  Square,
  Terminal,
  X,
} from "lucide-react";
import { CanvasBackdrop } from "../components/CanvasBackdrop";
import { COLORS, FONTS, SPRING_SMOOTH, SPRING_SNAPPY } from "../theme";

const SPOKEN_PROMPT =
  "Check my calendar for next Monday. I have a 15-minute talk on AI and software — build a super crisp presentation for business leaders and future entrepreneurs at Ruka Hub. Focus on the real shift: AI isn't a chatbot, it's a system. Context and feedback loops are half the job. Trigger words unlock new processes. Terminal & computer use let it do real work. Show OCvoice, our Jarvis, and open tools like Hermes. End with a QR code to a clean GitHub starter kit.";

const PROMPT_WORDS = SPOKEN_PROMPT.split(" ");

type SwarmLane = {
  id: string;
  role: string;
  task: string;
  result: string;
  startFrame: number;
  doneFrame: number;
  icon: "calendar" | "film" | "layers" | "shield";
};

const SWARM_LANES: SwarmLane[] = [
  {
    id: "calendar-research",
    role: "Calendar & Brand Research",
    task: "Querying calendar, event brief & Ruka Hub palette…",
    result: "Nov 30 · Ruka Hub Kutaisi · Building Solutions, Not Just Software",
    startFrame: 1105,
    doneFrame: 1245,
    icon: "calendar",
  },
  {
    id: "motion-designer",
    role: "Remotion Motion Pipeline",
    task: "Rendering 60fps 1080p keynote animation clips…",
    result: "3 × 60fps 1080p Remotion clips rendered & verified",
    startFrame: 1118,
    doneFrame: 1300,
    icon: "film",
  },
  {
    id: "deck-builder",
    role: "Offline Presentation Deck",
    task: "Building 10-slide offline web deck & presenter timer…",
    result: "10-slide offline web deck · zero Wi-Fi required",
    startFrame: 1130,
    doneFrame: 1340,
    icon: "layers",
  },
  {
    id: "starter-kit-qa",
    role: "Starter Kit & Browser QA",
    task: "Writing starter kit, testing viewports & decoding QR…",
    result: "GitHub starter kit · browser QA passed · QR verified",
    startFrame: 1142,
    doneFrame: 1380,
    icon: "shield",
  },
];

const LaneIcon: React.FC<{
  type: SwarmLane["icon"];
  color: string;
}> = ({ type, color }) => {
  const props = { size: 28, color, strokeWidth: 2 };
  if (type === "calendar") return <Calendar {...props} />;
  if (type === "film") return <Film {...props} />;
  if (type === "layers") return <Layers {...props} />;
  return <ShieldCheck {...props} />;
};

export const Clip1Opener: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline milestones (60fps, total 1680 frames = 28s)
  // Scene A: 0 - 180 (0 - 3s): Dark Antigravity window -> Left Option -> OCassist Voice slides up
  // Scene B: 180 - 840 (3 - 14s): Prompt streams live word-by-word
  // Scene C: 840 - 1080 (14 - 18s): Finishing... -> Insert at cursor -> /swarm & /goal glow
  // Scene D: 1080 - 1440 (18 - 24s): Swarm execution board with 4 parallel lanes -> green verified
  // Scene E: 1440 - 1680 (24 - 28s): Punchline -> Keynote Title Card

  // Visibility & phase opacities
  const promptPhaseOpacity = interpolate(frame, [1055, 1085], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const swarmPhaseOpacity = interpolate(
    frame,
    [1075, 1105, 1418, 1445],
    [0, 1, 1, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    },
  );

  const finalePhaseOpacity = interpolate(frame, [1435, 1465], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Glow color based on active phase
  const isVoiceActive = frame >= 60 && frame < 888;
  const isAllSwarmDone = frame >= 1380 && frame < 1445;
  const accentGlow = isVoiceActive
    ? "red"
    : isAllSwarmDone
      ? "green"
      : "yellow";

  // === SCENE A / B / C ANIMATIONS ===
  const windowEnter = spring({
    frame,
    fps,
    config: SPRING_SMOOTH,
  });

  // Key press indicator: appears at f=28, presses down at f=55, releases at f=840
  const keycapEnter = spring({
    frame: frame - 24,
    fps,
    config: SPRING_SNAPPY,
  });
  const isOptionHeld = frame >= 52 && frame < 840;
  const keycapExit = interpolate(frame, [855, 885], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // OCassist Voice floating overlay slide-up (f=62) and exit after cursor insertion (f=888..918)
  const overlaySpringIn = spring({
    frame: frame - 62,
    fps,
    config: SPRING_SNAPPY,
  });
  const overlayExit = interpolate(frame, [888, 918], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.cubic),
  });
  const overlayY = interpolate(overlaySpringIn, [0, 1], [180, 0]) + overlayExit * 160;
  const overlayOpacity =
    interpolate(overlaySpringIn, [0, 0.4], [0, 1], {
      extrapolateRight: "clamp",
    }) *
    (1 - overlayExit);

  // Word streaming progress (f=150 to f=820 -> 87 words)
  const wordsVisibleCount = Math.floor(
    interpolate(frame, [140, 825], [0, PROMPT_WORDS.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const visibleWords = PROMPT_WORDS.slice(0, wordsVisibleCount);
  const streamedText = visibleWords.join(" ");

  // Live timer in OCassist Voice overlay: 00:04 -> 00:18 during dictation
  const timerSeconds = Math.min(
    18,
    Math.max(
      4,
      Math.floor(
        interpolate(frame, [62, 830], [4, 19], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      ),
    ),
  );
  const formattedTimer = `00:${String(timerSeconds).padStart(2, "0")}`;
  const isFinishing = frame >= 840 && frame < 920;

  // Text inserted into Antigravity window at f=888
  const isInserted = frame >= 888;
  const insertProgress = spring({
    frame: frame - 888,
    fps,
    config: SPRING_SMOOTH,
  });

  // Antigravity window expands once overlay slides away
  const windowTop = interpolate(insertProgress, [0, 1], [92, 118]);
  const windowHeight = interpolate(insertProgress, [0, 1], [490, 740]);

  // Trigger words /swarm and /goal appear and ignite (f=922 and f=962)
  const swarmChipSpring = spring({
    frame: frame - 922,
    fps,
    config: SPRING_SNAPPY,
  });
  const goalChipSpring = spring({
    frame: frame - 960,
    fps,
    config: SPRING_SNAPPY,
  });
  const executeFlash = interpolate(frame, [1032, 1044, 1065], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Context pills lighting up inside Antigravity as Daniel mentions them
  const contextSignals = [
    { label: "Calendar", activeAt: 165 },
    { label: "Ruka Hub", activeAt: 360 },
    { label: "Context & Rules", activeAt: 510 },
    { label: "Terminal + Tools", activeAt: 640 },
    { label: "OCvoice · Jarvis", activeAt: 720 },
  ];

  // Waveform bars (14 authentic crisp bars)
  const waveBars = Array.from({ length: 14 }, (_, i) => {
    const phase = frame * 0.22 + i * 0.72;
    const wave =
      0.32 +
      0.42 * Math.abs(Math.sin(phase)) +
      0.26 * Math.abs(Math.cos(phase * 1.47 + i));
    const activeAmp = isFinishing ? 0.16 : wordsVisibleCount > 0 ? wave : 0.28 + 0.18 * Math.abs(Math.sin(phase));
    return Math.round(10 + activeAmp * 30);
  });

  // Blinking cursor
  const cursorVisible = Math.floor(frame / 18) % 2 === 0;

  // === SCENE E (PUNCHLINE -> TITLE CARD) ===
  const punch1Spring = spring({
    frame: frame - 1448,
    fps,
    config: SPRING_SMOOTH,
  });
  const punch2Spring = spring({
    frame: frame - 1488,
    fps,
    config: SPRING_SNAPPY,
  });
  const punchOut = interpolate(frame, [1552, 1578], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const titleCardSpring = spring({
    frame: frame - 1574,
    fps,
    config: SPRING_SMOOTH,
  });
  const titleRuleWidth = interpolate(
    spring({ frame: frame - 1600, fps, config: SPRING_SMOOTH }),
    [0, 1],
    [0, 120],
  );

  return (
    <AbsoluteFill style={{ fontFamily: FONTS.sans, color: COLORS.text }}>
      <CanvasBackdrop accentGlow={accentGlow} glowIntensity={0.09} />

      {/* ================================================================ */}
      {/* SCENES A + B + C: ANTIGRAVITY PROMPT + OCASSIST VOICE + TRIGGERS */}
      {/* ================================================================ */}
      {frame < 1095 && (
        <AbsoluteFill style={{ opacity: promptPhaseOpacity }}>
          {/* Top subtle stage indicator */}
          <div
            style={{
              position: "absolute",
              top: 34,
              left: 96,
              right: 96,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontFamily: FONTS.mono,
              fontSize: 16,
              letterSpacing: "0.14em",
              color: COLORS.muted,
              opacity: interpolate(windowEnter, [0, 1], [0, 0.85]),
            }}
          >
            <span>01 · HOW THIS PRESENTATION WAS BUILT</span>
            <span style={{ color: isInserted ? COLORS.yellow : COLORS.muted }}>
              {isInserted
                ? "TRIGGER WORDS ARMED · READY TO EXECUTE"
                : isVoiceActive
                  ? "OCASSIST VOICE · LIVE DICTATION"
                  : "GOOGLE ANTIGRAVITY · WORKSPACE"}
            </span>
          </div>

          {/* Main Antigravity Window */}
          <div
            style={{
              position: "absolute",
              left: 130,
              right: 130,
              top: windowTop,
              height: windowHeight,
              borderRadius: 24,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${
                executeFlash > 0.1
                  ? COLORS.yellow
                  : isInserted
                    ? "rgba(255, 222, 46, 0.34)"
                    : COLORS.borderStrong
              }`,
              boxShadow:
                executeFlash > 0.1
                  ? "0 0 64px rgba(255, 222, 46, 0.25), 0 32px 80px rgba(0,0,0,0.65)"
                  : "0 32px 80px rgba(0, 0, 0, 0.62)",
              overflow: "hidden",
              display: "flex",
              flexDirection: "column",
              opacity: interpolate(windowEnter, [0, 1], [0, 1]),
              scale: `${interpolate(windowEnter, [0, 1], [0.97, 1])}`,
            }}
          >
            {/* macOS Window Chrome */}
            <div
              style={{
                height: 60,
                padding: "0 28px",
                borderBottom: `1px solid ${COLORS.border}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                backgroundColor: "rgba(255, 255, 255, 0.02)",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    backgroundColor: "#3A3932",
                  }}
                />
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    backgroundColor: "#3A3932",
                  }}
                />
                <div
                  style={{
                    width: 13,
                    height: 13,
                    borderRadius: "50%",
                    backgroundColor: "#3A3932",
                  }}
                />
                <div
                  style={{
                    marginLeft: 18,
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    color: COLORS.text,
                    fontWeight: 600,
                  }}
                >
                  <Terminal size={18} color={COLORS.yellow} />
                  <span>Google Antigravity</span>
                  <span style={{ color: COLORS.subtle }}>·</span>
                  <span style={{ color: COLORS.muted, fontWeight: 400 }}>
                    ~/hq/ruka-hub-kutaisi
                  </span>
                </div>
              </div>

              {/* Context loaded indicator */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                  padding: "7px 16px",
                  borderRadius: 999,
                  backgroundColor: "rgba(74, 222, 128, 0.09)",
                  border: "1px solid rgba(74, 222, 128, 0.28)",
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.green,
                }}
              >
                <div
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    backgroundColor: COLORS.green,
                  }}
                />
                <span>CONTEXT LOADED · RULES + CALENDAR + TOOLS</span>
              </div>
            </div>

            {/* Antigravity Prompt Composer Area */}
            <div
              style={{
                flex: 1,
                padding: isInserted ? "36px 44px" : "30px 44px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    letterSpacing: "0.1em",
                    color: COLORS.muted,
                    marginBottom: 18,
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span style={{ color: COLORS.yellow }}>PROMPT INPUT</span>
                  {isInserted && (
                    <span
                      style={{
                        color: COLORS.green,
                        backgroundColor: COLORS.greenSoft,
                        padding: "3px 10px",
                        borderRadius: 6,
                        fontSize: 13,
                      }}
                    >
                      ✓ INSERTED FROM OCASSIST VOICE
                    </span>
                  )}
                </div>

                {/* Before insertion: sleek listening / cursor waiting state + context tags */}
                {!isInserted ? (
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 26,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 32,
                        lineHeight: 1.45,
                        color: COLORS.muted,
                        fontWeight: 400,
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span
                        style={{
                          display: "inline-block",
                          width: 3,
                          height: 36,
                          backgroundColor: isVoiceActive
                            ? COLORS.red
                            : COLORS.yellow,
                          opacity: cursorVisible ? 1 : 0.15,
                          borderRadius: 2,
                        }}
                      />
                      <span style={{ opacity: isVoiceActive ? 0.55 : 0.85 }}>
                        {isVoiceActive
                          ? "Dictating via OCassist Voice — will insert at cursor…"
                          : "Describe the solution you want to build…"}
                      </span>
                    </div>

                    {/* Context detection chips lighting up as Daniel speaks */}
                    <div
                      style={{
                        display: "flex",
                        flexWrap: "wrap",
                        gap: 12,
                        marginTop: 8,
                      }}
                    >
                      {contextSignals.map((sig) => {
                        const active = frame >= sig.activeAt;
                        const s = spring({
                          frame: frame - sig.activeAt,
                          fps,
                          config: SPRING_SNAPPY,
                        });
                        return (
                          <div
                            key={sig.label}
                            style={{
                              padding: "10px 18px",
                              borderRadius: 12,
                              fontFamily: FONTS.mono,
                              fontSize: 16,
                              backgroundColor: active
                                ? COLORS.yellowSoft
                                : "rgba(255,255,255,0.03)",
                              border: `1px solid ${
                                active ? COLORS.yellowBorder : COLORS.border
                              }`,
                              color: active ? COLORS.yellow : COLORS.subtle,
                              scale: active
                                ? `${interpolate(s, [0, 1], [0.92, 1])}`
                                : "1",
                            }}
                          >
                            {active ? "● " : "○ "}
                            {sig.label}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  /* After insertion: crisp full spoken prompt + glowing trigger words */
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 28,
                      opacity: interpolate(insertProgress, [0, 1], [0, 1]),
                    }}
                  >
                    <div
                      style={{
                        fontSize: 28,
                        lineHeight: 1.52,
                        color: COLORS.text,
                        fontWeight: 500,
                        letterSpacing: "-0.01em",
                      }}
                    >
                      “{SPOKEN_PROMPT}”
                    </div>

                    {/* Trigger Words Bar: /swarm & /goal */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "stretch",
                        gap: 28,
                        marginTop: 10,
                      }}
                    >
                      {/* /swarm trigger card */}
                      <div
                        style={{
                          flex: 1,
                          padding: "22px 26px",
                          borderRadius: 18,
                          backgroundColor: "rgba(255, 222, 46, 0.11)",
                          border: `2px solid ${COLORS.yellow}`,
                          boxShadow: "0 0 36px rgba(255, 222, 46, 0.22)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          opacity: interpolate(
                            swarmChipSpring,
                            [0, 0.3],
                            [0, 1],
                            { extrapolateRight: "clamp" },
                          ),
                          translate: `0px ${interpolate(
                            swarmChipSpring,
                            [0, 1],
                            [28, 0],
                          )}px`,
                          scale: `${interpolate(
                            swarmChipSpring,
                            [0, 1],
                            [0.94, 1],
                          )}`,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: FONTS.mono,
                              fontSize: 34,
                              fontWeight: 700,
                              color: COLORS.bg,
                              backgroundColor: COLORS.yellow,
                              padding: "6px 18px",
                              borderRadius: 10,
                            }}
                          >
                            /swarm
                          </span>
                          <div>
                            <div
                              style={{
                                fontFamily: FONTS.mono,
                                fontSize: 13,
                                color: COLORS.yellow,
                                letterSpacing: "0.1em",
                              }}
                            >
                              TRIGGER WORD · PROCESS
                            </div>
                            <div
                              style={{
                                fontSize: 24,
                                fontWeight: 700,
                                color: COLORS.text,
                                marginTop: 2,
                              }}
                            >
                              Parallel Agents
                            </div>
                          </div>
                        </div>
                        <Cpu size={32} color={COLORS.yellow} />
                      </div>

                      {/* /goal trigger card */}
                      <div
                        style={{
                          flex: 1,
                          padding: "22px 26px",
                          borderRadius: 18,
                          backgroundColor: "rgba(255, 222, 46, 0.11)",
                          border: `2px solid ${COLORS.yellow}`,
                          boxShadow: "0 0 36px rgba(255, 222, 46, 0.22)",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          opacity: interpolate(
                            goalChipSpring,
                            [0, 0.3],
                            [0, 1],
                            { extrapolateRight: "clamp" },
                          ),
                          translate: `0px ${interpolate(
                            goalChipSpring,
                            [0, 1],
                            [28, 0],
                          )}px`,
                          scale: `${interpolate(
                            goalChipSpring,
                            [0, 1],
                            [0.94, 1],
                          )}`,
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 16,
                          }}
                        >
                          <span
                            style={{
                              fontFamily: FONTS.mono,
                              fontSize: 34,
                              fontWeight: 700,
                              color: COLORS.bg,
                              backgroundColor: COLORS.yellow,
                              padding: "6px 18px",
                              borderRadius: 10,
                            }}
                          >
                            /goal
                          </span>
                          <div>
                            <div
                              style={{
                                fontFamily: FONTS.mono,
                                fontSize: 13,
                                color: COLORS.yellow,
                                letterSpacing: "0.1em",
                              }}
                            >
                              TRIGGER WORD · GATE
                            </div>
                            <div
                              style={{
                                fontSize: 24,
                                fontWeight: 700,
                                color: COLORS.text,
                                marginTop: 2,
                              }}
                            >
                              Don’t Stop Until Verified
                            </div>
                          </div>
                        </div>
                        <Sparkles size={32} color={COLORS.yellow} />
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Bottom bar of Antigravity Window */}
              <div
                style={{
                  borderTop: `1px solid ${COLORS.border}`,
                  paddingTop: 18,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    color: COLORS.muted,
                  }}
                >
                  {isInserted
                    ? "Mode: Multi-Agent Swarm · Strict Verification Contract"
                    : "Hold ⌥ Left Option to dictate with OCassist Voice"}
                </div>

                <div
                  style={{
                    padding: "10px 24px",
                    borderRadius: 12,
                    backgroundColor: isInserted
                      ? COLORS.yellow
                      : "rgba(255,255,255,0.06)",
                    color: isInserted ? COLORS.bg : COLORS.muted,
                    fontFamily: FONTS.mono,
                    fontSize: 17,
                    fontWeight: 700,
                    scale: `${1 - executeFlash * 0.05}`,
                  }}
                >
                  {isInserted ? "↵ Launch Swarm" : "Ready"}
                </div>
              </div>
            </div>
          </div>

          {/* Tactile Left Option Keycap Pill (bottom-left, cleanly outside overlay) */}
          {frame >= 24 && frame < 890 && (
            <div
              style={{
                position: "absolute",
                left: 96,
                bottom: 62,
                opacity:
                  interpolate(keycapEnter, [0, 1], [0, 1]) * keycapExit,
                translate: `0px ${interpolate(keycapEnter, [0, 1], [32, 0])}px`,
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 10,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  letterSpacing: "0.12em",
                  color: isOptionHeld ? COLORS.red : COLORS.muted,
                }}
              >
                {isOptionHeld ? "● HOLDING SHORTCUT" : "VOICE TRIGGER"}
              </div>
              <div
                style={{
                  padding: "16px 24px",
                  borderRadius: 16,
                  backgroundColor: isOptionHeld
                    ? "rgba(239, 68, 68, 0.16)"
                    : COLORS.surfaceElevated,
                  border: `2px solid ${
                    isOptionHeld ? COLORS.red : COLORS.borderStrong
                  }`,
                  boxShadow: isOptionHeld
                    ? "0 0 28px rgba(239, 68, 68, 0.32)"
                    : "0 8px 0 rgba(0,0,0,0.45)",
                  display: "flex",
                  alignItems: "center",
                  gap: 14,
                  scale: isOptionHeld ? "0.95" : "1",
                  translate: isOptionHeld ? "0px 4px" : "0px 0px",
                }}
              >
                <span
                  style={{
                    fontSize: 28,
                    fontWeight: 700,
                    color: isOptionHeld ? COLORS.red : COLORS.text,
                  }}
                >
                  ⌥
                </span>
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 19,
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  Left Option
                </span>
              </div>
            </div>
          )}

          {/* Authentic OCassist Voice Floating Dictation Overlay (bottom-center) */}
          {frame >= 60 && frame < 922 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 42,
                width: 1060,
                marginLeft: -530,
                borderRadius: 24,
                backgroundColor: "rgba(18, 18, 15, 0.96)",
                border: `1.5px solid ${
                  isFinishing
                    ? "rgba(255, 222, 46, 0.45)"
                    : "rgba(239, 68, 68, 0.42)"
                }`,
                boxShadow:
                  "0 28px 90px rgba(0, 0, 0, 0.8), 0 0 0 1px rgba(255,255,255,0.06) inset",
                padding: "22px 30px 20px 30px",
                display: "flex",
                flexDirection: "column",
                gap: 18,
                opacity: overlayOpacity,
                translate: `0px ${overlayY}px`,
              }}
            >
              {/* Overlay Header: Red Waveform + Listening · 00:18 + Stop / Cancel */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
                  {/* Authentic Animated Red Waveform */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 5,
                      height: 40,
                      padding: "0 14px",
                      borderRadius: 12,
                      backgroundColor: isFinishing
                        ? COLORS.yellowSoft
                        : COLORS.redSoft,
                    }}
                  >
                    {waveBars.map((h, idx) => (
                      <div
                        key={idx}
                        style={{
                          width: 4,
                          height: h,
                          borderRadius: 4,
                          backgroundColor: isFinishing
                            ? COLORS.yellow
                            : COLORS.red,
                        }}
                      />
                    ))}
                  </div>

                  {/* Status label matching VOICE-SPEC.md §6 */}
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        fontFamily: FONTS.mono,
                        fontSize: 22,
                        fontWeight: 700,
                        color: isFinishing ? COLORS.yellow : COLORS.text,
                      }}
                    >
                      <span
                        style={{
                          width: 10,
                          height: 10,
                          borderRadius: "50%",
                          backgroundColor: isFinishing
                            ? COLORS.yellow
                            : COLORS.red,
                        }}
                      />
                      <span>
                        {isFinishing
                          ? "Finishing…"
                          : `Listening · ${formattedTimer}`}
                      </span>
                    </div>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: COLORS.muted,
                        letterSpacing: "0.08em",
                      }}
                    >
                      OCASSIST VOICE · LIVE DICTATION
                    </span>
                  </div>
                </div>

                {/* Authentic Stop + Cancel icon controls */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    opacity: isFinishing ? 0.35 : 1,
                  }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: "rgba(239, 68, 68, 0.18)",
                      border: "1px solid rgba(239, 68, 68, 0.45)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Square
                      size={16}
                      color={COLORS.red}
                      fill={COLORS.red}
                    />
                  </div>
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: "50%",
                      backgroundColor: "rgba(255, 255, 255, 0.06)",
                      border: `1px solid ${COLORS.border}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <X size={20} color={COLORS.muted} />
                  </div>
                </div>
              </div>

              {/* Live Transcript Box (large back-row-readable streaming prompt) */}
              <div
                style={{
                  height: 216,
                  padding: "16px 24px 18px 24px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.035)",
                  border: `1px solid ${COLORS.border}`,
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "flex-end",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "flex-end",
                    WebkitMaskImage:
                      wordsVisibleCount > 45
                        ? "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)"
                        : undefined,
                    maskImage:
                      wordsVisibleCount > 45
                        ? "linear-gradient(to bottom, transparent 0%, black 22%, black 100%)"
                        : undefined,
                  }}
                >
                  <div
                    style={{
                      fontSize: 27,
                      lineHeight: 1.44,
                      fontWeight: 500,
                      color: COLORS.text,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {wordsVisibleCount === 0 ? (
                      <span style={{ color: COLORS.muted }}>
                        Speak naturally…
                      </span>
                    ) : (
                      <>
                        {streamedText}
                        <span
                          style={{
                            display: "inline-block",
                            width: 3,
                            height: 26,
                            marginLeft: 6,
                            verticalAlign: "middle",
                            backgroundColor: isFinishing
                              ? COLORS.yellow
                              : COLORS.red,
                            opacity: cursorVisible ? 1 : 0.15,
                          }}
                        />
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Overlay Footer: "Let it run" + "Insert at cursor" active switch */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <div
                  style={{
                    padding: "7px 14px",
                    borderRadius: 10,
                    backgroundColor: "rgba(255, 255, 255, 0.05)",
                    border: `1px solid ${COLORS.border}`,
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    color: COLORS.muted,
                  }}
                >
                  Let it run
                </div>

                {/* Insert at cursor active pill */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "7px 16px",
                    borderRadius: 999,
                    backgroundColor: "rgba(74, 222, 128, 0.12)",
                    border: "1px solid rgba(74, 222, 128, 0.35)",
                  }}
                >
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 15,
                      fontWeight: 600,
                      color: COLORS.text,
                    }}
                  >
                    Insert at cursor
                  </span>
                  <div
                    style={{
                      width: 36,
                      height: 20,
                      borderRadius: 999,
                      backgroundColor: COLORS.green,
                      padding: 2,
                      display: "flex",
                      justifyContent: "flex-end",
                      alignItems: "center",
                    }}
                  >
                    <div
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: "50%",
                        backgroundColor: COLORS.bg,
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* ================================================================ */}
      {/* SCENE D: SWARM EXECUTION BOARD (4 PARALLEL LANES -> ALL GREEN)  */}
      {/* ================================================================ */}
      {frame >= 1070 && frame < 1455 && (
        <AbsoluteFill
          style={{
            opacity: swarmPhaseOpacity,
            padding: "64px 96px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Board Header */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.bg,
                  backgroundColor: COLORS.yellow,
                  padding: "6px 16px",
                  borderRadius: 10,
                }}
              >
                /swarm
              </span>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 22,
                  fontWeight: 700,
                  color: COLORS.bg,
                  backgroundColor: COLORS.yellow,
                  padding: "6px 16px",
                  borderRadius: 10,
                }}
              >
                /goal
              </span>
              <div style={{ marginLeft: 10 }}>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 36,
                    fontWeight: 800,
                    letterSpacing: "-0.02em",
                  }}
                >
                  System Execution Board
                </div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 16,
                    color: COLORS.muted,
                  }}
                >
                  4 parallel specialist agents · working from shared context
                </div>
              </div>
            </div>

            {/* Gate status pill */}
            <div
              style={{
                padding: "12px 24px",
                borderRadius: 999,
                backgroundColor:
                  frame >= 1380 ? COLORS.greenSoft : COLORS.yellowSoft,
                border: `1.5px solid ${
                  frame >= 1380 ? COLORS.green : COLORS.yellowBorder
                }`,
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: frame >= 1380 ? COLORS.green : COLORS.yellow,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              {frame >= 1380 ? (
                <>
                  <CheckCircle2 size={22} color={COLORS.green} />
                  <span>4 / 4 GATES VERIFIED</span>
                </>
              ) : (
                <>
                  <div
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      backgroundColor: COLORS.yellow,
                    }}
                  />
                  <span>RUNNING IN PARALLEL</span>
                </>
              )}
            </div>
          </div>

          {/* 4 Parallel Swimlanes */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 22,
              marginTop: 12,
            }}
          >
            {SWARM_LANES.map((lane, index) => {
              const enter = spring({
                frame: frame - (1085 + index * 10),
                fps,
                config: SPRING_SNAPPY,
              });
              const progress = interpolate(
                frame,
                [lane.startFrame, lane.doneFrame],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.out(Easing.cubic),
                },
              );
              const isDone = frame >= lane.doneFrame;
              const donePop = spring({
                frame: frame - lane.doneFrame,
                fps,
                config: SPRING_SNAPPY,
              });

              return (
                <div
                  key={lane.id}
                  style={{
                    height: 162,
                    borderRadius: 20,
                    backgroundColor: isDone
                      ? "rgba(74, 222, 128, 0.06)"
                      : COLORS.surface,
                    border: `1.5px solid ${
                      isDone ? COLORS.greenBorder : COLORS.borderStrong
                    }`,
                    padding: "24px 32px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 32,
                    opacity: interpolate(enter, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(enter, [0, 1], [34, 0])}px`,
                  }}
                >
                  {/* Left: Agent identity */}
                  <div
                    style={{
                      width: 390,
                      display: "flex",
                      alignItems: "center",
                      gap: 18,
                    }}
                  >
                    <div
                      style={{
                        width: 56,
                        height: 56,
                        borderRadius: 16,
                        backgroundColor: isDone
                          ? COLORS.greenSoft
                          : COLORS.yellowSoft,
                        border: `1px solid ${
                          isDone ? COLORS.greenBorder : COLORS.yellowBorder
                        }`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0,
                      }}
                    >
                      <LaneIcon
                        type={lane.icon}
                        color={isDone ? COLORS.green : COLORS.yellow}
                      />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 23,
                          fontWeight: 700,
                          color: COLORS.text,
                        }}
                      >
                        {lane.id}
                      </div>
                      <div
                        style={{
                          fontSize: 17,
                          color: COLORS.muted,
                          marginTop: 2,
                        }}
                      >
                        {lane.role}
                      </div>
                    </div>
                  </div>

                  {/* Center: Progress bar & live output */}
                  <div
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: isDone ? 600 : 400,
                        color: isDone ? COLORS.text : COLORS.muted,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {isDone ? lane.result : lane.task}
                    </div>
                    <div
                      style={{
                        width: "100%",
                        height: 10,
                        borderRadius: 999,
                        backgroundColor: "rgba(255, 255, 255, 0.07)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: `${Math.round(progress * 100)}%`,
                          height: "100%",
                          borderRadius: 999,
                          backgroundColor: isDone
                            ? COLORS.green
                            : COLORS.yellow,
                        }}
                      />
                    </div>
                  </div>

                  {/* Right: Status badge */}
                  <div
                    style={{
                      width: 210,
                      display: "flex",
                      justifyContent: "flex-end",
                    }}
                  >
                    <div
                      style={{
                        padding: "10px 20px",
                        borderRadius: 12,
                        backgroundColor: isDone
                          ? COLORS.green
                          : "rgba(255, 222, 46, 0.12)",
                        color: isDone ? COLORS.bg : COLORS.yellow,
                        fontFamily: FONTS.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        scale: isDone
                          ? `${interpolate(donePop, [0, 1], [0.86, 1])}`
                          : "1",
                      }}
                    >
                      {isDone ? (
                        <>
                          <Check size={18} strokeWidth={3} />
                          <span>VERIFIED</span>
                        </>
                      ) : (
                        <span>{Math.round(progress * 100)}%</span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom note */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: COLORS.muted,
            }}
          >
            <span>ONE SPOKEN PROMPT → FULL DELIVERABLE PIPELINE</span>
            <span style={{ color: frame >= 1380 ? COLORS.green : COLORS.muted }}>
              {frame >= 1380
                ? "ALL ACCEPTANCE CHECKS PASSED"
                : "COORDINATING SPECIALISTS…"}
            </span>
          </div>
        </AbsoluteFill>
      )}

      {/* ================================================================ */}
      {/* SCENE E: PUNCHLINE -> KEYNOTE TITLE CARD                         */}
      {/* ================================================================ */}
      {frame >= 1435 && (
        <AbsoluteFill style={{ opacity: finalePhaseOpacity }}>
          {/* Beat 1 (1440-1575): Editorial punchline */}
          {frame < 1585 && (
            <AbsoluteFill
              style={{
                justifyContent: "center",
                alignItems: "center",
                padding: "0 140px",
                textAlign: "center",
                opacity: punchOut,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 56,
                  fontWeight: 600,
                  color: COLORS.text,
                  letterSpacing: "-0.02em",
                  lineHeight: 1.25,
                  opacity: interpolate(punch1Spring, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(
                    punch1Spring,
                    [0, 1],
                    [28, 0],
                  )}px`,
                }}
              >
                It did the research. It built the system.
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 84,
                  fontWeight: 800,
                  color: COLORS.yellow,
                  letterSpacing: "-0.03em",
                  marginTop: 26,
                  opacity: interpolate(punch2Spring, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(
                    punch2Spring,
                    [0, 1],
                    [34, 0],
                  )}px`,
                  scale: `${interpolate(punch2Spring, [0, 1], [0.95, 1])}`,
                }}
              >
                Then I polished it.
              </div>
            </AbsoluteFill>
          )}

          {/* Beat 2 (1574-1680): Keynote Title Card */}
          {frame >= 1570 && (
            <AbsoluteFill
              style={{
                justifyContent: "center",
                alignItems: "center",
                padding: "0 140px",
                textAlign: "center",
                opacity: interpolate(titleCardSpring, [0, 1], [0, 1]),
                translate: `0px ${interpolate(
                  titleCardSpring,
                  [0, 1],
                  [26, 0],
                )}px`,
              }}
            >
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  fontWeight: 600,
                  letterSpacing: "0.2em",
                  color: COLORS.yellow,
                  marginBottom: 34,
                }}
              >
                RUKA HUB INSPIRATION DAY · KUTAISI
              </div>

              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 96,
                  fontWeight: 800,
                  lineHeight: 1.06,
                  letterSpacing: "-0.035em",
                  color: COLORS.text,
                }}
              >
                Building{" "}
                <span style={{ color: COLORS.yellow }}>Solutions,</span>
                <br />
                Not Just Software
              </div>

              <div
                style={{
                  width: titleRuleWidth,
                  height: 5,
                  borderRadius: 4,
                  backgroundColor: COLORS.yellow,
                  margin: "42px auto 38px auto",
                }}
              />

              <div
                style={{
                  fontSize: 32,
                  fontWeight: 500,
                  color: COLORS.text,
                  letterSpacing: "0.01em",
                }}
              >
                Daniel Bo Olesen
              </div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 20,
                  color: COLORS.muted,
                  marginTop: 10,
                  letterSpacing: "0.06em",
                }}
              >
                November 30, 2026 · Kutaisi, Georgia
              </div>
            </AbsoluteFill>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
