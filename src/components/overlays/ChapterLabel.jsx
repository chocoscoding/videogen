/**
 * ChapterLabel
 *
 * DESCRIPTION:
 * A top-bar chapter/section indicator for coding tutorial videos.
 * Shows the current chapter number + title, a progress bar, and optionally
 * a brand/channel name. Slides in from the top on entrance.
 *
 * VISUAL CUE:
 * A slim horizontal bar at the top of the frame with:
 *   [● CHAPTER 2  /  Setting Up the Project]  ────────────── [Brand]
 * The progress bar fills across the full width to show video progress.
 *
 * PROPS:
 * @param {string} [chapterNumber] - e.g. "01", "02"
 * @param {string} [chapterTitle] - e.g. "Setting Up the Project"
 * @param {string} [brandName] - e.g. "@devbrand"
 * @param {string} [accentColor="#007ACC"] - Accent / progress bar color
 * @param {number} [delay=0] - Frame delay before sliding in
 * @param {boolean} [showProgress=true] - Show the progress bar
 * @param {number} [progressFillDuration] - Frames to fill progress (uses video duration if omitted)
 * @param {number} [progressStartFrame=0] - Frame when progress starts filling
 */

import { useCurrentFrame, useVideoConfig } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const ChapterLabel = ({
  chapterNumber,
  chapterTitle = "Introduction",
  brandName,
  accentColor = "#007ACC",
  delay = 0,
  showProgress = true,
  progressFillDuration,
  progressStartFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Slide in from top
  const f = Math.max(0, frame - delay);
  const slideProgress = Math.min(1, f / 18);
  const slideEased = easeOutQuart(slideProgress);

  // Progress bar fill
  const fillDuration = progressFillDuration ?? durationInFrames;
  const pf = Math.max(0, frame - progressStartFrame);
  const fillProgress = Math.min(1, pf / fillDuration);

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        gap: 0,
        opacity: slideEased,
        transform: `translateY(${(1 - slideEased) * -24}px)`,
      }}
    >
      {/* Label row */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          paddingBottom: 8,
        }}
      >
        {/* Left: chapter info */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {/* Accent dot */}
          <div
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              backgroundColor: accentColor,
              boxShadow: `0 0 8px ${accentColor}`,
            }}
          />

          {chapterNumber && (
            <span
              style={{
                color: accentColor,
                fontSize: 13,
                fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
                fontWeight: "700",
                letterSpacing: 2,
                textTransform: "uppercase",
              }}
            >
              CH {chapterNumber}
            </span>
          )}

          {chapterNumber && chapterTitle && (
            <span
              style={{
                color: "rgba(255,255,255,0.3)",
                fontSize: 13,
                fontFamily: "monospace",
              }}
            >
              /
            </span>
          )}

          {chapterTitle && (
            <span
              style={{
                color: "rgba(255,255,255,0.75)",
                fontSize: 13,
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                fontWeight: "500",
                letterSpacing: 0.3,
              }}
            >
              {chapterTitle}
            </span>
          )}
        </div>

        {/* Right: brand */}
        {brandName && (
          <span
            style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: 13,
              fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
              fontWeight: "600",
              letterSpacing: 0.5,
            }}
          >
            {brandName}
          </span>
        )}
      </div>

      {/* Progress bar */}
      {showProgress && (
        <div
          style={{
            width: "100%",
            height: 2,
            backgroundColor: "rgba(255,255,255,0.08)",
            borderRadius: 1,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${fillProgress * 100}%`,
              backgroundColor: accentColor,
              borderRadius: 1,
              boxShadow: `0 0 6px ${accentColor}80`,
            }}
          />
        </div>
      )}
    </div>
  );
};
