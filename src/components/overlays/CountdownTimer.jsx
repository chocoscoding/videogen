/**
 * CountdownTimer
 *
 * DESCRIPTION:
 * An animated countdown timer that counts down from a starting number to zero.
 * Each number change has a dramatic flip or scale animation. Can be used as a
 * literal countdown ("3... 2... 1...") or as a visual hook to create urgency.
 * Supports circular ring mode (like a stopwatch) or plain number mode.
 *
 * VISUAL CUE:
 * Large numbers counting down — each number "flips" or "slams" into place.
 * Creates urgency and anticipation. Seen in "limited time offer" reels,
 * challenge countdowns, and dramatic reveal sequences. The number change
 * is always punctuated with a visual impact.
 *
 * USE CASES:
 * - "3... 2... 1... GO!" intro sequences
 * - Limited time offer urgency ("Only 24 hours left")
 * - Challenge/workout countdowns
 * - "Days until launch" countdowns
 * - Dramatic reveal build-up
 *
 * PROPS:
 * @param {number} [from=3] - Starting countdown number
 * @param {number} [to=0] - Ending countdown number
 * @param {number} [framesPerCount=30] - Frames each number is shown
 * @param {number} [delay=0] - Frame delay before countdown starts
 * @param {string} [color="#FFFFFF"] - Number color
 * @param {string} [accentColor="#FFD700"] - Accent/ring color
 * @param {number} [fontSize=300] - Font size in px
 * @param {string} [fontFamily="Impact, Arial Black, sans-serif"] - Font
 * @param {boolean} [showRing=true] - Show circular progress ring
 * @param {number} [ringSize=400] - Ring diameter in px
 * @param {string} [label] - Optional label below (e.g., "SECONDS")
 * @param {"scale"|"flip"|"fade"} [animation="scale"] - Number change animation
 */

import { useCurrentFrame } from "remotion";
import { easeOutBack, easeOutQuart } from "../../utils/easings";

export const CountdownTimer = ({
  from = 3,
  to = 0,
  framesPerCount = 30,
  delay = 0,
  color = "#FFFFFF",
  accentColor = "#FFD700",
  fontSize = 300,
  fontFamily = "Impact, Arial Black, sans-serif",
  showRing = true,
  ringSize = 400,
  label,
  animation = "scale",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const totalCounts = from - to;
  const currentCountIndex = Math.min(Math.floor(f / framesPerCount), totalCounts);
  const currentNumber = from - currentCountIndex;
  const frameWithinCount = f % framesPerCount;
  const countProgress = frameWithinCount / framesPerCount;

  // Animation within each count
  const entranceProgress = Math.min(1, frameWithinCount / 8);
  const entranceEased = easeOutBack(entranceProgress);

  let scale = 1;
  let opacity = 1;
  let translateY = 0;

  if (animation === "scale") {
    scale = 0.3 + entranceEased * 0.7;
    opacity = entranceProgress;
  } else if (animation === "flip") {
    scale = entranceEased;
    translateY = (1 - entranceEased) * -80;
  } else {
    opacity = entranceEased;
  }

  // Ring progress: fills over the duration of each count
  const ringProgress = 1 - countProgress;
  const radius = (ringSize - 20) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - ringProgress);

  if (currentNumber < to) return null;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 20,
      }}
    >
      <div style={{ position: "relative", width: ringSize, height: ringSize }}>
        {showRing && (
          <svg
            width={ringSize}
            height={ringSize}
            style={{
              position: "absolute",
              inset: 0,
              transform: "rotate(-90deg)",
            }}
          >
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke="rgba(255,255,255,0.1)"
              strokeWidth={12}
            />
            <circle
              cx={ringSize / 2}
              cy={ringSize / 2}
              r={radius}
              fill="none"
              stroke={accentColor}
              strokeWidth={12}
              strokeDasharray={circumference}
              strokeDashoffset={dashOffset}
              strokeLinecap="round"
            />
          </svg>
        )}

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
              color,
              fontSize,
              fontFamily,
              fontWeight: "900",
              lineHeight: 1,
              transform: `scale(${scale}) translateY(${translateY}px)`,
              opacity,
              display: "inline-block",
            }}
          >
            {currentNumber}
          </span>
        </div>
      </div>

      {label && (
        <span
          style={{
            color: accentColor,
            fontSize: 36,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: "700",
            letterSpacing: 6,
            textTransform: "uppercase",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
};
