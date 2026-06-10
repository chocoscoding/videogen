/**
 * CardStack
 *
 * DESCRIPTION:
 * Renders a stack of cards that animate in one by one — each card slides up
 * from below and stacks on top of the previous. Creates a "deck of cards"
 * or "stacking facts" visual. Each card can have a title, body text, icon,
 * and accent color. Perfect for "top 3 tips" or "key facts" content.
 *
 * VISUAL CUE:
 * Cards appear sequentially from the bottom of the frame, each sliding up
 * and settling into position. The cards have a slight shadow and rounded
 * corners, giving a physical, tactile feel. Seen in listicle reels,
 * "did you know" content, and educational series.
 *
 * USE CASES:
 * - "Top 3 tips" / "5 facts" listicle reels
 * - Feature comparison cards
 * - Step-by-step process cards
 * - "Reasons why" content
 * - Product feature highlights
 *
 * PROPS:
 * @param {Array<{title: string, body?: string, icon?: string, accentColor?: string}>} cards - Card data
 * @param {string} [cardBg="rgba(255,255,255,0.08)"] - Card background color
 * @param {string} [cardBorder="rgba(255,255,255,0.15)"] - Card border color
 * @param {string} [titleColor="#FFFFFF"] - Card title color
 * @param {string} [bodyColor="#AAAAAA"] - Card body text color
 * @param {number} [titleFontSize=52] - Title font size in px
 * @param {number} [bodyFontSize=36] - Body font size in px
 * @param {number} [staggerFrames=25] - Frames between each card appearing
 * @param {number} [delay=0] - Frame delay before first card
 * @param {number} [animDuration=20] - Each card's entrance animation duration
 * @param {number} [cardPadding=48] - Card internal padding in px
 * @param {number} [borderRadius=16] - Card border radius in px
 * @param {number} [gap=24] - Gap between cards in px
 */

import { useCurrentFrame } from "remotion";
import { easeOutBack } from "../../utils/easings";

export const CardStack = ({
  cards = [
    { title: "First Point", body: "Supporting detail here", icon: "01", accentColor: "#FFD700" },
    { title: "Second Point", body: "Supporting detail here", icon: "02", accentColor: "#FF6B35" },
    { title: "Third Point", body: "Supporting detail here", icon: "03", accentColor: "#00F5FF" },
  ],
  cardBg = "rgba(255,255,255,0.08)",
  cardBorder = "rgba(255,255,255,0.15)",
  titleColor = "#FFFFFF",
  bodyColor = "#AAAAAA",
  titleFontSize = 52,
  bodyFontSize = 36,
  staggerFrames = 25,
  delay = 0,
  animDuration = 20,
  cardPadding = 48,
  borderRadius = 16,
  gap = 24,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap,
        width: "100%",
      }}
    >
      {cards.map((card, i) => {
        const cardDelay = delay + i * staggerFrames;
        const f = Math.max(0, frame - cardDelay);
        const progress = Math.min(1, f / animDuration);
        const eased = easeOutBack(progress);

        const accentColor = card.accentColor ?? "#FFD700";

        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 32,
              padding: cardPadding,
              backgroundColor: cardBg,
              border: `2px solid ${cardBorder}`,
              borderLeft: `6px solid ${accentColor}`,
              borderRadius,
              opacity: progress,
              transform: `translateY(${(1 - eased) * 60}px)`,
              boxSizing: "border-box",
              width: "100%",
            }}
          >
            {/* Icon / Number */}
            {card.icon && (
              <div
                style={{
                  minWidth: 72,
                  height: 72,
                  borderRadius: 12,
                  backgroundColor: accentColor,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <span
                  style={{
                    color: "#000000",
                    fontSize: 36,
                    fontFamily: "Impact, Arial Black, sans-serif",
                    fontWeight: "900",
                  }}
                >
                  {card.icon}
                </span>
              </div>
            )}

            {/* Text content */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
              <span
                style={{
                  color: titleColor,
                  fontSize: titleFontSize,
                  fontFamily: "'Helvetica Neue', Arial, sans-serif",
                  fontWeight: "700",
                  lineHeight: 1.2,
                }}
              >
                {card.title}
              </span>
              {card.body && (
                <span
                  style={{
                    color: bodyColor,
                    fontSize: bodyFontSize,
                    fontFamily: "'Helvetica Neue', Arial, sans-serif",
                    fontWeight: "400",
                    lineHeight: 1.4,
                  }}
                >
                  {card.body}
                </span>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
