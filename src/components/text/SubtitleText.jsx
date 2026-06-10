/**
 * SubtitleText
 *
 * DESCRIPTION:
 * Secondary text component for supporting copy beneath a title. Animates in
 * after the title with a slight delay, creating a natural reading hierarchy.
 * Supports typewriter effect, fade-in, and slide-up variants.
 *
 * VISUAL CUE:
 * Smaller, lighter text that appears below the main title — like a tagline,
 * explanation, or supporting stat. In reels, this is the "context" text that
 * gives the hook its meaning. Often seen in white or muted gray on dark backgrounds.
 *
 * USE CASES:
 * - Supporting copy beneath a KineticTitle
 * - Taglines and brand slogans
 * - Step descriptions in "how-to" reels
 * - Stat explanations ("...in just 30 days")
 * - Author/source attribution
 *
 * PROPS:
 * @param {string} text - The subtitle text
 * @param {string} [color="#CCCCCC"] - Text color
 * @param {number} [fontSize=48] - Font size in px
 * @param {string} [fontFamily="'Helvetica Neue', Arial, sans-serif"] - Font
 * @param {string} [fontWeight="400"] - Font weight
 * @param {"fade"|"slideUp"|"typewriter"} [animation="fade"] - Entrance animation
 * @param {number} [delay=15] - Frame delay before animation starts
 * @param {number} [animDuration=25] - Duration of entrance animation
 * @param {string} [textAlign="center"] - Text alignment
 * @param {number} [maxWidth=900] - Max width in px (for line wrapping)
 * @param {number} [lineHeight=1.4] - Line height multiplier
 */

import { useCurrentFrame, interpolate } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const SubtitleText = ({
  text = "Supporting subtitle text goes here",
  color = "#CCCCCC",
  fontSize = 48,
  fontFamily = "'Helvetica Neue', Arial, sans-serif",
  fontWeight = "400",
  animation = "fade",
  delay = 15,
  animDuration = 25,
  textAlign = "center",
  maxWidth = 900,
  lineHeight = 1.4,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / animDuration);
  const eased = easeOutQuart(progress);

  // Typewriter effect
  if (animation === "typewriter") {
    const charCount = Math.floor(progress * text.length);
    return (
      <div
        style={{
          color,
          fontSize,
          fontFamily,
          fontWeight,
          textAlign,
          maxWidth,
          lineHeight,
          opacity: progress > 0 ? 1 : 0,
        }}
      >
        {text.slice(0, charCount)}
        {charCount < text.length && (
          <span style={{ opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0 }}>|</span>
        )}
      </div>
    );
  }

  let transform = "";
  let opacity = eased;

  if (animation === "slideUp") {
    transform = `translateY(${(1 - eased) * 40}px)`;
  }

  return (
    <div
      style={{
        color,
        fontSize,
        fontFamily,
        fontWeight,
        textAlign,
        maxWidth,
        lineHeight,
        opacity,
        transform,
      }}
    >
      {text}
    </div>
  );
};
