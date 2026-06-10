/**
 * BulletList
 *
 * DESCRIPTION:
 * Renders a list of items that animate in one-by-one with a stagger delay.
 * Each item slides in from the left with a checkmark, bullet, number, or
 * custom icon prefix. Perfect for "top 5 tips" or "3 reasons why" reels.
 *
 * VISUAL CUE:
 * Items appear sequentially — first item slides in, then second, then third.
 * Each has a colored bullet/check on the left and text on the right.
 * The stagger creates a "reading along" effect that keeps viewers engaged.
 *
 * USE CASES:
 * - "Top 5 tips" / "3 reasons why" reels
 * - Feature comparison lists
 * - Step-by-step instructions
 * - Benefits/pros lists
 * - "What you'll learn" intro slides
 *
 * PROPS:
 * @param {string[]} items - Array of list item strings
 * @param {"bullet"|"check"|"number"|"arrow"|"star"} [bulletType="check"] - Bullet style
 * @param {string} [bulletColor="#FFD700"] - Bullet/icon color
 * @param {string} [textColor="#FFFFFF"] - Item text color
 * @param {number} [fontSize=52] - Font size in px
 * @param {string} [fontFamily="'Helvetica Neue', Arial, sans-serif"] - Font
 * @param {number} [staggerFrames=20] - Frames between each item appearing
 * @param {number} [delay=0] - Frame delay before first item appears
 * @param {number} [animDuration=15] - Duration of each item's entrance animation
 * @param {number} [gap=32] - Gap between items in px
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

const BULLETS = {
  bullet: "•",
  check: "✓",
  arrow: "→",
  star: "★",
};

export const BulletList = ({
  items = ["First item", "Second item", "Third item"],
  bulletType = "check",
  bulletColor = "#FFD700",
  textColor = "#FFFFFF",
  fontSize = 52,
  fontFamily = "'Helvetica Neue', Arial, sans-serif",
  staggerFrames = 20,
  delay = 0,
  animDuration = 15,
  gap = 32,
}) => {
  const frame = useCurrentFrame();

  return (
    <div style={{ display: "flex", flexDirection: "column", gap, width: "100%" }}>
      {items.map((item, i) => {
        const itemDelay = delay + i * staggerFrames;
        const f = Math.max(0, frame - itemDelay);
        const progress = Math.min(1, f / animDuration);
        const eased = easeOutQuart(progress);

        const bullet =
          bulletType === "number" ? `${i + 1}.` : BULLETS[bulletType] || "•";

        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 24,
              opacity: eased,
              transform: `translateX(${(1 - eased) * -60}px)`,
            }}
          >
            <span
              style={{
                color: bulletColor,
                fontSize: fontSize * 1.1,
                fontWeight: "900",
                fontFamily,
                minWidth: 48,
                textAlign: "center",
                flexShrink: 0,
              }}
            >
              {bullet}
            </span>
            <span
              style={{
                color: textColor,
                fontSize,
                fontFamily,
                fontWeight: "500",
                lineHeight: 1.3,
              }}
            >
              {item}
            </span>
          </div>
        );
      })}
    </div>
  );
};
