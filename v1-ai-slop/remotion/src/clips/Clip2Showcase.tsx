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
  CheckSquare,
  Mail,
  Mic,
  MousePointer2,
  Radio,
  ShieldCheck,
  Sparkles,
  Wifi,
} from "lucide-react";
import { CanvasBackdrop } from "../components/CanvasBackdrop";
import { COLORS, FONTS, SPRING_BOUNCY, SPRING_SMOOTH, SPRING_SNAPPY } from "../theme";

const ENGLISH_SENTENCE =
  "Welcome everyone. Today we are talking about hope, courage, and building solutions that serve our community.";
const ENGLISH_WORDS = ENGLISH_SENTENCE.split(" ");

type PhoneSpec = {
  lang: string;
  nativeLabel: string;
  text: string;
  font: string;
  accent: string;
  delayFrames: number;
};

const PHONES: PhoneSpec[] = [
  {
    lang: "GEORGIAN",
    nativeLabel: "ქართული",
    text: "კეთილი იყოს თქვენი მობრძანება. დღეს ვსაუბრობთ იმედზე, გამბედაობაზე და გადაწყვეტილებებზე, რომლებიც ჩვენს საზოგადოებას ემსახურება.",
    font: FONTS.georgian,
    accent: COLORS.yellow,
    delayFrames: 10,
  },
  {
    lang: "UKRAINIAN",
    nativeLabel: "Українська",
    text: "Ласкаво просимо всіх. Сьогодні ми говоримо про надію, мужність і створення рішень, які служать нашій громаді.",
    font: FONTS.sans,
    accent: COLORS.green,
    delayFrames: 18,
  },
  {
    lang: "DANISH",
    nativeLabel: "Dansk",
    text: "Velkommen alle sammen. I dag taler vi om håb, mod og at bygge løsninger, der tjener vores fællesskab.",
    font: FONTS.sans,
    accent: "#60A5FA",
    delayFrames: 24,
  },
];

export const Clip2Showcase: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Act 1: 0 - 480 (0 - 8s) -> OCvoice Live Church Translation
  // Act 2: 480 - 960 (8 - 16s) -> "Jarvis" / OCassist Personal Assistant + Approval Gate
  const act1Opacity = interpolate(frame, [450, 480], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const act2Opacity = interpolate(frame, [472, 504], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // ================================================================
  // ACT 1: OCVOICE LIVE TRANSLATION
  // ================================================================
  const act1Enter = spring({ frame, fps, config: SPRING_SMOOTH });
  const englishCount = Math.floor(
    interpolate(frame, [42, 340], [0, ENGLISH_WORDS.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );
  const englishRatio = englishCount / ENGLISH_WORDS.length;

  const micBars = Array.from({ length: 18 }, (_, i) => {
    const phase = frame * 0.24 + i * 0.58;
    const h =
      14 +
      44 *
        Math.abs(Math.sin(phase)) *
        (0.55 + 0.45 * Math.abs(Math.cos(phase * 1.3 + i)));
    return Math.round(h);
  });

  // Animated traveling pulse along stream lines
  const streamT = (frame % 48) / 48;

  // ================================================================
  // ACT 2: JARVIS / OCASSIST PERSONAL ASSISTANT
  // ================================================================
  const a2 = Math.max(0, frame - 480);
  const act2Header = spring({ frame: a2, fps, config: SPRING_SMOOTH });

  const sources = [
    {
      title: "Inbox",
      badge: "2 priority",
      detail: "Partner follow-up · Workshop timing",
      icon: Mail,
      delay: 18,
    },
    {
      title: "Calendar",
      badge: "1 conflict",
      detail: "Thu 14:00 overlaps airport transfer",
      icon: Calendar,
      delay: 32,
    },
    {
      title: "Tasks",
      badge: "3 due today",
      detail: "Confirm venue · Review agenda",
      icon: CheckSquare,
      delay: 46,
    },
  ];

  const prepSteps = [
    { label: "Loaded personal rules & tone", doneAt: 105 },
    { label: "Spotted calendar overlap", doneAt: 145 },
    { label: "Drafted reschedule reply", doneAt: 185 },
  ];

  const gateCardSpring = spring({
    frame: a2 - 140,
    fps,
    config: SPRING_SNAPPY,
  });

  // Tactile click on Approve button at a2 = 276 (frame 756 = 12.6s)
  const clickFrame = 276;
  const isApproved = a2 >= clickFrame;
  const cursorEnter = spring({
    frame: a2 - 216,
    fps,
    config: SPRING_SMOOTH,
  });
  const cursorX = interpolate(cursorEnter, [0, 1], [200, 0]);
  const cursorY = interpolate(cursorEnter, [0, 1], [150, 0]);
  const clickPress = interpolate(
    a2,
    [clickFrame - 6, clickFrame, clickFrame + 10],
    [1, 0.92, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const approvePop = spring({
    frame: a2 - clickFrame,
    fps,
    config: SPRING_BOUNCY,
  });
  const rippleScale = interpolate(a2, [clickFrame, clickFrame + 38], [0.85, 1.45], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const rippleOpacity = interpolate(
    a2,
    [clickFrame, clickFrame + 38],
    [0.65, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const glow =
    frame < 480 ? "yellow" : isApproved ? "green" : "yellow";

  return (
    <AbsoluteFill style={{ fontFamily: FONTS.sans, color: COLORS.text }}>
      <CanvasBackdrop accentGlow={glow} glowIntensity={0.09} />

      {/* ================================================================ */}
      {/* ACT 1 (0 - 8s): OCVOICE LIVE CHURCH TRANSLATION                  */}
      {/* ================================================================ */}
      {frame < 490 && (
        <AbsoluteFill
          style={{
            opacity: act1Opacity,
            padding: "56px 84px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              opacity: interpolate(act1Enter, [0, 1], [0, 1]),
              translate: `0px ${interpolate(act1Enter, [0, 1], [20, 0])}px`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  letterSpacing: "0.18em",
                  color: COLORS.yellow,
                  fontWeight: 600,
                }}
              >
                01 · OCVOICE — REAL-TIME CHURCH TRANSLATION
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 54,
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  marginTop: 8,
                }}
              >
                One Voice. Every Language. Live.
              </div>
            </div>

            <div
              style={{
                padding: "12px 22px",
                borderRadius: 999,
                backgroundColor: COLORS.greenSoft,
                border: `1.5px solid ${COLORS.greenBorder}`,
                display: "flex",
                alignItems: "center",
                gap: 10,
                fontFamily: FONTS.mono,
                fontSize: 18,
                fontWeight: 700,
                color: COLORS.green,
              }}
            >
              <Radio size={20} color={COLORS.green} />
              <span>&lt; 1s LATENCY</span>
            </div>
          </div>

          {/* Main Stage Row: Speaker Card -> Stream Arrows -> 3 Live Phones */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 28,
              flex: 1,
              marginTop: 32,
            }}
          >
            {/* Left: Speaker Microphone Module */}
            <div
              style={{
                width: 560,
                height: 610,
                borderRadius: 24,
                backgroundColor: COLORS.surface,
                border: `1.5px solid ${COLORS.borderStrong}`,
                padding: "32px 32px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 24px 60px rgba(0,0,0,0.5)",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 14,
                    }}
                  >
                    <div
                      style={{
                        width: 52,
                        height: 52,
                        borderRadius: 16,
                        backgroundColor: COLORS.yellowSoft,
                        border: `1.5px solid ${COLORS.yellowBorder}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <Mic size={26} color={COLORS.yellow} />
                    </div>
                    <div>
                      <div
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 14,
                          letterSpacing: "0.12em",
                          color: COLORS.yellow,
                          fontWeight: 700,
                        }}
                      >
                        SPEAKER INPUT
                      </div>
                      <div
                        style={{
                          fontSize: 24,
                          fontWeight: 700,
                          color: COLORS.text,
                        }}
                      >
                        Live speech in English
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live Animated Waveform */}
                <div
                  style={{
                    marginTop: 28,
                    height: 88,
                    borderRadius: 16,
                    backgroundColor: "rgba(255, 222, 46, 0.06)",
                    border: `1px solid ${COLORS.yellowBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    padding: "0 24px",
                  }}
                >
                  {micBars.map((h, i) => (
                    <div
                      key={i}
                      style={{
                        width: 8,
                        height: h,
                        borderRadius: 6,
                        backgroundColor: COLORS.yellow,
                      }}
                    />
                  ))}
                </div>

                {/* Streaming Transcript */}
                <div
                  style={{
                    marginTop: 28,
                    padding: "24px 26px",
                    borderRadius: 18,
                    backgroundColor: "rgba(255,255,255,0.03)",
                    border: `1px solid ${COLORS.border}`,
                    minHeight: 240,
                    fontSize: 27,
                    lineHeight: 1.48,
                    fontWeight: 500,
                    color: COLORS.text,
                  }}
                >
                  “{ENGLISH_WORDS.slice(0, englishCount).join(" ")}”
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 15,
                  color: COLORS.muted,
                  display: "flex",
                  justifyContent: "space-between",
                }}
              >
                <span>LIVE AUDIO CAPTURE</span>
                <span style={{ color: COLORS.yellow }}>STREAMING → AI</span>
              </div>
            </div>

            {/* Center: Animated AI Stream Connector */}
            <div
              style={{
                width: 150,
                height: 520,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
              }}
            >
              <svg
                width="150"
                height="460"
                viewBox="0 0 150 460"
                style={{ overflow: "visible" }}
              >
                {/* Flowing curved paths with exact cubic Bezier traveling dots */}
                {[90, 230, 370].map((targetY, idx) => {
                  const t = (streamT + idx * 0.14) % 1;
                  const mt = 1 - t;
                  // Cubic Bezier: P0=(0,230), P1=(60,230), P2=(85,targetY), P3=(150,targetY)
                  const bx =
                    3 * mt * mt * t * 60 +
                    3 * mt * t * t * 85 +
                    t * t * t * 150;
                  const by =
                    mt * mt * mt * 230 +
                    3 * mt * mt * t * 230 +
                    3 * mt * t * t * targetY +
                    t * t * t * targetY;
                  return (
                    <g key={idx}>
                      <path
                        d={`M 0 230 C 60 230, 85 ${targetY}, 150 ${targetY}`}
                        fill="none"
                        stroke="rgba(255, 222, 46, 0.28)"
                        strokeWidth="3"
                        strokeDasharray="6 6"
                      />
                      <circle cx={bx} cy={by} r={5.5} fill={COLORS.yellow} />
                    </g>
                  );
                })}
              </svg>

              {/* Center AI Pill */}
              <div
                style={{
                  position: "absolute",
                  padding: "12px 16px",
                  borderRadius: 16,
                  backgroundColor: COLORS.surfaceElevated,
                  border: `1.5px solid ${COLORS.yellow}`,
                  boxShadow: "0 0 30px rgba(255, 222, 46, 0.28)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 4,
                }}
              >
                <Sparkles size={22} color={COLORS.yellow} />
                <span
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 13,
                    fontWeight: 700,
                    color: COLORS.yellow,
                  }}
                >
                  AI STREAM
                </span>
              </div>
            </div>

            {/* Right: 3 Glowing Mobile Phones */}
            <div
              style={{
                flex: 1,
                display: "flex",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              {PHONES.map((phone) => {
                const phoneSpring = spring({
                  frame: frame - (16 + phone.delayFrames),
                  fps,
                  config: SPRING_SNAPPY,
                });
                const phoneWords = phone.text.split(" ");
                const shown = Math.floor(
                  Math.min(
                    phoneWords.length,
                    Math.max(0, englishRatio * phoneWords.length + 0.5),
                  ),
                );

                return (
                  <div
                    key={phone.lang}
                    style={{
                      flex: 1,
                      height: 610,
                      borderRadius: 38,
                      backgroundColor: "#141411",
                      border: `2px solid ${phone.accent}`,
                      boxShadow: `0 24px 60px rgba(0,0,0,0.6), 0 0 32px ${phone.accent}22`,
                      padding: "20px 20px 24px 20px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      opacity: interpolate(phoneSpring, [0, 1], [0, 1]),
                      translate: `0px ${interpolate(
                        phoneSpring,
                        [0, 1],
                        [44, 0],
                      )}px`,
                    }}
                  >
                    {/* Phone Notch + Status */}
                    <div>
                      <div
                        style={{
                          width: 84,
                          height: 18,
                          borderRadius: 999,
                          backgroundColor: "#090908",
                          margin: "0 auto 18px auto",
                        }}
                      />
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          paddingBottom: 14,
                          borderBottom: `1px solid ${COLORS.border}`,
                        }}
                      >
                        <div>
                          <div
                            style={{
                              fontFamily: FONTS.mono,
                              fontSize: 13,
                              fontWeight: 700,
                              letterSpacing: "0.1em",
                              color: phone.accent,
                            }}
                          >
                            {phone.lang}
                          </div>
                          <div
                            style={{
                              fontFamily: phone.font,
                              fontSize: 22,
                              fontWeight: 700,
                              color: COLORS.text,
                              marginTop: 2,
                            }}
                          >
                            {phone.nativeLabel}
                          </div>
                        </div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 6,
                            fontFamily: FONTS.mono,
                            fontSize: 12,
                            color: COLORS.green,
                            backgroundColor: COLORS.greenSoft,
                            padding: "5px 10px",
                            borderRadius: 999,
                          }}
                        >
                          <Wifi size={13} color={COLORS.green} />
                          <span>LIVE</span>
                        </div>
                      </div>

                      {/* Translated Live Captions */}
                      <div
                        style={{
                          marginTop: 24,
                          fontFamily: phone.font,
                          fontSize: 23,
                          lineHeight: 1.56,
                          fontWeight: 500,
                          color: COLORS.text,
                        }}
                      >
                        {phoneWords.slice(0, shown).join(" ")}
                        {shown > 0 && shown < phoneWords.length && (
                          <span
                            style={{
                              display: "inline-block",
                              width: 8,
                              height: 8,
                              borderRadius: "50%",
                              backgroundColor: phone.accent,
                              marginLeft: 8,
                              verticalAlign: "middle",
                            }}
                          />
                        )}
                      </div>
                    </div>

                    {/* Phone Footer */}
                    <div
                      style={{
                        borderTop: `1px solid ${COLORS.border}`,
                        paddingTop: 14,
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: COLORS.muted,
                      }}
                    >
                      <span>OCvoice</span>
                      <span style={{ color: COLORS.green }}>● SYNCED</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Caption */}
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: COLORS.muted,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>LIVE IN CHURCHES TODAY · ZERO HARDWARE HEADSETS</span>
            <span style={{ color: COLORS.yellow }}>BUILT BY A CARPENTER + AI</span>
          </div>
        </AbsoluteFill>
      )}

      {/* ================================================================ */}
      {/* ACT 2 (8 - 16s): JARVIS / OCASSIST + HUMAN APPROVAL GATE         */}
      {/* ================================================================ */}
      {frame >= 470 && (
        <AbsoluteFill
          style={{
            opacity: act2Opacity,
            padding: "56px 84px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          }}
        >
          {/* Header */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "flex-end",
              opacity: interpolate(act2Header, [0, 1], [0, 1]),
              translate: `0px ${interpolate(act2Header, [0, 1], [20, 0])}px`,
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 17,
                  letterSpacing: "0.18em",
                  color: COLORS.yellow,
                  fontWeight: 600,
                }}
              >
                02 · “JARVIS” / OCASSIST — PERSONAL AI SYSTEM
              </div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 52,
                  fontWeight: 800,
                  letterSpacing: "-0.025em",
                  marginTop: 8,
                }}
              >
                AI Prepares the Work. You Approve the Action.
              </div>
            </div>

            <div
              style={{
                padding: "12px 22px",
                borderRadius: 999,
                backgroundColor: isApproved
                  ? COLORS.greenSoft
                  : COLORS.yellowSoft,
                border: `1.5px solid ${
                  isApproved ? COLORS.green : COLORS.yellowBorder
                }`,
                fontFamily: FONTS.mono,
                fontSize: 17,
                fontWeight: 700,
                color: isApproved ? COLORS.green : COLORS.yellow,
                display: "flex",
                alignItems: "center",
                gap: 10,
              }}
            >
              <ShieldCheck size={20} />
              <span>{isApproved ? "ACTION APPROVED" : "HUMAN IN THE LOOP"}</span>
            </div>
          </div>

          {/* 3-Column Workflow: Inputs -> AI Prep Layer -> Human Approval Gate */}
          <div
            style={{
              display: "flex",
              alignItems: "stretch",
              gap: 32,
              flex: 1,
              marginTop: 36,
              marginBottom: 24,
            }}
          >
            {/* Column 1: Personal Context Inputs */}
            <div
              style={{
                width: 440,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                gap: 22,
              }}
            >
              {sources.map((src) => {
                const s = spring({
                  frame: a2 - src.delay,
                  fps,
                  config: SPRING_SNAPPY,
                });
                const Icon = src.icon;
                return (
                  <div
                    key={src.title}
                    style={{
                      flex: 1,
                      borderRadius: 20,
                      backgroundColor: COLORS.surface,
                      border: `1.5px solid ${COLORS.borderStrong}`,
                      padding: "24px 26px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      opacity: interpolate(s, [0, 1], [0, 1]),
                      translate: `${interpolate(s, [0, 1], [-36, 0])}px 0px`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                        }}
                      >
                        <div
                          style={{
                            width: 44,
                            height: 44,
                            borderRadius: 12,
                            backgroundColor: COLORS.yellowSoft,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <Icon size={22} color={COLORS.yellow} />
                        </div>
                        <span style={{ fontSize: 25, fontWeight: 700 }}>
                          {src.title}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: FONTS.mono,
                          fontSize: 13,
                          fontWeight: 600,
                          color: COLORS.yellow,
                          backgroundColor: COLORS.yellowSoft,
                          padding: "5px 12px",
                          borderRadius: 999,
                        }}
                      >
                        {src.badge}
                      </span>
                    </div>
                    <div
                      style={{
                        fontSize: 20,
                        color: COLORS.muted,
                        lineHeight: 1.4,
                      }}
                    >
                      {src.detail}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Column 2: AI Prep Layer */}
            <div
              style={{
                width: 430,
                borderRadius: 24,
                backgroundColor: COLORS.surfaceElevated,
                border: `1.5px solid ${COLORS.yellowBorder}`,
                padding: "32px 28px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                boxShadow: "0 20px 56px rgba(0,0,0,0.45)",
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    color: COLORS.yellow,
                    fontWeight: 700,
                    letterSpacing: "0.1em",
                  }}
                >
                  <Sparkles size={20} color={COLORS.yellow} />
                  <span>AI PREP LAYER</span>
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 30,
                    fontWeight: 700,
                    marginTop: 10,
                    lineHeight: 1.2,
                  }}
                >
                  Synthesizes &amp; Prepares
                </div>
                <div
                  style={{
                    fontSize: 19,
                    color: COLORS.muted,
                    marginTop: 10,
                    lineHeight: 1.45,
                  }}
                >
                  Reads your rules, spots conflicts, and prepares clean drafts —
                  never sends blindly.
                </div>

                <div
                  style={{
                    marginTop: 34,
                    display: "flex",
                    flexDirection: "column",
                    gap: 18,
                  }}
                >
                  {prepSteps.map((step) => {
                    const done = a2 >= step.doneAt;
                    const pop = spring({
                      frame: a2 - step.doneAt,
                      fps,
                      config: SPRING_SNAPPY,
                    });
                    return (
                      <div
                        key={step.label}
                        style={{
                          padding: "16px 18px",
                          borderRadius: 14,
                          backgroundColor: done
                            ? COLORS.greenSoft
                            : "rgba(255,255,255,0.03)",
                          border: `1px solid ${
                            done ? COLORS.greenBorder : COLORS.border
                          }`,
                          display: "flex",
                          alignItems: "center",
                          gap: 14,
                          fontSize: 19,
                          fontWeight: done ? 600 : 400,
                          color: done ? COLORS.text : COLORS.muted,
                          scale: done
                            ? `${interpolate(pop, [0, 1], [0.95, 1])}`
                            : "1",
                        }}
                      >
                        <CheckCircle2
                          size={22}
                          color={done ? COLORS.green : COLORS.subtle}
                        />
                        <span>{step.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  color: COLORS.muted,
                  borderTop: `1px solid ${COLORS.border}`,
                  paddingTop: 16,
                }}
              >
                ZERO AUTONOMOUS SURPRISES
              </div>
            </div>

            {/* Column 3: Human Approval Gate Card */}
            <div
              style={{
                flex: 1,
                borderRadius: 26,
                backgroundColor: isApproved
                  ? "rgba(74, 222, 128, 0.08)"
                  : COLORS.surface,
                border: `2px solid ${
                  isApproved ? COLORS.green : COLORS.yellow
                }`,
                boxShadow: isApproved
                  ? "0 0 60px rgba(74, 222, 128, 0.22), 0 28px 70px rgba(0,0,0,0.55)"
                  : "0 0 40px rgba(255, 222, 46, 0.14), 0 28px 70px rgba(0,0,0,0.55)",
                padding: "34px 36px",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                position: "relative",
                opacity: interpolate(gateCardSpring, [0, 1], [0, 1]),
                translate: `${interpolate(
                  gateCardSpring,
                  [0, 1],
                  [42, 0],
                )}px 0px`,
              }}
            >
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      padding: "8px 16px",
                      borderRadius: 10,
                      backgroundColor: isApproved
                        ? COLORS.green
                        : COLORS.yellow,
                      color: COLORS.bg,
                      fontFamily: FONTS.mono,
                      fontSize: 15,
                      fontWeight: 700,
                      letterSpacing: "0.08em",
                    }}
                  >
                    {isApproved
                      ? "✓ APPROVED & EXECUTED"
                      : "HUMAN APPROVAL GATE"}
                  </div>
                  <span
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 15,
                      color: COLORS.muted,
                    }}
                  >
                    1 CLICK TO SHIP
                  </span>
                </div>

                {/* Alert Row */}
                <div
                  style={{
                    marginTop: 26,
                    padding: "16px 20px",
                    borderRadius: 14,
                    backgroundColor: "rgba(255, 222, 46, 0.09)",
                    border: `1px solid ${COLORS.yellowBorder}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    fontSize: 20,
                    fontWeight: 600,
                    color: COLORS.yellow,
                  }}
                >
                  <span>Calendar conflict found</span>
                  <span style={{ fontFamily: FONTS.mono, fontSize: 17 }}>
                    Thu 14:00 → Thu 16:00
                  </span>
                </div>

                {/* Draft Preview Box */}
                <div
                  style={{
                    marginTop: 22,
                    padding: "24px 26px",
                    borderRadius: 18,
                    backgroundColor: "rgba(255,255,255,0.035)",
                    border: `1px solid ${COLORS.border}`,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONTS.mono,
                      fontSize: 14,
                      color: COLORS.muted,
                      marginBottom: 12,
                      letterSpacing: "0.08em",
                    }}
                  >
                    DRAFT READY · TO: WORKSHOP TEAM
                  </div>
                  <div
                    style={{
                      fontSize: 24,
                      lineHeight: 1.48,
                      color: COLORS.text,
                      fontWeight: 500,
                    }}
                  >
                    “Hi team — I spotted a travel overlap on Thursday at 14:00.
                    Does 16:00 work instead? Updated invite attached.”
                  </div>
                </div>
              </div>

              {/* Action Row with Tactile Checkmark Click */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  paddingTop: 24,
                  borderTop: `1px solid ${COLORS.border}`,
                  position: "relative",
                }}
              >
                <span
                  style={{
                    fontSize: 23,
                    fontWeight: 600,
                    color: isApproved ? COLORS.green : COLORS.text,
                  }}
                >
                  {isApproved
                    ? "Reply sent · Calendar updated"
                    : "Approve action?"}
                </span>

                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                    position: "relative",
                  }}
                >
                  {!isApproved && (
                    <div
                      style={{
                        padding: "14px 22px",
                        borderRadius: 14,
                        border: `1px solid ${COLORS.borderStrong}`,
                        color: COLORS.muted,
                        fontSize: 19,
                        fontWeight: 600,
                      }}
                    >
                      Edit
                    </div>
                  )}

                  {/* Tactile Approve Button */}
                  <div style={{ position: "relative" }}>
                    {/* Green Ripple on Click */}
                    {isApproved && (
                      <div
                        style={{
                          position: "absolute",
                          inset: -6,
                          borderRadius: 20,
                          border: `3px solid ${COLORS.green}`,
                          scale: `${rippleScale}`,
                          opacity: rippleOpacity,
                        }}
                      />
                    )}
                    <div
                      style={{
                        padding: "16px 30px",
                        borderRadius: 14,
                        backgroundColor: isApproved
                          ? COLORS.green
                          : COLORS.yellow,
                        color: COLORS.bg,
                        fontSize: 21,
                        fontWeight: 800,
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                        scale: `${
                          isApproved
                            ? interpolate(approvePop, [0, 1], [0.92, 1])
                            : clickPress
                        }`,
                        boxShadow: isApproved
                          ? "0 0 32px rgba(74, 222, 128, 0.45)"
                          : "0 10px 28px rgba(255, 222, 46, 0.25)",
                      }}
                    >
                      <Check size={24} strokeWidth={3} />
                      <span>{isApproved ? "Approved" : "Approve & Send"}</span>
                    </div>

                    {/* Pointer gliding onto Approve button */}
                    {a2 >= 216 && a2 < 350 && (
                      <div
                        style={{
                          position: "absolute",
                          right: 18,
                          bottom: -22,
                          translate: `${cursorX}px ${cursorY}px`,
                          opacity: interpolate(
                            a2,
                            [216, 232, 325, 348],
                            [0, 1, 1, 0],
                            {
                              extrapolateLeft: "clamp",
                              extrapolateRight: "clamp",
                            },
                          ),
                          filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.75))",
                        }}
                      >
                        <MousePointer2
                          size={38}
                          color={COLORS.text}
                          fill={COLORS.bg}
                          strokeWidth={2}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: COLORS.muted,
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <span>INBOX · CALENDAR · TASKS → ONE PREP LAYER</span>
            <span style={{ color: isApproved ? COLORS.green : COLORS.yellow }}>
              SPEED OF AI · JUDGMENT OF A HUMAN
            </span>
          </div>
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
