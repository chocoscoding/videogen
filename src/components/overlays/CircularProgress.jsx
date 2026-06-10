/**
 * CircularProgress
 *
 * DESCRIPTION:
 * An animated circular progress ring that fills from 0% to a target percentage.
 * The ring draws itself around a center value (number, percentage, or icon).
 * Creates a satisfying "loading" or "achievement" animation. Extremely popular
 * in stats-focused reels and results reveals.
 *
 * VISUAL CUE:
 * A circular ring (like a donut chart) that animates from empty to filled —
 * the stroke draws clockwise around the circle. The center displays a number
 * that counts up simultaneously. Seen in fitness tracking reels, business
 * results content, and "success rate" reveals.
 *
 * USE CASES:
 * - Success rate / completion percentage reveals
 * - Fitness/health metric displays (heart rate, calories, etc.)
 * - Business KPI dashboards in reels
 * - "Loading" or "processing" aesthetic scenes
 * - Skill/proficiency level displays
 *
 * PROPS:
 * @param {number} [percentage=75] - Target fill percentage (0-100)
 * @param {number} [size=300] - Circle diameter in px
 * @param {number} [strokeWidth=16] - Ring stroke width in px
 * @param {string} [strokeColor="#FFD700"] - Ring fill color
 * @param {string} [trackColor="rgba(255,255,255,0.1)"] - Ring track color
 * @param {string} [centerText] - Text to display in center (overrides percentage)
 * @param {string} [centerColor="#FFFFFF"] - Center text color
 * @param {number} [centerFontSize=80] - Center text font size in px
 * @param {string} [label] - Label below the circle
 * @param {string} [labelColor="#AAAAAA"] - Label color
 * @param {number} [delay=0] - Frame delay before animation
 * @param {number} [animDuration=60] - Animation duration in frames
 * @param {boolean} [showPercentSign=true] - Show % in center
 * @param {string} [capStyle="round"] - Stroke cap style: "round" | "butt"
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const CircularProgress = ({
  percentage = 75,
  size = 300,
  strokeWidth = 16,
  strokeColor = "#FFD700",
  trackColor = "rgba(255,255,255,0.1)",
  centerText,
  centerColor = "#FFFFFF",
  centerFontSize = 80,
  label,
  labelColor = "#AAAAAA",
  delay = 0,
  animDuration = 60,
  showPercentSign = true,
  capStyle = "round",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = easeOutQuart(Math.min(1, f / animDuration));

  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const fillAmount = circumference * (1 - (progress * percentage) / 100);

  const currentValue = Math.round(progress * percentage);
  const displayCenter = centerText ?? `${currentValue}${showPercentSign ? "%" : ""}`;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
      }}
    >
      <div style={{ position: "relative", width: size, height: size }}>
        <svg
          width={size}
          height={size}
          style={{ transform: "rotate(-90deg)" }}
        >
          {/* Track ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={trackColor}
            strokeWidth={strokeWidth}
          />
          {/* Progress ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={fillAmount}
            strokeLinecap={capStyle}
            style={{ transition: "none" }}
          />
        </svg>

        {/* Center content */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: centerColor,
              fontSize: centerFontSize,
              fontFamily: "Impact, Arial Black, sans-serif",
              fontWeight: "900",
              lineHeight: 1,
            }}
          >
            {displayCenter}
          </span>
        </div>
      </div>

      {label && (
        <span
          style={{
            color: labelColor,
            fontSize: 32,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: "600",
            textAlign: "center",
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
