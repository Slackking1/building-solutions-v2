export const COLORS = {
  bg: "#0E0E0C",
  surface: "#171713",
  surfaceElevated: "#1F1F1A",
  surfaceGlass: "rgba(23, 23, 19, 0.90)",
  border: "rgba(247, 246, 241, 0.11)",
  borderStrong: "rgba(247, 246, 241, 0.22)",
  text: "#F7F6F1",
  muted: "#9E9C8E",
  subtle: "#6C6A5F",
  yellow: "#FFDE2E",
  yellowSoft: "rgba(255, 222, 46, 0.14)",
  yellowBorder: "rgba(255, 222, 46, 0.45)",
  red: "#EF4444",
  redSoft: "rgba(239, 68, 68, 0.15)",
  redBorder: "rgba(239, 68, 68, 0.45)",
  green: "#4ADE80",
  greenSoft: "rgba(74, 222, 128, 0.14)",
  greenBorder: "rgba(74, 222, 128, 0.48)",
} as const;

export const FONTS = {
  display: '"Montserrat", "Space Grotesk", sans-serif',
  sans: '"Space Grotesk", "Montserrat", "Noto Sans Georgian", sans-serif',
  georgian: '"Noto Sans Georgian", "Space Grotesk", sans-serif',
  mono: '"JetBrains Mono", monospace',
} as const;

export const FPS = 60;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const SPRING_SNAPPY = {
  damping: 20,
  stiffness: 200,
  mass: 0.9,
} as const;

export const SPRING_SMOOTH = {
  damping: 24,
  stiffness: 130,
  mass: 1.0,
} as const;

export const SPRING_BOUNCY = {
  damping: 14,
  stiffness: 220,
  mass: 0.85,
} as const;
