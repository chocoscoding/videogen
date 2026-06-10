/**
 * FlashTransition
 *
 * DESCRIPTION:
 * A single-frame or multi-frame white (or color) flash that punctuates a cut.
 * Simulates a camera flash or strobe effect. Often used at beat drops or
 * to emphasize a dramatic reveal. Very short — typically 3-8 frames.
 *
 * VISUAL CUE:
 * The screen briefly flashes white (or any color) — like a camera flash or
 * lightning strike. Lasts only a fraction of a second. Creates a sharp,
 * attention-grabbing punctuation between scenes. Seen in fast-cut reels.
 *
 * USE CASES:
 * - Beat-drop moments in music-driven reels
 * - Dramatic reveals (flash before showing a stat or image)
 * - High-energy scene transitions
 * - Simulating camera flash for "photo" reveals
 * - Strobe effects for gaming/action content
 *
 * PROPS:
 * @param {React.ReactNode} children - Content behind the flash
 * @param {string} [color="#FFFFFF"] - Flash color
 * @param {number} [flashFrame=0] - The frame at which the flash peaks
 * @param {number} [duration=8] - Total flash duration in frames
 * @param {number} [maxOpacity=1] - Peak opacity of the flash (0-1)
 */

import { useCurrentFrame, interpolate } from "remotion";

export const FlashTransition = ({
  children,
  color = "#FFFFFF",
  flashFrame = 0,
  duration = 8,
  maxOpacity = 1,
}) => {
  const frame = useCurrentFrame();
  const half = duration / 2;

  let flashOpacity = 0;
  if (frame >= flashFrame && frame < flashFrame + duration) {
    const f = frame - flashFrame;
    if (f < half) {
      flashOpacity = (f / half) * maxOpacity;
    } else {
      flashOpacity = ((duration - f) / half) * maxOpacity;
    }
  }

  return (
    <div style={{ position: "relative", width: "100%", height: "100%" }}>
      {children}
      {flashOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: color,
            opacity: flashOpacity,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};
