/**
 * StatCounter
 *
 * DESCRIPTION:
 * Animates a number counting up from 0 (or a start value) to a target number.
 * The counting animation uses an eased curve so it starts fast and slows at the end,
 * creating a satisfying "landing" effect. Supports prefixes, suffixes, and formatting.
 *
 * VISUAL CUE:
 * A large number that rapidly counts up — "0 → 1,000,000" or "0% → 97%".
 * Extremely common in business, finance, and results-focused reels. The counting
 * motion draws the eye and creates anticipation for the final number.
 *
 * USE CASES:
 * - Revenue/growth stats ("$0 → $1.2M")
 * - Percentage reveals ("0% → 97% success rate")
 * - Follower/subscriber counts
 * - Before/after comparisons
 * - Any impressive number that needs emphasis
 *
 * PROPS:
 * @param {number} value - The target number to count to
 * @param {number} [from=0] - Starting value
 * @param {string} [prefix=""] - Text before the number (e.g., "$")
 * @param {string} [suffix=""] - Text after the number (e.g., "%", "K", "M")
 * @param {string} [color="#FFD700"] - Number color
 * @param {string} [labelColor="#FFFFFF"] - Prefix/suffix color
 * @param {number} [fontSize=160] - Font size in px
 * @param {string} [fontFamily="Impact, Arial Black, sans-serif"] - Font
 * @param {number} [delay=0] - Frame delay before counting starts
 * @param {number} [animDuration=60] - Duration of counting animation in frames
 * @param {boolean} [formatNumber=true] - Add comma formatting (1000 → 1,000)
 * @param {number} [decimals=0] - Number of decimal places
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const StatCounter = ({
  value = 100,
  from = 0,
  prefix = "",
  suffix = "",
  color = "#FFD700",
  labelColor = "#FFFFFF",
  fontSize = 160,
  fontFamily = "Impact, Arial Black, sans-serif",
  delay = 0,
  animDuration = 60,
  formatNumber = true,
  decimals = 0,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / animDuration);
  const eased = easeOutQuart(progress);

  const current = from + (value - from) * eased;
  const formatted = formatNumber
    ? current.toFixed(decimals).replace(/\B(?=(\d{3})+(?!\d))/g, ",")
    : current.toFixed(decimals);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "baseline",
        justifyContent: "center",
        fontFamily,
        fontWeight: "900",
        lineHeight: 1,
      }}
    >
      {prefix && (
        <span style={{ color: labelColor, fontSize: fontSize * 0.6 }}>{prefix}</span>
      )}
      <span style={{ color, fontSize }}>{formatted}</span>
      {suffix && (
        <span style={{ color: labelColor, fontSize: fontSize * 0.5 }}>{suffix}</span>
      )}
    </div>
  );
};
