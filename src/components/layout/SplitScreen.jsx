/**
 * SplitScreen
 *
 * DESCRIPTION:
 * Divides the frame into two panels — left/right or top/bottom — each with
 * independent content. The divider can be animated to slide in, and each panel
 * can have its own background color. Great for before/after comparisons.
 *
 * VISUAL CUE:
 * Frame split into two halves with a visible divider line. Left panel typically
 * shows "before" or "problem", right panel shows "after" or "solution".
 * The divider can be a colored line or a gap. Seen in comparison and tutorial reels.
 *
 * USE CASES:
 * - Before/after comparisons
 * - "Problem vs Solution" layouts
 * - Two-column stat displays
 * - Dual product comparisons
 * - "Then vs Now" content
 *
 * PROPS:
 * @param {React.ReactNode} leftContent - Content for left/top panel
 * @param {React.ReactNode} rightContent - Content for right/bottom panel
 * @param {"horizontal"|"vertical"} [split="horizontal"] - Split direction
 * @param {string} [leftBg="#0A0A0A"] - Left panel background
 * @param {string} [rightBg="#1A1A1A"] - Right panel background
 * @param {string} [dividerColor="#FFD700"] - Divider line color
 * @param {number} [dividerWidth=4] - Divider width in px
 * @param {number} [splitRatio=0.5] - Split ratio (0-1, default 0.5 = 50/50)
 * @param {number} [animateInDuration=0] - Frames for divider to animate in
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const SplitScreen = ({
  leftContent,
  rightContent,
  split = "horizontal",
  leftBg = "#0A0A0A",
  rightBg = "#1A1A1A",
  dividerColor = "#FFD700",
  dividerWidth = 4,
  splitRatio = 0.5,
  animateInDuration = 0,
}) => {
  const frame = useCurrentFrame();
  const progress = animateInDuration > 0
    ? easeOutQuart(Math.min(1, frame / animateInDuration))
    : 1;

  const leftSize = `${splitRatio * 100}%`;
  const rightSize = `${(1 - splitRatio) * 100}%`;

  if (split === "horizontal") {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "row" }}>
        <div
          style={{
            width: leftSize,
            backgroundColor: leftBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            transform: `translateX(${(1 - progress) * -100}%)`,
          }}
        >
          {leftContent}
        </div>
        <div style={{ width: dividerWidth, backgroundColor: dividerColor, flexShrink: 0 }} />
        <div
          style={{
            width: rightSize,
            backgroundColor: rightBg,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            transform: `translateX(${(1 - progress) * 100}%)`,
          }}
        >
          {rightContent}
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column" }}>
      <div
        style={{
          height: leftSize,
          backgroundColor: leftBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {leftContent}
      </div>
      <div style={{ height: dividerWidth, backgroundColor: dividerColor, flexShrink: 0 }} />
      <div
        style={{
          height: rightSize,
          backgroundColor: rightBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          overflow: "hidden",
        }}
      >
        {rightContent}
      </div>
    </div>
  );
};
