/**
 * InfoCard
 *
 * DESCRIPTION:
 * A single styled information card with a title, body text, optional icon/emoji,
 * and accent styling. Animates in with a scale+fade entrance. Can be used
 * standalone or as part of a grid/stack layout. The card has a glassmorphism
 * or solid style option. Perfect for displaying a single key fact or tip.
 *
 * VISUAL CUE:
 * A rounded rectangle card with a colored left border or top accent bar.
 * The card has a semi-transparent background (glassmorphism) or solid color.
 * Content inside includes an optional large emoji/icon, bold title, and
 * supporting body text. Seen in educational reels and "quick tip" content.
 *
 * USE CASES:
 * - Single "tip of the day" cards
 * - Key fact callout boxes
 * - Quote attribution cards
 * - Product feature highlight cards
 * - "Warning" or "Pro tip" callout boxes
 *
 * PROPS:
 * @param {string} [title] - Card title
 * @param {string} [body] - Card body text
 * @param {string} [icon] - Emoji or short text icon displayed prominently
 * @param {string} [tag] - Small tag/label above the title (e.g., "PRO TIP")
 * @param {string} [accentColor="#FFD700"] - Accent color for border/tag
 * @param {string} [bgColor="rgba(255,255,255,0.08)"] - Card background
 * @param {string} [titleColor="#FFFFFF"] - Title color
 * @param {string} [bodyColor="#AAAAAA"] - Body text color
 * @param {string} [tagColor="#000000"] - Tag text color
 * @param {number} [titleFontSize=56] - Title font size in px
 * @param {number} [bodyFontSize=38] - Body font size in px
 * @param {number} [iconFontSize=80] - Icon font size in px
 * @param {"left"|"top"|"none"} [accentPosition="left"] - Accent bar position
 * @param {number} [delay=0] - Frame delay before animation
 * @param {number} [animDuration=20] - Animation duration in frames
 * @param {number} [borderRadius=20] - Border radius in px
 * @param {number} [padding=60] - Card padding in px
 */

import { useCurrentFrame } from "remotion";
import { easeOutBack } from "../../utils/easings";

export const InfoCard = ({
  title,
  body,
  icon,
  tag,
  accentColor = "#FFD700",
  bgColor = "rgba(255,255,255,0.08)",
  titleColor = "#FFFFFF",
  bodyColor = "#AAAAAA",
  tagColor = "#000000",
  titleFontSize = 56,
  bodyFontSize = 38,
  iconFontSize = 80,
  accentPosition = "left",
  delay = 0,
  animDuration = 20,
  borderRadius = 20,
  padding = 60,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / animDuration);
  const eased = easeOutBack(progress);

  const borderStyle = {
    left: { borderLeft: `6px solid ${accentColor}` },
    top: { borderTop: `6px solid ${accentColor}` },
    none: {},
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 20,
        padding,
        backgroundColor: bgColor,
        border: "1px solid rgba(255,255,255,0.12)",
        ...borderStyle[accentPosition],
        borderRadius,
        opacity: progress,
        transform: `scale(${0.85 + eased * 0.15})`,
        boxSizing: "border-box",
        width: "100%",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Tag */}
      {tag && (
        <div style={{ alignSelf: "flex-start" }}>
          <span
            style={{
              backgroundColor: accentColor,
              color: tagColor,
              fontSize: 28,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "900",
              letterSpacing: 3,
              textTransform: "uppercase",
              padding: "4px 16px",
              borderRadius: 4,
            }}
          >
            {tag}
          </span>
        </div>
      )}

      {/* Icon */}
      {icon && (
        <span
          style={{
            fontSize: iconFontSize,
            lineHeight: 1,
          }}
        >
          {icon}
        </span>
      )}

      {/* Title */}
      {title && (
        <span
          style={{
            color: titleColor,
            fontSize: titleFontSize,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: "700",
            lineHeight: 1.2,
          }}
        >
          {title}
        </span>
      )}

      {/* Body */}
      {body && (
        <span
          style={{
            color: bodyColor,
            fontSize: bodyFontSize,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: "400",
            lineHeight: 1.5,
          }}
        >
          {body}
        </span>
      )}
    </div>
  );
};
