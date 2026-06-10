/**
 * ZoomTransition
 *
 * DESCRIPTION:
 * A dramatic zoom-in or zoom-out transition. The content scales up (punch in)
 * or scales down (pull out) while fading. Creates an energetic, punchy feel
 * that matches the rhythm of fast-paced music in reels.
 *
 * VISUAL CUE:
 * Content rapidly scales up (zoom in) or shrinks (zoom out) at a cut point.
 * Often synced to a beat drop or musical accent. The zoom creates kinetic energy
 * and a sense of urgency. Very popular in motivational and sports content.
 *
 * USE CASES:
 * - Beat-synced transitions in music-driven reels
 * - Dramatic reveals (zoom in on a key word or image)
 * - Energetic scene changes
 * - Emphasizing a key moment or stat
 * - Sports/fitness/action content
 *
 * PROPS:
 * @param {React.ReactNode} children - Content to transition
 * @param {"in"|"out"} [type="in"] - Zoom direction
 * @param {number} [scale=1.3] - Peak scale factor
 * @param {number} [duration=20] - Duration of zoom in frames
 * @param {number} [delay=0] - Frame delay
 * @param {boolean} [fadeOut=true] - Fade out while zooming
 */

import { useCurrentFrame } from "remotion";
import { easeInExpo, easeOutExpo } from "../../utils/easings";

export const ZoomTransition = ({
  children,
  type = "in",
  scale = 1.3,
  duration = 20,
  delay = 0,
  fadeOut = true,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / duration);

  let currentScale, opacity;

  if (type === "in") {
    const eased = easeOutExpo(progress);
    currentScale = 1 + (scale - 1) * (1 - eased);
    opacity = fadeOut ? eased : 1;
  } else {
    const eased = easeInExpo(progress);
    currentScale = scale - (scale - 1) * eased;
    opacity = fadeOut ? 1 - eased : 1;
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `scale(${currentScale})`,
        opacity,
        transformOrigin: "center center",
      }}
    >
      {children}
    </div>
  );
};
