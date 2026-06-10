/**
 * WordHighlight
 *
 * DESCRIPTION:
 * Renders a multi-word text block where specific words are highlighted with a
 * colored background pill/underline — like a marker highlight. Words animate
 * in sequentially, and the highlight appears with a "swipe" animation as if
 * someone is drawing a highlighter across the word. Extremely effective for
 * emphasizing key terms in educational and motivational content.
 *
 * VISUAL CUE:
 * Text with certain words having a bright colored background (yellow, orange, etc.)
 * that sweeps in from left to right — like a physical highlighter marker being
 * drawn across the word. The non-highlighted words appear in normal color.
 * Seen in educational reels, "did you know" content, and listicle-style videos.
 *
 * USE CASES:
 * - Educational content emphasizing key terms
 * - "Did you know" fact reels
 * - Motivational content with power words highlighted
 * - Tutorial steps with action words highlighted
 * - Quote reels where the key phrase is highlighted
 *
 * PROPS:
 * @param {string} text - Full text string
 * @param {string[]} [highlightWords=[]] - Words to highlight (case-insensitive)
 * @param {string} [highlightColor="#FFD700"] - Highlight background color
 * @param {string} [highlightTextColor="#000000"] - Text color on highlighted words
 * @param {string} [textColor="#FFFFFF"] - Normal text color
 * @param {number} [fontSize=72] - Font size in px
 * @param {string} [fontFamily="'Helvetica Neue', Arial, sans-serif"] - Font
 * @param {string} [fontWeight="700"] - Font weight
 * @param {number} [delay=0] - Frame delay before animation starts
 * @param {number} [staggerFrames=12] - Frames between each word appearing
 * @param {number} [animDuration=15] - Duration of each word's entrance
 * @param {string} [textAlign="center"] - Text alignment
 * @param {number} [lineHeight=1.4] - Line height
 * @param {"pill"|"underline"|"box"} [highlightStyle="pill"] - Highlight shape
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const WordHighlight = ({
  text = "This is the most IMPORTANT thing you need to know",
  highlightWords = ["IMPORTANT"],
  highlightColor = "#FFD700",
  highlightTextColor = "#000000",
  textColor = "#FFFFFF",
  fontSize = 72,
  fontFamily = "'Helvetica Neue', Arial, sans-serif",
  fontWeight = "700",
  delay = 0,
  staggerFrames = 12,
  animDuration = 15,
  textAlign = "center",
  lineHeight = 1.4,
  highlightStyle = "pill",
}) => {
  const frame = useCurrentFrame();
  const words = text.split(" ");

  const getHighlightBg = (isHighlighted, progress) => {
    if (!isHighlighted) return "transparent";
    if (highlightStyle === "underline") return "transparent";
    return highlightColor;
  };

  const getHighlightUnderline = (isHighlighted, progress) => {
    if (!isHighlighted || highlightStyle !== "underline") return "none";
    return `${highlightColor} solid 4px`;
  };

  const getBorderRadius = () => {
    if (highlightStyle === "pill") return "6px";
    if (highlightStyle === "box") return "2px";
    return "0";
  };

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: textAlign === "center" ? "center" : textAlign === "right" ? "flex-end" : "flex-start",
        alignItems: "center",
        gap: "0.3em",
        lineHeight,
        fontFamily,
        fontWeight,
        fontSize,
      }}
    >
      {words.map((word, i) => {
        const wordDelay = delay + i * staggerFrames;
        const f = Math.max(0, frame - wordDelay);
        const progress = Math.min(1, f / animDuration);
        const eased = easeOutQuart(progress);

        const cleanWord = word.toLowerCase().replace(/[^a-z]/g, "");
        const isHighlighted = highlightWords.some(
          (hw) => hw.toLowerCase().replace(/[^a-z]/g, "") === cleanWord
        );

        // Highlight sweep: clip-path reveals from left
        const highlightProgress = isHighlighted ? eased : 0;

        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              position: "relative",
              opacity: eased,
              transform: `translateY(${(1 - eased) * 20}px)`,
            }}
          >
            {/* Highlight background layer */}
            {isHighlighted && (
              <span
                style={{
                  position: "absolute",
                  inset: highlightStyle === "underline" ? "auto 0 -4px 0" : "-4px -8px",
                  height: highlightStyle === "underline" ? "4px" : "auto",
                  backgroundColor: highlightColor,
                  borderRadius: getBorderRadius(),
                  clipPath: `inset(0 ${(1 - highlightProgress) * 100}% 0 0)`,
                  zIndex: 0,
                }}
              />
            )}
            <span
              style={{
                position: "relative",
                zIndex: 1,
                color: isHighlighted && highlightStyle !== "underline"
                  ? highlightTextColor
                  : textColor,
                padding: isHighlighted && highlightStyle === "pill" ? "0 8px" : "0",
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
