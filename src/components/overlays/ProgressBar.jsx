/**
 * ProgressBar
 *
 * DESCRIPTION:
 * An animated progress/loading bar that fills from left to right over a specified
 * duration. Can represent video progress, a countdown, a loading state, or a
 * "completion" metric. Supports labels, percentage display, and color gradients.
 *
 * VISUAL CUE:
 * A horizontal bar that fills progressively — like a loading bar or health bar.
 * Often seen at the top or bottom of the frame in "countdown" reels, tutorial
 * progress indicators, or as a visual timer for the viewer.
 *
 * USE CASES:
 * - Video progress indicator (top/bottom of frame)
 * - "Loading" or countdown sequences
 * - Skill/stat bars in profile reels
 * - Before/after percentage reveals
 * - Tutorial step progress
 *
 * PROPS:
 * @param {number} [fillDuration] - Frames to fill completely (uses video duration if omitted)
 * @param {number} [delay=0] - Frame delay before filling starts
 * @param {string} [fillColor="#FFD700"] - Bar fill color
 * @param {string} [fillColorEnd] - End color for gradient fill
 * @param {string} [trackColor="rgba(255,255,255,0.2)"] - Background track color
 * @param {number} [height=8] - Bar height in px
 * @param {number} [borderRadius=4] - Border radius in px
 * @param {boolean} [showPercentage=false] - Show percentage label
 * @param {string} [label] - Optional label text above the bar
 * @param {number} [targetPercent=100] - Target fill percentage (0-100)
 */

import { useCurrentFrame, useVideoConfig } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const ProgressBar = ({
  fillDuration,
  delay = 0,
  fillColor = "#FFD700",
  fillColorEnd,
  trackColor = "rgba(255,255,255,0.2)",
  height = 8,
  borderRadius = 4,
  showPercentage = false,
  label,
  targetPercent = 100,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const duration = fillDuration ?? durationInFrames;

  const f = Math.max(0, frame - delay);
  const rawProgress = Math.min(1, f / duration);
  const eased = easeOutQuart(rawProgress);
  const fillPercent = eased * targetPercent;

  const background = fillColorEnd
    ? `linear-gradient(90deg, ${fillColor} 0%, ${fillColorEnd} 100%)`
    : fillColor;

  return (
    <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: 8 }}>
      {label && (
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              color: "#FFFFFF",
              fontSize: 28,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "600",
            }}
          >
            {label}
          </span>
          {showPercentage && (
            <span
              style={{
                color: fillColor,
                fontSize: 28,
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                fontWeight: "700",
              }}
            >
              {Math.round(fillPercent)}%
            </span>
          )}
        </div>
      )}
      <div
        style={{
          width: "100%",
          height,
          backgroundColor: trackColor,
          borderRadius,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${fillPercent}%`,
            height: "100%",
            background,
            borderRadius,
            transition: "none",
          }}
        />
      </div>
    </div>
  );
};
