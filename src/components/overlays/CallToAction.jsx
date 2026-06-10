/**
 * CallToAction
 *
 * DESCRIPTION:
 * An animated CTA (Call-To-Action) overlay — "Follow for more", "Link in bio",
 * "Subscribe", etc. Bounces in with an attention-grabbing animation and can
 * include an animated arrow or pulse effect. Designed for the last 2-3 seconds
 * of a reel.
 *
 * VISUAL CUE:
 * A pill-shaped or rectangular button with bold text that bounces or pulses
 * into frame. Often has an arrow pointing up (for "swipe up") or a hand emoji.
 * The pulsing animation keeps drawing the eye even after it appears.
 * Seen at the end of virtually every successful reel.
 *
 * USE CASES:
 * - End-of-reel "Follow for more" prompt
 * - "Link in bio" CTA
 * - "Subscribe" button overlay
 * - "Save this post" reminder
 * - "Comment below" engagement prompt
 *
 * PROPS:
 * @param {string} [text="Follow for more"] - CTA text
 * @param {string} [subtext] - Smaller supporting text
 * @param {string} [bgColor="#FFD700"] - Button background color
 * @param {string} [textColor="#000000"] - Button text color
 * @param {number} [fontSize=44] - Font size in px
 * @param {number} [delay=0] - Frame delay before CTA appears
 * @param {number} [animDuration=20] - Entrance animation duration
 * @param {boolean} [pulse=true] - Continuous pulse animation
 * @param {boolean} [showArrow=true] - Show animated arrow
 * @param {"up"|"down"|"right"} [arrowDirection="up"] - Arrow direction
 */

import { useCurrentFrame } from "remotion";
import { easeOutBack } from "../../utils/easings";

export const CallToAction = ({
  text = "Follow for more",
  subtext,
  bgColor = "#FFD700",
  textColor = "#000000",
  fontSize = 44,
  delay = 0,
  animDuration = 20,
  pulse = true,
  showArrow = true,
  arrowDirection = "up",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / animDuration);
  const eased = easeOutBack(progress);

  const pulseScale = pulse && progress >= 1
    ? 1 + Math.sin(frame * 0.15) * 0.03
    : 1;

  const arrowOffset = showArrow
    ? Math.sin(frame * 0.2) * 6
    : 0;

  const arrowChars = { up: "↑", down: "↓", right: "→" };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        transform: `scale(${eased * pulseScale})`,
        opacity: progress,
      }}
    >
      {showArrow && (
        <span
          style={{
            fontSize: fontSize * 1.2,
            transform: `translateY(${arrowOffset}px)`,
            display: "block",
            color: bgColor,
          }}
        >
          {arrowChars[arrowDirection]}
        </span>
      )}
      <div
        style={{
          backgroundColor: bgColor,
          borderRadius: 100,
          padding: "20px 48px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 4,
          boxShadow: `0 8px 32px ${bgColor}66`,
        }}
      >
        <span
          style={{
            color: textColor,
            fontSize,
            fontFamily: "'Helvetica Neue', Arial Black, sans-serif",
            fontWeight: "900",
            letterSpacing: 1,
            textTransform: "uppercase",
            whiteSpace: "nowrap",
          }}
        >
          {text}
        </span>
        {subtext && (
          <span
            style={{
              color: textColor,
              fontSize: fontSize * 0.55,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "500",
              opacity: 0.8,
            }}
          >
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
};
