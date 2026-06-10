/**
 * SlideTransition
 *
 * DESCRIPTION:
 * A directional wipe/slide transition. A solid panel slides across the screen
 * to reveal or conceal content. Can be used as a scene wipe between two
 * Sequences in a timeline, or as an entrance/exit for a single scene.
 *
 * VISUAL CUE:
 * A colored panel (matching brand color) sweeps across the frame — left-to-right,
 * right-to-left, top-to-bottom, or bottom-to-top. The panel covers the outgoing
 * scene and then reveals the incoming scene. Very common in fast-paced reels.
 *
 * USE CASES:
 * - Scene-to-scene transitions in reels
 * - Chapter title reveals (panel sweeps in, title appears, panel sweeps out)
 * - Dramatic content reveals
 * - Brand color wipes for consistent visual identity
 *
 * PROPS:
 * @param {React.ReactNode} children - Content to reveal
 * @param {"left"|"right"|"up"|"down"} [direction="left"] - Slide direction
 * @param {string} [color="#FFD700"] - Color of the sliding panel
 * @param {number} [inDuration=15] - Frames for panel to slide IN (cover)
 * @param {number} [holdDuration=5] - Frames to hold fully covered
 * @param {number} [outDuration=15] - Frames for panel to slide OUT (reveal)
 * @param {number} [delay=0] - Frame delay before transition starts
 */

import { useCurrentFrame } from "remotion";
import { easeInOutCubic } from "../../utils/easings";

export const SlideTransition = ({
  children,
  direction = "left",
  color = "#FFD700",
  inDuration = 15,
  holdDuration = 5,
  outDuration = 15,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const totalIn = inDuration + holdDuration;

  let panelProgress = 0; // 0 = off screen, 1 = fully covering

  if (f < inDuration) {
    panelProgress = easeInOutCubic(f / inDuration);
  } else if (f < totalIn) {
    panelProgress = 1;
  } else {
    const outF = f - totalIn;
    panelProgress = 1 - easeInOutCubic(Math.min(1, outF / outDuration));
  }

  const transforms = {
    left: `translateX(${(panelProgress - 1) * 100}%)`,
    right: `translateX(${(1 - panelProgress) * 100}%)`,
    up: `translateY(${(panelProgress - 1) * 100}%)`,
    down: `translateY(${(1 - panelProgress) * 100}%)`,
  };

  return (
    <div style={{ position: "relative", width: "100%", height: "100%", overflow: "hidden" }}>
      {children}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: color,
          transform: transforms[direction],
          pointerEvents: "none",
        }}
      />
    </div>
  );
};
