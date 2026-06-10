/**
 * LowerThird
 *
 * DESCRIPTION:
 * A broadcast-style lower-third graphic that slides in from the left or bottom.
 * Displays a name/title combination with a colored accent bar. Animates in,
 * holds, then animates out. The most common overlay in interview and talking-head content.
 *
 * VISUAL CUE:
 * A horizontal bar in the lower portion of the frame with a bold name on top
 * and a smaller title/role below. A colored accent stripe on the left edge.
 * Slides in from the left, holds for reading time, then slides back out.
 * Seen in news broadcasts, YouTube interviews, and educational reels.
 *
 * USE CASES:
 * - Speaker name identification in interview reels
 * - Expert/authority attribution
 * - Product name + tagline reveals
 * - Social media handle displays
 * - "Guest" introductions in podcast clips
 *
 * PROPS:
 * @param {string} name - Primary name/title text
 * @param {string} [title] - Secondary title/role text
 * @param {string} [accentColor="#FFD700"] - Left accent bar color
 * @param {string} [bgColor="rgba(0,0,0,0.85)"] - Background color
 * @param {string} [nameColor="#FFFFFF"] - Name text color
 * @param {string} [titleColor="#AAAAAA"] - Title text color
 * @param {number} [nameFontSize=48] - Name font size in px
 * @param {number} [titleFontSize=32] - Title font size in px
 * @param {number} [inFrame=0] - Frame when lower-third slides in
 * @param {number} [outFrame] - Frame when lower-third slides out (omit to stay)
 * @param {number} [animDuration=20] - Slide animation duration in frames
 * @param {"left"|"bottom"} [slideFrom="left"] - Slide direction
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart, easeInExpo } from "../../utils/easings";

export const LowerThird = ({
  name = "John Doe",
  title = "CEO & Founder",
  accentColor = "#FFD700",
  bgColor = "rgba(0,0,0,0.85)",
  nameColor = "#FFFFFF",
  titleColor = "#AAAAAA",
  nameFontSize = 48,
  titleFontSize = 32,
  inFrame = 0,
  outFrame,
  animDuration = 20,
  slideFrom = "left",
}) => {
  const frame = useCurrentFrame();

  // Slide in
  const inF = Math.max(0, frame - inFrame);
  const inProgress = Math.min(1, inF / animDuration);
  const inEased = easeOutQuart(inProgress);

  // Slide out
  let outProgress = 0;
  if (outFrame !== undefined && frame >= outFrame) {
    const outF = frame - outFrame;
    outProgress = Math.min(1, outF / animDuration);
  }
  const outEased = easeInExpo(outProgress);

  const visible = inEased - outEased;

  let transform = "";
  if (slideFrom === "left") {
    transform = `translateX(${(1 - visible) * -100}%)`;
  } else {
    transform = `translateY(${(1 - visible) * 100}%)`;
  }

  return (
    <div
      style={{
        display: "flex",
        alignItems: "stretch",
        transform,
        opacity: Math.max(0, visible),
        overflow: "hidden",
        borderRadius: 4,
        boxShadow: "0 4px 20px rgba(0,0,0,0.5)",
      }}
    >
      {/* Accent bar */}
      <div style={{ width: 8, backgroundColor: accentColor, flexShrink: 0 }} />

      {/* Text block */}
      <div
        style={{
          backgroundColor: bgColor,
          padding: "16px 32px",
          display: "flex",
          flexDirection: "column",
          gap: 4,
        }}
      >
        <span
          style={{
            color: nameColor,
            fontSize: nameFontSize,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: "700",
            lineHeight: 1.2,
          }}
        >
          {name}
        </span>
        {title && (
          <span
            style={{
              color: titleColor,
              fontSize: titleFontSize,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "400",
              letterSpacing: 1,
            }}
          >
            {title}
          </span>
        )}
      </div>
    </div>
  );
};
