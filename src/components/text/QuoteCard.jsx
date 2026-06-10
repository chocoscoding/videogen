/**
 * QuoteCard
 *
 * DESCRIPTION:
 * Displays a styled quote with quotation marks, author attribution, and an
 * animated reveal. The quote text can animate word-by-word or as a block.
 * Includes a decorative accent line or quotation mark graphic.
 *
 * VISUAL CUE:
 * Large quotation marks flanking centered text, with a smaller attribution line
 * below. The quote fades/slides in, then the author name appears with a delay.
 * Seen in motivational, self-help, and thought-leadership reels.
 *
 * USE CASES:
 * - Motivational quote reels
 * - Thought-leader attribution
 * - Customer testimonials
 * - Book/podcast excerpt highlights
 * - "Words of wisdom" content series
 *
 * PROPS:
 * @param {string} quote - The quote text
 * @param {string} [author] - Attribution name
 * @param {string} [authorTitle] - Author's title/role
 * @param {string} [quoteColor="#FFFFFF"] - Quote text color
 * @param {string} [accentColor="#FFD700"] - Color of quotation marks and accent line
 * @param {string} [authorColor="#AAAAAA"] - Author text color
 * @param {number} [quoteFontSize=64] - Quote font size in px
 * @param {number} [authorFontSize=36] - Author font size in px
 * @param {number} [delay=0] - Frame delay before animation
 * @param {number} [animDuration=30] - Animation duration in frames
 * @param {boolean} [showQuoteMarks=true] - Show decorative quotation marks
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const QuoteCard = ({
  quote = "The only way to do great work is to love what you do.",
  author = "Steve Jobs",
  authorTitle = "",
  quoteColor = "#FFFFFF",
  accentColor = "#FFD700",
  authorColor = "#AAAAAA",
  quoteFontSize = 64,
  authorFontSize = 36,
  delay = 0,
  animDuration = 30,
  showQuoteMarks = true,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / animDuration);
  const eased = easeOutQuart(progress);

  const authorDelay = delay + animDuration + 10;
  const af = Math.max(0, frame - authorDelay);
  const authorProgress = Math.min(1, af / 20);
  const authorEased = easeOutQuart(authorProgress);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
        padding: "0 60px",
        maxWidth: 960,
      }}
    >
      {/* Decorative top line */}
      <div
        style={{
          width: `${eased * 80}px`,
          height: 4,
          backgroundColor: accentColor,
          borderRadius: 2,
        }}
      />

      {/* Quote marks + text */}
      <div style={{ position: "relative" }}>
        {showQuoteMarks && (
          <span
            style={{
              position: "absolute",
              top: -40,
              left: -20,
              fontSize: 120,
              color: accentColor,
              opacity: 0.3,
              fontFamily: "Georgia, serif",
              lineHeight: 1,
            }}
          >
            "
          </span>
        )}
        <p
          style={{
            color: quoteColor,
            fontSize: quoteFontSize,
            fontFamily: "Georgia, 'Times New Roman', serif",
            fontStyle: "italic",
            textAlign: "center",
            lineHeight: 1.5,
            margin: 0,
            opacity: eased,
            transform: `translateY(${(1 - eased) * 30}px)`,
          }}
        >
          {quote}
        </p>
      </div>

      {/* Author */}
      {author && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: authorEased,
            transform: `translateY(${(1 - authorEased) * 20}px)`,
          }}
        >
          <div style={{ width: 40, height: 2, backgroundColor: accentColor }} />
          <span
            style={{
              color: authorColor,
              fontSize: authorFontSize,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "600",
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            {author}
          </span>
          {authorTitle && (
            <span
              style={{
                color: authorColor,
                fontSize: authorFontSize * 0.7,
                fontFamily: "'Helvetica Neue', Arial, sans-serif",
                opacity: 0.7,
              }}
            >
              {authorTitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
};
