/**
 * GlowPulse
 *
 * DESCRIPTION:
 * Wraps content in a pulsing glow/halo effect. The glow expands and contracts
 * rhythmically, drawing attention to the wrapped element. Can be synced to
 * a BPM for music-driven content.
 *
 * VISUAL CUE:
 * A soft, colored glow radiating from behind an element — like a neon sign
 * or a glowing orb. The glow pulses in and out, creating a heartbeat-like
 * rhythm. Seen in premium brand content, gaming, and crypto reels.
 *
 * USE CASES:
 * - Highlighting a key stat or number
 * - Logo/brand reveal with glow
 * - CTA button emphasis
 * - "Power up" or achievement moments
 * - Premium/luxury product highlights
 *
 * PROPS:
 * @param {React.ReactNode} children - Content to glow
 * @param {string} [color="#FFD700"] - Glow color
 * @param {number} [minBlur=10] - Minimum glow blur in px
 * @param {number} [maxBlur=40] - Maximum glow blur in px
 * @param {number} [speed=0.1] - Pulse speed (radians per frame)
 * @param {number} [delay=0] - Frame delay before glow starts
 * @param {number} [opacity=0.8] - Glow opacity
 */

import { useCurrentFrame } from "remotion";

export const GlowPulse = ({
  children,
  color = "#FFD700",
  minBlur = 10,
  maxBlur = 40,
  speed = 0.1,
  delay = 0,
  opacity = 0.8,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const pulse = (Math.sin(f * speed) + 1) / 2; // 0 to 1
  const blur = minBlur + (maxBlur - minBlur) * pulse;
  const glowOpacity = (0.5 + pulse * 0.5) * opacity;

  return (
    <div style={{ position: "relative", display: "inline-flex" }}>
      {/* Glow layer */}
      <div
        style={{
          position: "absolute",
          inset: -blur,
          borderRadius: "inherit",
          backgroundColor: color,
          filter: `blur(${blur}px)`,
          opacity: glowOpacity,
          pointerEvents: "none",
        }}
      />
      {/* Content */}
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
};
