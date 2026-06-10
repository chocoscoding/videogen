/**
 * RippleEffect
 *
 * DESCRIPTION:
 * Animated concentric rings that expand outward from a center point — like
 * ripples in water or a sonar pulse. Each ring fades out as it expands.
 * Creates a "signal", "impact", or "energy" visual metaphor. Can be used
 * as a background element or to highlight a specific point on screen.
 *
 * VISUAL CUE:
 * Multiple concentric circles expanding outward from a center point, each
 * fading from opaque to transparent as they grow. The rings are staggered
 * so there's always a ring at every stage of expansion. Creates a pulsing,
 * radar-like effect. Seen in tech, finance, and "impact" content.
 *
 * USE CASES:
 * - "Impact" moments — emphasizing a key stat or reveal
 * - Tech/radar/signal aesthetic backgrounds
 * - "Spreading" or "viral" concept visualizations
 * - Highlighting a specific element on screen
 * - Outro/CTA scenes with a pulsing energy feel
 *
 * PROPS:
 * @param {string} [color="#FFD700"] - Ring color
 * @param {number} [maxRadius=400] - Maximum ring radius in px
 * @param {number} [ringCount=4] - Number of concurrent rings
 * @param {number} [speed=2] - Expansion speed (px per frame)
 * @param {number} [strokeWidth=3] - Ring stroke width in px
 * @param {number} [centerX] - X position of center (defaults to frame center)
 * @param {number} [centerY] - Y position of center (defaults to frame center)
 * @param {number} [delay=0] - Frame delay before ripples start
 * @param {number} [opacity=0.6] - Maximum ring opacity
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const RippleEffect = ({
  color = "#FFD700",
  maxRadius = 400,
  ringCount = 4,
  speed = 2,
  strokeWidth = 3,
  centerX,
  centerY,
  delay = 0,
  opacity = 0.6,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const f = Math.max(0, frame - delay);

  const cx = centerX ?? width / 2;
  const cy = centerY ?? height / 2;

  // Each ring is offset by maxRadius/ringCount frames
  const ringSpacing = maxRadius / ringCount;
  const period = maxRadius / speed;

  const rings = Array.from({ length: ringCount }, (_, i) => {
    const offset = (i / ringCount) * period;
    const frameOffset = (f + offset) % period;
    const radius = (frameOffset / period) * maxRadius;
    const ringOpacity = opacity * (1 - radius / maxRadius);

    return { radius, ringOpacity };
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0 }}
      >
        {rings.map((ring, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={ring.radius}
            fill="none"
            stroke={color}
            strokeWidth={strokeWidth}
            opacity={ring.ringOpacity}
          />
        ))}
      </svg>
    </div>
  );
};
