/**
 * SolidBackground
 *
 * DESCRIPTION:
 * A simple full-frame solid color background. The foundation layer for any scene.
 * Supports animated color transitions between two colors over the clip duration.
 *
 * VISUAL CUE:
 * Clean, flat color fill — no texture, no gradient. Pairs well with bold typography
 * and high-contrast overlays. Feels premium and editorial when using dark tones.
 *
 * USE CASES:
 * - Title cards with a single dominant color
 * - Interstitial "chapter" breaks between scenes
 * - Lower-third backgrounds
 * - Any scene where the content IS the focus (not the background)
 *
 * PROPS:
 * @param {string} color - CSS color value (default: "#0A0A0A")
 * @param {string} [toColor] - If provided, animates from `color` to `toColor`
 * @param {number} [durationFrames] - Duration for color transition (uses video duration if omitted)
 */

import { useCurrentFrame, useVideoConfig, interpolateColors } from "remotion";

export const SolidBackground = ({ color = "#0A0A0A", toColor, durationFrames }) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const duration = durationFrames ?? durationInFrames;

  const bg =
    toColor
      ? interpolateColors(frame, [0, duration], [color, toColor])
      : color;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bg,
      }}
    />
  );
};
