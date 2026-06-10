/**
 * FadeTransition
 *
 * DESCRIPTION:
 * A simple but essential fade-to-black (or any color) transition between scenes.
 * Wraps child content and fades it in at the start and/or out at the end of
 * the clip's duration. The most universally applicable transition.
 *
 * VISUAL CUE:
 * Content smoothly fades in from black (or color) at the start, and fades out
 * to black at the end. Clean, professional, never distracting. The default
 * transition for any scene that doesn't need a dramatic cut.
 *
 * USE CASES:
 * - Opening fade-in from black
 * - Closing fade-out to black
 * - Between any two scenes for a smooth, cinematic feel
 * - Wrapping an entire composition for global fade in/out
 *
 * PROPS:
 * @param {React.ReactNode} children - Content to wrap
 * @param {number} [fadeInDuration=15] - Frames for fade-in (0 = no fade in)
 * @param {number} [fadeOutDuration=15] - Frames for fade-out (0 = no fade out)
 * @param {string} [color="#000000"] - The color to fade from/to
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const FadeTransition = ({
  children,
  fadeInDuration = 15,
  fadeOutDuration = 15,
  color = "#000000",
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  let opacity = 1;

  if (fadeInDuration > 0 && frame < fadeInDuration) {
    opacity = frame / fadeInDuration;
  }

  const fadeOutStart = durationInFrames - fadeOutDuration;
  if (fadeOutDuration > 0 && frame >= fadeOutStart) {
    opacity = (durationInFrames - frame) / fadeOutDuration;
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {children}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: color,
          opacity: 1 - opacity,
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
