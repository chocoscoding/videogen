/**
 * SplitBackground
 *
 * DESCRIPTION:
 * Divides the background into two distinct color zones — left/right or top/bottom.
 * The split line can be straight, diagonal, or animated. Creates a bold, graphic
 * design aesthetic. Often used for "before/after", "vs", or two-option comparisons.
 * The split can animate in (diagonal wipe) for a dramatic reveal.
 *
 * VISUAL CUE:
 * Two contrasting colors split the frame — one side dark, one side bright (or
 * two brand colors). The dividing line can be straight vertical/horizontal or
 * a diagonal slash. Creates a bold, editorial, magazine-cover aesthetic.
 * Seen in comparison reels, "this vs that" content, and bold brand intros.
 *
 * USE CASES:
 * - "Before vs After" comparisons
 * - "Option A vs Option B" content
 * - Bold brand intro with two brand colors
 * - "Wrong vs Right" educational content
 * - Split-screen product comparisons
 *
 * PROPS:
 * @param {string} [colorA="#0A0A0A"] - First panel color (left/top)
 * @param {string} [colorB="#FFD700"] - Second panel color (right/bottom)
 * @param {"vertical"|"horizontal"|"diagonal"} [splitType="vertical"] - Split orientation
 * @param {number} [splitPosition=50] - Split position as percentage (0-100)
 * @param {number} [diagonalAngle=15] - Diagonal angle in degrees (for diagonal type)
 * @param {boolean} [animate=false] - Animate the split position
 * @param {number} [animDelay=0] - Frame delay before animation
 * @param {number} [animDuration=30] - Animation duration in frames
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const SplitBackground = ({
  colorA = "#0A0A0A",
  colorB = "#FFD700",
  splitType = "vertical",
  splitPosition = 50,
  diagonalAngle = 15,
  animate = false,
  animDelay = 0,
  animDuration = 30,
}) => {
  const frame = useCurrentFrame();

  let currentSplit = splitPosition;
  if (animate) {
    const f = Math.max(0, frame - animDelay);
    const progress = easeOutQuart(Math.min(1, f / animDuration));
    currentSplit = progress * splitPosition;
  }

  if (splitType === "vertical") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex" }}>
        <div style={{ width: `${currentSplit}%`, backgroundColor: colorA }} />
        <div style={{ flex: 1, backgroundColor: colorB }} />
      </div>
    );
  }

  if (splitType === "horizontal") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
        <div style={{ height: `${currentSplit}%`, backgroundColor: colorA }} />
        <div style={{ flex: 1, backgroundColor: colorB }} />
      </div>
    );
  }

  // Diagonal split using clip-path
  const angle = diagonalAngle;
  const offset = Math.tan((angle * Math.PI) / 180) * 100; // vw offset

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      {/* Panel A */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: colorA,
        }}
      />
      {/* Panel B — clipped diagonally */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: colorB,
          clipPath: `polygon(${currentSplit}% 0%, 100% 0%, 100% 100%, ${currentSplit - offset}% 100%)`,
        }}
      />
    </div>
  );
};
