import React from "react";
import { AbsoluteFill } from "remotion";
import { COLORS } from "../theme";

type CanvasBackdropProps = {
  accentGlow?: "yellow" | "red" | "green" | "none";
  glowIntensity?: number;
};

export const CanvasBackdrop: React.FC<CanvasBackdropProps> = ({
  accentGlow = "yellow",
  glowIntensity = 0.08,
}) => {
  const glowColor =
    accentGlow === "red"
      ? `rgba(239, 68, 68, ${glowIntensity})`
      : accentGlow === "green"
        ? `rgba(74, 222, 128, ${glowIntensity})`
        : accentGlow === "yellow"
          ? `rgba(255, 222, 46, ${glowIntensity})`
          : "rgba(0,0,0,0)";

  return (
    <AbsoluteFill
      style={{
        backgroundColor: COLORS.bg,
        overflow: "hidden",
      }}
    >
      {/* Subtle architectural grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(247, 246, 241, 0.03) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(247, 246, 241, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: "64px 64px",
        }}
      />

      {/* Ambient keynote radial glow */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 68% 54% at 50% 42%, ${glowColor} 0%, rgba(14, 14, 12, 0) 72%)`,
        }}
      />

      {/* Subtle corner vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 95% 95% at 50% 50%, rgba(14, 14, 12, 0) 58%, rgba(6, 6, 5, 0.58) 100%)",
        }}
      />
    </AbsoluteFill>
  );
};
