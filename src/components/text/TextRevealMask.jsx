/**
 * TextRevealMask
 *
 * DESCRIPTION:
 * Reveals text by sliding a mask panel across it — the text appears to be
 * "uncovered" by a moving wipe. This is the most cinematic text entrance seen
 * in premium reels. The mask slides in one direction, revealing the text beneath.
 * Can also do a "paint stroke" reveal where the text appears word-by-word behind
 * a colored highlight bar.
 *
 * VISUAL CUE:
 * A colored panel (matching brand color or black) slides left-to-right (or any
 * direction) across the text. As it passes, the text is revealed. After the panel
 * exits, the text is fully visible. Seen in luxury brand reels, finance content,
 * and high-production motivational videos. Creates a "premium reveal" feeling.
 *
 * USE CASES:
 * - Hero title reveals in the first 1-2 seconds of a reel
 * - Chapter/section title reveals between scenes
 * - "Unveiling" a key stat or number
 * - Brand name reveals
 * - Any moment that needs a cinematic, high-production feel
 *
 * PROPS:
 * @param {string} text - The text to reveal
 * @param {string} [color="#FFFFFF"] - Text color
 * @param {number} [fontSize=120] - Font size in px
 * @param {string} [fontFamily="Impact, Arial Black, sans-serif"] - Font
 * @param {string} [fontWeight="900"] - Font weight
 * @param {string} [maskColor="#FFD700"] - Color of the sliding mask panel
 * @param {"left"|"right"|"up"|"down"} [direction="left"] - Reveal direction
 * @param {number} [delay=0] - Frame delay before reveal starts
 * @param {number} [revealDuration=20] - Frames for mask to sweep across
 * @param {number} [exitDuration=15] - Frames for mask to exit after reveal
 * @param {boolean} [uppercase=true] - Force uppercase
 * @param {string} [textAlign="center"] - Text alignment
 * @param {number} [letterSpacing=4] - Letter spacing in px
 * @param {string} [textShadow] - CSS text-shadow
 */

import { useCurrentFrame } from "remotion";
import { easeInOutCubic, easeOutExpo } from "../../utils/easings";

export const TextRevealMask = ({
  text = "REVEALED",
  color = "#FFFFFF",
  fontSize = 120,
  fontFamily = "Impact, Arial Black, sans-serif",
  fontWeight = "900",
  maskColor = "#FFD700",
  direction = "left",
  delay = 0,
  revealDuration = 20,
  exitDuration = 15,
  uppercase = true,
  textAlign = "center",
  letterSpacing = 4,
  textShadow = "0 4px 20px rgba(0,0,0,0.5)",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const totalIn = revealDuration;
  const totalOut = totalIn + exitDuration;

  // Phase 1: mask sweeps in (0 → revealDuration) — covers text then exits
  // Phase 2: mask exits (revealDuration → revealDuration + exitDuration)
  let maskTranslate = 0;
  let textOpacity = 0;

  if (f <= totalIn) {
    // Mask sweeps across: starts off-screen on entry side, moves to exit side
    const p = easeInOutCubic(Math.min(1, f / revealDuration));
    maskTranslate = p; // 0 = entry side, 1 = exit side
    // Text becomes visible as mask passes over it
    textOpacity = p;
  } else {
    maskTranslate = 1;
    textOpacity = 1;
  }

  const isHorizontal = direction === "left" || direction === "right";

  // Mask position: starts fully off-screen on the "entry" side, sweeps to exit
  const getMaskStyle = () => {
    if (direction === "left") {
      // Mask enters from left, exits right
      return {
        left: `${(maskTranslate - 1) * 100}%`,
        top: 0,
        width: "100%",
        height: "100%",
      };
    }
    if (direction === "right") {
      return {
        right: `${(maskTranslate - 1) * 100}%`,
        top: 0,
        width: "100%",
        height: "100%",
      };
    }
    if (direction === "up") {
      return {
        top: `${(maskTranslate - 1) * 100}%`,
        left: 0,
        width: "100%",
        height: "100%",
      };
    }
    // down
    return {
      bottom: `${(maskTranslate - 1) * 100}%`,
      left: 0,
      width: "100%",
      height: "100%",
    };
  };

  const displayText = uppercase ? text.toUpperCase() : text;

  return (
    <div style={{ position: "relative", overflow: "hidden", display: "inline-block" }}>
      {/* The actual text — revealed as mask passes */}
      <div
        style={{
          color,
          fontSize,
          fontFamily,
          fontWeight,
          textAlign,
          letterSpacing,
          textShadow,
          lineHeight: 1.1,
          opacity: textOpacity,
        }}
      >
        {displayText}
      </div>

      {/* Sliding mask panel */}
      <div
        style={{
          position: "absolute",
          ...getMaskStyle(),
          backgroundColor: maskColor,
          pointerEvents: "none",
          zIndex: 2,
        }}
      />
    </div>
  );
};
