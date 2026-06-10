/**
 * KineticTitle
 *
 * DESCRIPTION:
 * The hero text component. Renders a large, bold title with a dramatic entrance
 * animation. Supports word-by-word or character-by-character reveal, scale punch,
 * and slide-in from any direction. This is the #1 most-used component in reels.
 *
 * VISUAL CUE:
 * Big, bold, uppercase text that SLAMS into frame — either sliding from below,
 * scaling up from nothing, or appearing word by word with a stagger. Exactly
 * what you see in motivational reels: "STOP WASTING TIME", "YOU ARE ENOUGH".
 * Often paired with a color accent on one word.
 *
 * USE CASES:
 * - Main title/hook of a reel (first 1-2 seconds)
 * - Chapter titles between scenes
 * - Motivational quotes — the "money line"
 * - Product name reveals
 * - Any moment that needs IMPACT
 *
 * PROPS:
 * @param {string} text - The title text to display
 * @param {string} [accentWord] - A specific word to highlight in accent color
 * @param {string} [color="#FFFFFF"] - Main text color
 * @param {string} [accentColor="#FFD700"] - Accent word color
 * @param {number} [fontSize=120] - Font size in px
 * @param {string} [fontFamily="Impact, Arial Black, sans-serif"] - Font family
 * @param {string} [fontWeight="900"] - Font weight
 * @param {"slideUp"|"slideDown"|"slideLeft"|"slideRight"|"scale"|"fade"|"wordByWord"} [animation="slideUp"]
 * @param {number} [delay=0] - Frame delay before animation starts
 * @param {number} [animDuration=20] - Duration of entrance animation in frames
 * @param {string} [textAlign="center"] - Text alignment
 * @param {boolean} [uppercase=true] - Force uppercase
 * @param {number} [letterSpacing=2] - Letter spacing in px
 * @param {string} [textShadow] - CSS text-shadow value
 */

import { useCurrentFrame, interpolate, spring, useVideoConfig } from "remotion";
import { easeOutBack, easeOutQuart } from "../../utils/easings";

export const KineticTitle = ({
  text = "YOUR TITLE HERE",
  accentWord,
  color = "#FFFFFF",
  accentColor = "#FFD700",
  fontSize = 120,
  fontFamily = "Impact, Arial Black, sans-serif",
  fontWeight = "900",
  animation = "slideUp",
  delay = 0,
  animDuration = 20,
  textAlign = "center",
  uppercase = true,
  letterSpacing = 2,
  textShadow = "0 4px 20px rgba(0,0,0,0.5)",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const f = Math.max(0, frame - delay);

  const displayText = uppercase ? text.toUpperCase() : text;

  // Word-by-word animation
  if (animation === "wordByWord") {
    const words = displayText.split(" ");
    return (
      <div
        style={{
          textAlign,
          fontFamily,
          fontWeight,
          fontSize,
          letterSpacing,
          textShadow,
          lineHeight: 1.1,
          display: "flex",
          flexWrap: "wrap",
          justifyContent: textAlign === "center" ? "center" : "flex-start",
          gap: "0.25em",
        }}
      >
        {words.map((word, i) => {
          const wordDelay = i * 8;
          const wf = Math.max(0, f - wordDelay);
          const progress = Math.min(1, wf / animDuration);
          const eased = easeOutBack(progress);
          const isAccent = accentWord && word.toLowerCase().replace(/[^a-z]/g, "") === accentWord.toLowerCase();

          return (
            <span
              key={i}
              style={{
                color: isAccent ? accentColor : color,
                opacity: progress,
                transform: `translateY(${(1 - eased) * 40}px) scale(${0.7 + eased * 0.3})`,
                display: "inline-block",
              }}
            >
              {word}
            </span>
          );
        })}
      </div>
    );
  }

  // Single-block animations
  const progress = Math.min(1, f / animDuration);
  const eased = easeOutQuart(progress);

  let transform = "";
  let opacity = eased;

  switch (animation) {
    case "slideUp":
      transform = `translateY(${(1 - eased) * 80}px)`;
      break;
    case "slideDown":
      transform = `translateY(${-(1 - eased) * 80}px)`;
      break;
    case "slideLeft":
      transform = `translateX(${(1 - eased) * 120}px)`;
      break;
    case "slideRight":
      transform = `translateX(${-(1 - eased) * 120}px)`;
      break;
    case "scale":
      transform = `scale(${0.5 + eased * 0.5})`;
      break;
    case "fade":
    default:
      transform = "";
      break;
  }

  // Render with optional accent word
  const words = displayText.split(" ");
  const hasAccent = accentWord && displayText.toLowerCase().includes(accentWord.toLowerCase());

  return (
    <div
      style={{
        textAlign,
        fontFamily,
        fontWeight,
        fontSize,
        letterSpacing,
        textShadow,
        lineHeight: 1.1,
        opacity,
        transform,
        display: "flex",
        flexWrap: "wrap",
        justifyContent: textAlign === "center" ? "center" : "flex-start",
        gap: "0.25em",
      }}
    >
      {hasAccent
        ? words.map((word, i) => {
            const isAccent =
              word.toLowerCase().replace(/[^a-z]/g, "") === accentWord.toLowerCase();
            return (
              <span key={i} style={{ color: isAccent ? accentColor : color }}>
                {word}
              </span>
            );
          })
        : <span style={{ color }}>{displayText}</span>}
    </div>
  );
};
