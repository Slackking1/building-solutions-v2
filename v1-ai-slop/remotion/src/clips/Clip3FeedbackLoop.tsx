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
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  FolderOpen,
  HelpCircle,
  MessageSquare,
  RefreshCw,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import { CanvasBackdrop } from "../components/CanvasBackdrop";
import { COLORS, FONTS, SPRING_BOUNCY, SPRING_SMOOTH, SPRING_SNAPPY } from "../theme";

export const Clip3FeedbackLoop: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Timeline (60fps, total 1200 frames = 20s):
  // 0 - 390 (0 - 6.5s): Left "Linear Chatbot" builds & hits red Fragile Output
  // 390 - 930 (6.5 - 15.5s): Right "AI System (Closed Feedback Loop)" ignites, catches error, self-corrects, turns Verified Green
  // 930 - 1200 (15.5 - 20s): Editorial punchline bar illuminates cleanly at the bottom

  const headerSpring = spring({ frame, fps, config: SPRING_SMOOTH });

  // Left side milestones
  const leftPanelIn = spring({ frame: frame - 10, fps, config: SPRING_SMOOTH });
  const leftStep1 = spring({ frame: frame - 32, fps, config: SPRING_SNAPPY });
  const leftStep2 = spring({ frame: frame - 105, fps, config: SPRING_SNAPPY });
  const leftStep3 = spring({ frame: frame - 195, fps, config: SPRING_BOUNCY });
  const leftFailed = frame >= 195;

  // Gently dim left panel once right system takes center stage (keeps clear comparison)
  const leftFocusOpacity = interpolate(frame, [385, 435], [1, 0.52], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Right side milestones
  const rightPanelIn = spring({
    frame: frame - 385,
    fps,
    config: SPRING_SMOOTH,
  });
  const ctxNode = spring({ frame: frame - 420, fps, config: SPRING_SNAPPY });
  const toolsNode = spring({ frame: frame - 492, fps, config: SPRING_SNAPPY });
  const verifyNode = spring({ frame: frame - 564, fps, config: SPRING_SNAPPY });

  // First pass catches error (f=636..760), loops back to self-correct (f=672..768), re-verifies green (f=792)
  const errorCaught = frame >= 636 && frame < 792;
  const selfCorrecting = frame >= 668 && frame < 785;
  const loopProgress = interpolate(frame, [668, 768], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  const verifiedPass = frame >= 792;
  const outputNode = spring({ frame: frame - 822, fps, config: SPRING_BOUNCY });

  // Continuous gentle ambient loop pulse after verification
  const ambientPulse = ((frame - 840) % 90) / 90;

  // Bottom punchline banner (f=930..1200)
  const punchlineSpring = spring({
    frame: frame - 930,
    fps,
    config: SPRING_SMOOTH,
  });

  const glow = verifiedPass
    ? "green"
    : errorCaught
      ? "yellow"
      : leftFailed && frame < 390
        ? "red"
        : "yellow";

  return (
    <AbsoluteFill style={{ fontFamily: FONTS.sans, color: COLORS.text }}>
      <CanvasBackdrop accentGlow={glow} glowIntensity={0.09} />

      <AbsoluteFill
        style={{
          padding: "48px 76px 44px 76px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 24,
        }}
      >
        {/* Top Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            opacity: interpolate(headerSpring, [0, 1], [0, 1]),
            translate: `0px ${interpolate(headerSpring, [0, 1], [16, 0])}px`,
          }}
        >
          <div>
            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 16,
                letterSpacing: "0.18em",
                color: COLORS.yellow,
                fontWeight: 600,
              }}
            >
              THE REAL ARCHITECTURAL SHIFT
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "-0.025em",
                marginTop: 4,
              }}
            >
              Linear Chatbot vs. Closed-Loop AI System
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: verifiedPass
                ? COLORS.green
                : frame >= 390
                  ? COLORS.yellow
                  : COLORS.red,
              padding: "10px 20px",
              borderRadius: 999,
              backgroundColor: verifiedPass
                ? COLORS.greenSoft
                : frame >= 390
                  ? COLORS.yellowSoft
                  : COLORS.redSoft,
              border: `1px solid ${
                verifiedPass
                  ? COLORS.greenBorder
                  : frame >= 390
                    ? COLORS.yellowBorder
                    : COLORS.redBorder
              }`,
              fontWeight: 700,
            }}
          >
            {verifiedPass
              ? "✓ CLOSED FEEDBACK LOOP VERIFIED"
              : frame >= 390
                ? "BUILDING CLOSED LOOP…"
                : "ONE-SHOT GUESSING"}
          </div>
        </div>

        {/* Main Split Comparison Row (Fixed clean height so bottom punchline never collides) */}
        <div
          style={{
            display: "flex",
            gap: 32,
            height: 688,
          }}
        >
          {/* ========================================================== */}
          {/* LEFT PANEL: LINEAR CHATBOT                                 */}
          {/* ========================================================== */}
          <div
            style={{
              width: 610,
              borderRadius: 24,
              backgroundColor: COLORS.surface,
              border: `1.5px solid ${
                leftFailed ? COLORS.redBorder : COLORS.borderStrong
              }`,
              padding: "30px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              opacity:
                interpolate(leftPanelIn, [0, 1], [0, 1]) * leftFocusOpacity,
              translate: `0px ${interpolate(leftPanelIn, [0, 1], [24, 0])}px`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    letterSpacing: "0.14em",
                    color: leftFailed ? COLORS.red : COLORS.muted,
                    fontWeight: 700,
                  }}
                >
                  OLD WAY · LINEAR CHATBOT
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 30,
                    fontWeight: 700,
                    marginTop: 4,
                  }}
                >
                  One-Shot Guess
                </div>
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 13,
                  padding: "6px 12px",
                  borderRadius: 8,
                  backgroundColor: COLORS.redSoft,
                  color: COLORS.red,
                  fontWeight: 700,
                }}
              >
                OPEN LOOP
              </span>
            </div>

            {/* Linear 3-step vertical flow */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
              }}
            >
              {/* Node 1: Prompt */}
              <div
                style={{
                  width: "100%",
                  padding: "22px 24px",
                  borderRadius: 16,
                  backgroundColor: COLORS.surfaceElevated,
                  border: `1px solid ${COLORS.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: interpolate(leftStep1, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(leftStep1, [0, 1], [20, 0])}px`,
                }}
              >
                <MessageSquare size={26} color={COLORS.muted} />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700 }}>Prompt</div>
                  <div style={{ fontSize: 17, color: COLORS.muted }}>
                    “Write me a presentation on AI…”
                  </div>
                </div>
              </div>

              <ArrowDown
                size={26}
                color={COLORS.subtle}
                style={{ opacity: interpolate(leftStep2, [0, 1], [0, 1]) }}
              />

              {/* Node 2: One-shot guess in the dark */}
              <div
                style={{
                  width: "100%",
                  padding: "22px 24px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255,255,255,0.02)",
                  border: `1.5px dashed ${COLORS.borderStrong}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: interpolate(leftStep2, [0, 1], [0, 1]),
                  translate: `0px ${interpolate(leftStep2, [0, 1], [20, 0])}px`,
                }}
              >
                <HelpCircle size={26} color={COLORS.muted} />
                <div>
                  <div style={{ fontSize: 22, fontWeight: 700 }}>
                    One-Shot Guess in the Dark
                  </div>
                  <div style={{ fontSize: 17, color: COLORS.muted }}>
                    No files · No rules · Cannot test itself
                  </div>
                </div>
              </div>

              <ArrowDown
                size={26}
                color={leftFailed ? COLORS.red : COLORS.subtle}
                style={{ opacity: interpolate(leftStep3, [0, 1], [0, 1]) }}
              />

              {/* Node 3: Fragile Output (Red Warning) */}
              <div
                style={{
                  width: "100%",
                  padding: "24px 24px",
                  borderRadius: 18,
                  backgroundColor: COLORS.redSoft,
                  border: `2px solid ${COLORS.red}`,
                  boxShadow: "0 0 32px rgba(239, 68, 68, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: interpolate(leftStep3, [0, 1], [0, 1]),
                  scale: `${interpolate(leftStep3, [0, 1], [0.92, 1])}`,
                }}
              >
                <AlertTriangle size={30} color={COLORS.red} />
                <div>
                  <div
                    style={{
                      fontSize: 24,
                      fontWeight: 800,
                      color: COLORS.red,
                    }}
                  >
                    Fragile Output
                  </div>
                  <div style={{ fontSize: 17, color: COLORS.text, marginTop: 2 }}>
                    Generic · Unverified · Breaks on real edge cases
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                color: COLORS.muted,
                borderTop: `1px solid ${COLORS.border}`,
                paddingTop: 14,
              }}
            >
              NO CONTEXT IN · NO FEEDBACK BACK
            </div>
          </div>

          {/* ========================================================== */}
          {/* RIGHT PANEL: AI SYSTEM (CLOSED FEEDBACK LOOP)              */}
          {/* ========================================================== */}
          <div
            style={{
              flex: 1,
              borderRadius: 24,
              backgroundColor: verifiedPass
                ? "rgba(74, 222, 128, 0.04)"
                : COLORS.surface,
              border: `2px solid ${
                verifiedPass
                  ? COLORS.green
                  : frame >= 390
                    ? COLORS.yellowBorder
                    : COLORS.border
              }`,
              boxShadow: verifiedPass
                ? "0 0 56px rgba(74, 222, 128, 0.16)"
                : "0 20px 60px rgba(0,0,0,0.45)",
              padding: "30px 36px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              position: "relative",
              opacity: interpolate(rightPanelIn, [0, 1], [0.22, 1]),
            }}
          >
            {/* Right Panel Header */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div>
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 14,
                    letterSpacing: "0.14em",
                    color: verifiedPass ? COLORS.green : COLORS.yellow,
                    fontWeight: 700,
                  }}
                >
                  THE SYSTEM WAY · CLOSED FEEDBACK LOOP
                </div>
                <div
                  style={{
                    fontFamily: FONTS.display,
                    fontSize: 30,
                    fontWeight: 800,
                    marginTop: 4,
                  }}
                >
                  Context In → Execute → Verify → Self-Correct
                </div>
              </div>
              <span
                style={{
                  fontFamily: FONTS.mono,
                  fontSize: 14,
                  padding: "7px 14px",
                  borderRadius: 10,
                  backgroundColor: verifiedPass
                    ? COLORS.green
                    : COLORS.yellowSoft,
                  color: verifiedPass ? COLORS.bg : COLORS.yellow,
                  fontWeight: 700,
                }}
              >
                {verifiedPass ? "✓ VERIFIED" : "CLOSED LOOP"}
              </span>
            </div>

            {/* 2×2 Architectural Grid + Explicit Self-Correct Loop Bar */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {/* TOP ROW: Rich Context In -> Agent + Terminal Tools */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                {/* Node 1: Rich Context In */}
                <div
                  style={{
                    flex: 1,
                    height: 184,
                    borderRadius: 18,
                    backgroundColor: "rgba(255, 222, 46, 0.08)",
                    border: `1.5px solid ${COLORS.yellow}`,
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: interpolate(ctxNode, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(ctxNode, [0, 1], [22, 0])}px`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <FolderOpen size={28} color={COLORS.yellow} />
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: COLORS.yellow,
                        fontWeight: 700,
                      }}
                    >
                      STEP 01
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 25,
                        fontWeight: 800,
                        color: COLORS.text,
                      }}
                    >
                      Rich Context In
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        color: COLORS.muted,
                        marginTop: 4,
                      }}
                    >
                      Files · Rules · Calendar · Brand
                    </div>
                  </div>
                </div>

                <ArrowRight
                  size={30}
                  color={COLORS.yellow}
                  style={{ opacity: interpolate(toolsNode, [0, 1], [0, 1]) }}
                />

                {/* Node 2: Agent + Terminal Tools */}
                <div
                  style={{
                    flex: 1,
                    height: 184,
                    borderRadius: 18,
                    backgroundColor: selfCorrecting
                      ? "rgba(255, 222, 46, 0.14)"
                      : COLORS.surfaceElevated,
                    border: `1.5px solid ${
                      selfCorrecting ? COLORS.yellow : COLORS.borderStrong
                    }`,
                    boxShadow: selfCorrecting
                      ? "0 0 34px rgba(255, 222, 46, 0.25)"
                      : "none",
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: interpolate(toolsNode, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(
                      toolsNode,
                      [0, 1],
                      [22, 0],
                    )}px`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <Terminal size={28} color={COLORS.yellow} />
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: selfCorrecting ? COLORS.yellow : COLORS.muted,
                        fontWeight: 700,
                      }}
                    >
                      {selfCorrecting ? "FIXING ERROR…" : "STEP 02"}
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 25,
                        fontWeight: 800,
                        color: COLORS.text,
                      }}
                    >
                      Agent + Terminal Tools
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        color: COLORS.muted,
                        marginTop: 4,
                      }}
                    >
                      Code · Scripts · Browser · Render
                    </div>
                  </div>
                </div>
              </div>

              {/* MIDDLE FEEDBACK LOOP BAR: Self-Correct Loop Connector */}
              <div
                style={{
                  height: 76,
                  borderRadius: 16,
                  backgroundColor: errorCaught
                    ? "rgba(255, 222, 46, 0.12)"
                    : verifiedPass
                      ? "rgba(74, 222, 128, 0.08)"
                      : "rgba(255,255,255,0.025)",
                  border: `1.5px solid ${
                    errorCaught
                      ? COLORS.yellow
                      : verifiedPass
                        ? COLORS.greenBorder
                        : COLORS.border
                  }`,
                  padding: "0 24px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: interpolate(verifyNode, [0, 1], [0, 1]),
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      rotate: `${
                        selfCorrecting
                          ? -loopProgress * 360
                          : verifiedPass
                            ? -ambientPulse * 360
                            : 0
                      }deg`,
                    }}
                  >
                    <RefreshCw
                      size={24}
                      color={
                        errorCaught
                          ? COLORS.yellow
                          : verifiedPass
                            ? COLORS.green
                            : COLORS.muted
                      }
                    />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 17,
                        fontWeight: 700,
                        color: errorCaught
                          ? COLORS.yellow
                          : verifiedPass
                            ? COLORS.green
                            : COLORS.text,
                      }}
                    >
                      SELF-CORRECT FEEDBACK LOOP
                    </span>
                    <span style={{ color: COLORS.subtle }}>·</span>
                    <span style={{ fontSize: 18, color: COLORS.muted }}>
                      {errorCaught
                        ? "Caught layout bug → fixing code → re-testing automatically"
                        : verifiedPass
                          ? "Error caught & fixed before a human ever saw it"
                          : "Verify → Catch Error → Fix → Re-verify"}
                    </span>
                  </div>
                </div>

                {/* Progress pill inside loop */}
                <div
                  style={{
                    fontFamily: FONTS.mono,
                    fontSize: 15,
                    fontWeight: 700,
                    padding: "6px 14px",
                    borderRadius: 999,
                    backgroundColor: errorCaught
                      ? COLORS.redSoft
                      : verifiedPass
                        ? COLORS.greenSoft
                        : "rgba(255,255,255,0.05)",
                    color: errorCaught
                      ? COLORS.red
                      : verifiedPass
                        ? COLORS.green
                        : COLORS.muted,
                  }}
                >
                  {errorCaught
                    ? "⚠ CATCH ERROR → RETRY"
                    : verifiedPass
                      ? "✓ 0 ERRORS"
                      : "STANDBY"}
                </div>
              </div>

              {/* BOTTOM ROW: Reliable Output <- Automated Verify */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                {/* Node 4: Reliable Output (Verified Green) */}
                <div
                  style={{
                    flex: 1,
                    height: 184,
                    borderRadius: 18,
                    backgroundColor: verifiedPass
                      ? COLORS.greenSoft
                      : "rgba(255,255,255,0.02)",
                    border: `2px solid ${
                      verifiedPass ? COLORS.green : COLORS.border
                    }`,
                    boxShadow: verifiedPass
                      ? "0 0 36px rgba(74, 222, 128, 0.25)"
                      : "none",
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: verifiedPass
                      ? interpolate(outputNode, [0, 1], [0.25, 1])
                      : 0.35,
                    scale: verifiedPass
                      ? `${interpolate(outputNode, [0, 1], [0.94, 1])}`
                      : "1",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <CheckCircle2
                      size={30}
                      color={verifiedPass ? COLORS.green : COLORS.subtle}
                    />
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: verifiedPass ? COLORS.green : COLORS.subtle,
                        fontWeight: 700,
                      }}
                    >
                      VERIFIED OUTPUT
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 26,
                        fontWeight: 800,
                        color: verifiedPass ? COLORS.green : COLORS.muted,
                      }}
                    >
                      Reliable Output
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        color: verifiedPass ? COLORS.text : COLORS.subtle,
                        marginTop: 4,
                      }}
                    >
                      Tested · Repeatable · Stage-Ready
                    </div>
                  </div>
                </div>

                {/* Left-pointing arrow from Verify -> Output */}
                <div style={{ rotate: "180deg" }}>
                  <ArrowRight
                    size={30}
                    color={verifiedPass ? COLORS.green : COLORS.subtle}
                  />
                </div>

                {/* Node 3: Automated Verify */}
                <div
                  style={{
                    flex: 1,
                    height: 184,
                    borderRadius: 18,
                    backgroundColor: errorCaught
                      ? COLORS.redSoft
                      : verifiedPass
                        ? "rgba(74, 222, 128, 0.08)"
                        : COLORS.surfaceElevated,
                    border: `1.5px solid ${
                      errorCaught
                        ? COLORS.red
                        : verifiedPass
                          ? COLORS.green
                          : COLORS.borderStrong
                    }`,
                    padding: "22px 24px",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    opacity: interpolate(verifyNode, [0, 1], [0, 1]),
                    translate: `0px ${interpolate(
                      verifyNode,
                      [0, 1],
                      [22, 0],
                    )}px`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <ShieldCheck
                      size={28}
                      color={
                        errorCaught
                          ? COLORS.red
                          : verifiedPass
                            ? COLORS.green
                            : COLORS.yellow
                      }
                    />
                    <span
                      style={{
                        fontFamily: FONTS.mono,
                        fontSize: 13,
                        color: errorCaught
                          ? COLORS.red
                          : verifiedPass
                            ? COLORS.green
                            : COLORS.muted,
                        fontWeight: 700,
                      }}
                    >
                      {errorCaught
                        ? "PASS 1: CAUGHT BUG"
                        : verifiedPass
                          ? "PASS 2: ALL GREEN"
                          : "STEP 03"}
                    </span>
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 25,
                        fontWeight: 800,
                        color: COLORS.text,
                      }}
                    >
                      Automated Verify
                    </div>
                    <div
                      style={{
                        fontSize: 18,
                        color: COLORS.muted,
                        marginTop: 4,
                      }}
                    >
                      Real Browser · Tests · Visual Checks
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                fontFamily: FONTS.mono,
                fontSize: 14,
                color: verifiedPass ? COLORS.green : COLORS.muted,
                borderTop: `1px solid ${COLORS.border}`,
                paddingTop: 14,
                display: "flex",
                justifyContent: "space-between",
              }}
            >
              <span>CONTEXT IN + VERIFIED FEEDBACK BACK</span>
              <span>{verifiedPass ? "SYSTEM TRUST EARNED" : "LOOP ACTIVE"}</span>
            </div>
          </div>
        </div>

        {/* Bottom Reserved Punchline Banner (Zero overlap with comparison panels) */}
        <div
          style={{
            height: 124,
            borderRadius: 20,
            backgroundColor:
              frame >= 930 ? "rgba(255, 222, 46, 0.09)" : COLORS.surface,
            border: `1.5px solid ${
              frame >= 930 ? COLORS.yellow : COLORS.border
            }`,
            padding: "0 36px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity:
              frame >= 930
                ? interpolate(punchlineSpring, [0, 1], [0.4, 1])
                : 0.45,
            scale:
              frame >= 930
                ? `${interpolate(punchlineSpring, [0, 1], [0.98, 1])}`
                : "1",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 6,
                height: 68,
                borderRadius: 4,
                backgroundColor: COLORS.yellow,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: FONTS.display,
                  fontSize: 34,
                  fontWeight: 700,
                  color: COLORS.text,
                  letterSpacing: "-0.02em",
                }}
              >
                Half the job isn’t prompting.{" "}
                <span style={{ color: COLORS.yellow }}>
                  It’s feeding context &amp; verified feedback.
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONTS.mono,
              fontSize: 16,
              color: COLORS.yellow,
              fontWeight: 700,
              letterSpacing: "0.1em",
            }}
          >
            THINK IN SYSTEMS
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
