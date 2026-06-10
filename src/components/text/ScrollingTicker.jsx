/**
 * ScrollingTicker
 *
 * DESCRIPTION:
 * A horizontally scrolling text ticker — like a news ticker or stock market feed.
 * Text items scroll continuously from right to left (or left to right). Multiple
 * items are separated by a divider symbol. Creates a "live broadcast" or
 * "breaking news" aesthetic. Also used for scrolling hashtags or brand slogans.
 *
 * VISUAL CUE:
 * A horizontal band (usually at the bottom or top of the frame) with text
 * continuously scrolling across it. Items are separated by bullet points, stars,
 * or custom dividers. The band has a solid or semi-transparent background.
 * Seen in news-style reels, finance content, and high-energy brand videos.
 *
 * USE CASES:
 * - "Breaking news" style announcements
 * - Scrolling hashtag/keyword lists
 * - Stock ticker / price feed aesthetic
 * - Brand slogan repetition
 * - "Coming soon" / teaser content
 * - Sports scores / stats ticker
 *
 * PROPS:
 * @param {string[]} items - Array of text items to scroll
 * @param {string} [bgColor="rgba(255,215,0,0.95)"] - Ticker band background
 * @param {string} [textColor="#000000"] - Text color
 * @param {string} [divider="★"] - Divider between items
 * @param {string} [dividerColor="#FF6B35"] - Divider color
 * @param {number} [fontSize=36] - Font size in px
 * @param {string} [fontFamily="'Helvetica Neue', Arial, sans-serif"] - Font
 * @param {string} [fontWeight="700"] - Font weight
 * @param {number} [speed=4] - Scroll speed in px per frame
 * @param {"left"|"right"} [scrollDirection="left"] - Scroll direction
 * @param {number} [height=72] - Ticker band height in px
 * @param {number} [paddingVertical=16] - Vertical padding in px
 * @param {boolean} [uppercase=true] - Force uppercase
 * @param {number} [letterSpacing=2] - Letter spacing in px
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const ScrollingTicker = ({
  items = ["FOLLOW FOR MORE", "DAILY CONTENT", "LINK IN BIO"],
  bgColor = "rgba(255,215,0,0.95)",
  textColor = "#000000",
  divider = "★",
  dividerColor = "#FF6B35",
  fontSize = 36,
  fontFamily = "'Helvetica Neue', Arial, sans-serif",
  fontWeight = "700",
  speed = 4,
  scrollDirection = "left",
  height = 72,
  paddingVertical = 16,
  uppercase = true,
  letterSpacing = 2,
}) => {
  const frame = useCurrentFrame();
  const { width } = useVideoConfig();

  // Build the full ticker string (repeated for seamless loop)
  const separator = ` ${divider} `;
  const fullText = items
    .map((item) => (uppercase ? item.toUpperCase() : item))
    .join(separator);

  // Estimate text width (rough: fontSize * 0.6 * charCount)
  const estimatedTextWidth = fullText.length * fontSize * 0.55 + 200;

  // Scroll offset
  const offset = (frame * speed) % estimatedTextWidth;
  const translateX = scrollDirection === "left" ? -offset : offset;

  // Render text twice for seamless loop
  const renderText = (key, extraOffset = 0) => (
    <span
      key={key}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "0.5em",
        whiteSpace: "nowrap",
        paddingRight: "2em",
        transform: `translateX(${translateX + extraOffset}px)`,
        willChange: "transform",
      }}
    >
      {items.map((item, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "0.5em" }}>
          <span
            style={{
              color: textColor,
              fontSize,
              fontFamily,
              fontWeight,
              letterSpacing,
            }}
          >
            {uppercase ? item.toUpperCase() : item}
          </span>
          {i < items.length - 1 && (
            <span
              style={{
                color: dividerColor,
                fontSize: fontSize * 0.8,
                fontFamily,
                fontWeight: "900",
              }}
            >
              {divider}
            </span>
          )}
        </span>
      ))}
      <span
        style={{
          color: dividerColor,
          fontSize: fontSize * 0.8,
          fontFamily,
          fontWeight: "900",
          paddingLeft: "0.5em",
        }}
      >
        {divider}
      </span>
    </span>
  );

  return (
    <div
      style={{
        width: "100%",
        height,
        backgroundColor: bgColor,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        paddingTop: paddingVertical,
        paddingBottom: paddingVertical,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          whiteSpace: "nowrap",
          width: "max-content",
        }}
      >
        {renderText(0, 0)}
        {renderText(1, estimatedTextWidth)}
      </div>
    </div>
  );
};
