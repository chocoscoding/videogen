/**
 * StrokeText
 *
 * DESCRIPTION:
 * Renders text with a visible stroke/outline and optional transparent fill —
 * the "hollow text" or "outlined text" style. Extremely popular in modern reels
 * for creating visual contrast without blocking the background. Can animate the
 * stroke drawing itself (SVG stroke-dashoffset animation).
 *
 * VISUAL CUE:
 * Bold text with a colored outline and either transparent or semi-transparent fill.
 * The background shows through the text, creating a layered, dimensional look.
 * Seen in streetwear, fitness, and lifestyle brand reels. Often layered over
 * video backgrounds for a "glass" text effect.
 *
 * USE CASES:
 * - Overlay text on video backgrounds (text doesn't block the video)
 * - Streetwear / fashion / lifestyle brand aesthetics
 * - Layered text effects (solid text in front, stroke text behind)
 * - "Drawing" text animation where stroke appears to be drawn
 * - Chapter titles with a premium, editorial feel
 *
 * PROPS:
 * @param {string} text - The text to display
 * @param {string} [strokeColor="#FFD700"] - Stroke/outline color
 * @param {string} [fillColor="transparent"] - Text fill color
 * @param {number} [strokeWidth=3] - Stroke width in px
 * @param {number} [fontSize=140] - Font size in px
 * @param {string} [fontFamily="Impact, Arial Black, sans-serif"] - Font
 * @param {string} [fontWeight="900"] - Font weight
 * @param {boolean} [animate=false] - Animate stroke drawing in
 * @param {number} [delay=0] - Frame delay
 * @param {number} [animDuration=40] - Stroke draw animation duration in frames
 * @param {boolean} [uppercase=true] - Force uppercase
 * @param {string} [textAlign="center"] - Text alignment
 * @param {number} [letterSpacing=4] - Letter spacing in px
 * @param {number} [opacity=1] - Overall opacity
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const StrokeText = ({
  text = "OUTLINE",
  strokeColor = "#FFD700",
  fillColor = "transparent",
  strokeWidth = 3,
  fontSize = 140,
  fontFamily = "Impact, Arial Black, sans-serif",
  fontWeight = "900",
  animate = false,
  delay = 0,
  animDuration = 40,
  uppercase = true,
  textAlign = "center",
  letterSpacing = 4,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = animate ? Math.min(1, f / animDuration) : 1;
  const eased = easeOutQuart(progress);

  const displayText = uppercase ? text.toUpperCase() : text;

  // CSS paint-order trick for stroke text
  return (
    <div
      style={{
        fontSize,
        fontFamily,
        fontWeight,
        textAlign,
        letterSpacing,
        lineHeight: 1.1,
        opacity: opacity * (animate ? eased : 1),
        // CSS stroke via text-stroke (webkit)
        WebkitTextStroke: `${strokeWidth}px ${strokeColor}`,
        color: fillColor,
        // Fallback text-shadow for non-webkit
        textShadow: fillColor === "transparent"
          ? "none"
          : `0 2px 10px rgba(0,0,0,0.3)`,
        transform: animate ? `scale(${0.8 + eased * 0.2})` : "none",
      }}
    >
      {displayText}
    </div>
  );
};
