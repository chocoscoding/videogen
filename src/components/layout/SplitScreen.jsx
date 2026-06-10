/**
 * SplitScreen
 *
 * DESCRIPTION:
 * Divides the frame into two panels — left and right (or top and bottom) —
 * each rendering independent content. Panels can animate in from opposite
 * directions (left panel slides from left, right panel slides from right).
 * The divider line between panels can be a colored accent stripe.
 * Essential for "before/after", "vs", and comparison content.
 *
 * VISUAL CUE:
 * Two panels side-by-side (or stacked), each with their own content. The panels
 * slide in from opposite sides and meet in the middle. A thin colored line
 * separates them. Each panel is a fully independent content zone.
 * Seen in comparison reels, "this vs that" content, and dual-perspective videos.
 *
 * USE CASES:
 * - "Before vs After" transformations
 * - "Wrong way vs Right way" educational content
 * - Product A vs Product B comparisons
 * - Two speakers / two perspectives
 * - "Then vs Now" content
 *
 * PROPS:
 * @param {React.ReactNode} leftContent - Content for the left/top panel
 * @param {React.ReactNode} rightContent - Content for the right/bottom panel
 * @param {"horizontal"|"vertical"} [orientation="horizontal"] - Split orientation
 * @param {number} [splitRatio=50] - Left panel width as percentage (0-100)
 * @param {string} [dividerColor="#FFD700"] - Divider line color
 * @param {number} [dividerWidth=4] - Divider line width in px
 * @param {boolean} [animate=true] - Animate panels sliding in
 * @param {number} [delay=0] - Frame delay before animation
 * @param {number} [animDuration=20] - Animation duration in frames
 * @param {string} [leftBg] - Left panel background color
 * @param {string} [rightBg] - Right panel background color
 * @param {string} [leftLabel] - Label overlay on left panel
 * @param {string} [rightLabel] - Label overlay on right panel
 * @param {string} [labelColor="#FFFFFF"] - Label text color
 * @param {string} [labelBg="rgba(0,0,0,0.7)"] - Label background
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const SplitScreen = ({
  leftContent,
  rightContent,
  orientation = "horizontal",
  splitRatio = 50,
  dividerColor = "#FFD700",
  dividerWidth = 4,
  animate = true,
  delay = 0,
  animDuration = 20,
  leftBg,
  rightBg,
  leftLabel,
  rightLabel,
  labelColor = "#FFFFFF",
  labelBg = "rgba(0,0,0,0.7)",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = animate ? easeOutQuart(Math.min(1, f / animDuration)) : 1;

  const leftOffset = animate ? (1 - progress) * -100 : 0;
  const rightOffset = animate ? (1 - progress) * 100 : 0;

  const isHorizontal = orientation === "horizontal";

  const panelStyle = (bg, translateX, translateY) => ({
    position: "relative",
    overflow: "hidden",
    backgroundColor: bg,
    transform: `translateX(${translateX}%) translateY(${translateY}%)`,
    ...(isHorizontal
      ? { width: "100%", height: "100%" }
      : { width: "100%", height: "100%" }),
  });

  const labelStyle = {
    position: "absolute",
    bottom: 40,
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "center",
    zIndex: 10,
  };

  const labelTextStyle = {
    backgroundColor: labelBg,
    color: labelColor,
    fontSize: 36,
    fontFamily: "'Helvetica Neue', Arial, sans-serif",
    fontWeight: "700",
    letterSpacing: 3,
    textTransform: "uppercase",
    padding: "8px 24px",
    borderRadius: 4,
  };

  if (isHorizontal) {
    return (
      <div style={{ position: "absolute", inset: 0, display: "flex", overflow: "hidden" }}>
        {/* Left panel */}
        <div
          style={{
            width: `${splitRatio}%`,
            position: "relative",
            overflow: "hidden",
            backgroundColor: leftBg,
            transform: `translateX(${leftOffset}%)`,
          }}
        >
          {leftContent}
          {leftLabel && (
            <div style={labelStyle}>
              <span style={labelTextStyle}>{leftLabel}</span>
            </div>
          )}
        </div>

        {/* Divider */}
        <div
          style={{
            width: dividerWidth,
            backgroundColor: dividerColor,
            flexShrink: 0,
            zIndex: 10,
          }}
        />

        {/* Right panel */}
        <div
          style={{
            flex: 1,
            position: "relative",
            overflow: "hidden",
            backgroundColor: rightBg,
            transform: `translateX(${rightOffset}%)`,
          }}
        >
          {rightContent}
          {rightLabel && (
            <div style={labelStyle}>
              <span style={labelTextStyle}>{rightLabel}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Vertical split (top/bottom)
  return (
    <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div
        style={{
          height: `${splitRatio}%`,
          position: "relative",
          overflow: "hidden",
          backgroundColor: leftBg,
          transform: `translateY(${leftOffset}%)`,
        }}
      >
        {leftContent}
        {leftLabel && (
          <div style={labelStyle}>
            <span style={labelTextStyle}>{leftLabel}</span>
          </div>
        )}
      </div>

      <div style={{ height: dividerWidth, backgroundColor: dividerColor, flexShrink: 0 }} />

      <div
        style={{
          flex: 1,
          position: "relative",
          overflow: "hidden",
          backgroundColor: rightBg,
          transform: `translateY(${rightOffset}%)`,
        }}
      >
        {rightContent}
        {rightLabel && (
          <div style={labelStyle}>
            <span style={labelTextStyle}>{rightLabel}</span>
          </div>
        )}
      </div>
    </div>
  );
};
