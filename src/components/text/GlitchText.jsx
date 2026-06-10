/**
 * GlitchText
 *
 * DESCRIPTION:
 * Renders text with a digital glitch effect — random character scrambling,
 * RGB channel offset, and horizontal scan-line tears. Creates a cyberpunk/
 * hacker aesthetic. The glitch can be continuous or triggered at specific frames.
 *
 * VISUAL CUE:
 * Text that appears to "corrupt" and then resolve — characters flicker between
 * random symbols before settling on the real text. RGB color channels appear
 * offset (red slightly left, blue slightly right). Scan lines tear horizontally.
 * Seen in tech, gaming, and edgy brand content.
 *
 * USE CASES:
 * - Tech/gaming/crypto content intros
 * - "Reveal" moments (text resolves from glitch to real)
 * - Cyberpunk aesthetic scenes
 * - Dramatic chapter transitions
 * - Any content targeting Gen Z / gaming audiences
 *
 * PROPS:
 * @param {string} text - The text to display
 * @param {string} [color="#00F5FF"] - Base text color
 * @param {number} [fontSize=100] - Font size in px
 * @param {string} [fontFamily="'Courier New', monospace"] - Font (monospace recommended)
 * @param {number} [glitchIntensity=0.3] - How often glitch triggers (0-1)
 * @param {boolean} [rgbSplit=true] - Enable RGB channel offset effect
 * @param {number} [delay=0] - Frame delay before text appears
 * @param {number} [revealDuration=40] - Frames for the scramble→reveal animation
 */

import { useCurrentFrame } from "remotion";

const GLITCH_CHARS = "!@#$%^&*<>?/\\|[]{}0123456789ABCDEF";

const scramble = (text, progress, seed) => {
  return text
    .split("")
    .map((char, i) => {
      if (char === " ") return " ";
      const revealThreshold = i / text.length;
      if (progress > revealThreshold + 0.1) return char;
      if (progress > revealThreshold) {
        const idx = Math.floor((seed * (i + 1) * 13.7) % GLITCH_CHARS.length);
        return GLITCH_CHARS[idx];
      }
      const idx = Math.floor((seed * (i + 1) * 7.3) % GLITCH_CHARS.length);
      return GLITCH_CHARS[idx];
    })
    .join("");
};

export const GlitchText = ({
  text = "GLITCH",
  color = "#00F5FF",
  fontSize = 100,
  fontFamily = "'Courier New', monospace",
  glitchIntensity = 0.3,
  rgbSplit = true,
  delay = 0,
  revealDuration = 40,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / revealDuration);

  // Ongoing glitch after reveal
  const isGlitching = progress >= 1 && Math.sin(frame * 2.3) > 1 - glitchIntensity;
  const seed = isGlitching ? (frame * 0.37) % 1 : 0.5;
  const displayText = progress < 1 ? scramble(text, progress, (f * 0.1) % 1) : text;

  const glitchOffset = isGlitching ? Math.sin(frame * 5.7) * 4 : 0;

  const baseStyle = {
    fontSize,
    fontFamily,
    fontWeight: "700",
    letterSpacing: 4,
    textTransform: "uppercase",
    position: "relative",
    display: "inline-block",
  };

  if (rgbSplit && (progress < 1 || isGlitching)) {
    const offset = isGlitching ? 4 : (1 - progress) * 8;
    return (
      <div style={{ position: "relative", display: "inline-block" }}>
        {/* Red channel */}
        <span
          style={{
            ...baseStyle,
            color: "#FF0000",
            position: "absolute",
            left: -offset,
            top: 0,
            opacity: 0.7,
          }}
        >
          {displayText}
        </span>
        {/* Blue channel */}
        <span
          style={{
            ...baseStyle,
            color: "#0000FF",
            position: "absolute",
            left: offset,
            top: 0,
            opacity: 0.7,
          }}
        >
          {displayText}
        </span>
        {/* Main */}
        <span
          style={{
            ...baseStyle,
            color,
            position: "relative",
            transform: `translateX(${glitchOffset}px)`,
          }}
        >
          {displayText}
        </span>
      </div>
    );
  }

  return (
    <span style={{ ...baseStyle, color, opacity: progress > 0 ? 1 : 0 }}>
      {displayText}
    </span>
  );
};
