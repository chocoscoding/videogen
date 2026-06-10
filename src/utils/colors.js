/**
 * Brand color palettes and gradient presets.
 * Use these tokens across all components for visual consistency.
 * Inspired by high-performing social media reels: bold, high-contrast, vibrant.
 *
 * USAGE:
 * import { PALETTES, GRADIENTS, gradientText } from "../utils/colors";
 * const palette = PALETTES.darkGold;
 * <div style={{ backgroundColor: palette.bg }}>
 */

export const PALETTES = {
  /** Dark premium — black/charcoal base with gold/white accents */
  darkGold: {
    bg: "#0A0A0A",
    primary: "#FFD700",
    secondary: "#FFFFFF",
    accent: "#FF6B35",
    muted: "#888888",
    overlay: "rgba(0,0,0,0.7)",
  },

  /** Neon cyber — dark base with electric neon pops */
  neonCyber: {
    bg: "#050510",
    primary: "#00F5FF",
    secondary: "#FF00FF",
    accent: "#FFFF00",
    muted: "#444466",
    overlay: "rgba(5,5,16,0.8)",
  },

  /** Clean white — minimal, editorial, high-trust */
  cleanWhite: {
    bg: "#FFFFFF",
    primary: "#111111",
    secondary: "#333333",
    accent: "#FF3B30",
    muted: "#999999",
    overlay: "rgba(255,255,255,0.85)",
  },

  /** Warm sunset — orange/red gradient energy */
  warmSunset: {
    bg: "#1A0A00",
    primary: "#FF6B35",
    secondary: "#FFD700",
    accent: "#FF1744",
    muted: "#664422",
    overlay: "rgba(26,10,0,0.75)",
  },

  /** Deep purple — luxury, mystery, authority */
  deepPurple: {
    bg: "#0D0020",
    primary: "#9B59B6",
    secondary: "#E8DAEF",
    accent: "#FF6B9D",
    muted: "#4A235A",
    overlay: "rgba(13,0,32,0.8)",
  },

  /** Ocean blue — trust, calm, professional */
  oceanBlue: {
    bg: "#001A33",
    primary: "#0099FF",
    secondary: "#FFFFFF",
    accent: "#00FFB3",
    muted: "#003366",
    overlay: "rgba(0,26,51,0.8)",
  },

  /** Emerald green — growth, money, nature */
  emeraldGreen: {
    bg: "#001A0A",
    primary: "#00C853",
    secondary: "#FFFFFF",
    accent: "#FFD700",
    muted: "#004D20",
    overlay: "rgba(0,26,10,0.8)",
  },

  /** Rose gold — feminine, luxury, beauty */
  roseGold: {
    bg: "#1A0A0D",
    primary: "#E8A0A0",
    secondary: "#FFFFFF",
    accent: "#FFD700",
    muted: "#664444",
    overlay: "rgba(26,10,13,0.8)",
  },

  /** Monochrome — ultra-minimal, editorial, timeless */
  monochrome: {
    bg: "#0A0A0A",
    primary: "#FFFFFF",
    secondary: "#CCCCCC",
    accent: "#888888",
    muted: "#444444",
    overlay: "rgba(0,0,0,0.7)",
  },

  /** Fire red — urgency, energy, sports */
  fireRed: {
    bg: "#0A0000",
    primary: "#FF1744",
    secondary: "#FFFFFF",
    accent: "#FF6D00",
    muted: "#440000",
    overlay: "rgba(10,0,0,0.8)",
  },
};

/** Gradient presets — use as CSS background values */
export const GRADIENTS = {
  goldBlack: "linear-gradient(135deg, #FFD700 0%, #FF6B35 50%, #0A0A0A 100%)",
  neonPurple: "linear-gradient(135deg, #00F5FF 0%, #FF00FF 100%)",
  sunsetFire: "linear-gradient(180deg, #FF6B35 0%, #FF1744 50%, #1A0A00 100%)",
  midnightBlue: "linear-gradient(180deg, #001A33 0%, #0099FF 100%)",
  emeraldDark: "linear-gradient(135deg, #001A0A 0%, #00C853 100%)",
  roseDark: "linear-gradient(135deg, #1A0A0D 0%, #E8A0A0 100%)",
  darkFade: "linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.9) 100%)",
  lightFade: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.95) 100%)",
  radialGlow: "radial-gradient(circle at center, rgba(255,215,0,0.3) 0%, transparent 70%)",
  radialCyan: "radial-gradient(circle at center, rgba(0,245,255,0.3) 0%, transparent 70%)",
  topVignette: "linear-gradient(180deg, rgba(0,0,0,0.6) 0%, transparent 40%)",
  bottomVignette: "linear-gradient(0deg, rgba(0,0,0,0.8) 0%, transparent 50%)",
  sideVignette: "linear-gradient(90deg, rgba(0,0,0,0.6) 0%, transparent 30%, transparent 70%, rgba(0,0,0,0.6) 100%)",
};

/**
 * Text gradient helper — returns inline style for gradient text.
 * @example
 * <span style={{ ...gradientText(GRADIENTS.goldBlack), fontSize: 80 }}>GOLD TEXT</span>
 */
export const gradientText = (gradient) => ({
  background: gradient,
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  backgroundClip: "text",
});

/**
 * Generate a rgba color with custom opacity from a hex color.
 * @param {string} hex - Hex color (e.g., "#FFD700")
 * @param {number} opacity - Opacity 0-1
 * @returns {string} rgba color string
 */
export const hexToRgba = (hex, opacity) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${opacity})`;
};
