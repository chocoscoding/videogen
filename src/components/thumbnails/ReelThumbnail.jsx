/**
 * ReelThumbnail
 *
 * DESCRIPTION:
 * A static thumbnail composition for Instagram/TikTok Reels (9:16 format).
 * Combines a background image/color, bold title text, subtitle, and optional
 * branding elements into a high-CTR thumbnail layout. Designed to be rendered
 * as a single frame (frame 0) for thumbnail export.
 *
 * VISUAL CUE:
 * Bold, high-contrast text over a dramatic background. The title is large and
 * centered, with a colored accent element. Follows the "3-second rule" —
 * the viewer should understand the content in 3 seconds from the thumbnail alone.
 * Mimics the style of top-performing reels: dark background, white/gold text,
 * strong visual hierarchy.
 *
 * USE CASES:
 * - Instagram Reels cover image
 * - TikTok video thumbnail
 * - YouTube Shorts thumbnail
 * - Any 9:16 vertical video thumbnail
 *
 * PROPS:
 * @param {string} title - Main title text (keep under 5 words for impact)
 * @param {string} [subtitle] - Supporting text
 * @param {string} [bgColor="#0A0A0A"] - Background color
 * @param {string} [bgImageSrc] - Background image path
 * @param {string} [accentColor="#FFD700"] - Accent color for highlights
 * @param {string} [titleColor="#FFFFFF"] - Title text color
 * @param {number} [titleFontSize=140] - Title font size in px
 * @param {string} [brandText] - Brand/handle text (bottom)
 * @param {string} [topLabel] - Small label at top (e.g., "EPISODE 5")
 * @param {boolean} [showGradientOverlay=true] - Dark gradient over bg image
 * @param {"top"|"center"|"bottom"} [titlePosition="center"] - Title vertical position
 */

import { Img } from "remotion";
import { GRADIENTS } from "../../utils/colors";

export const ReelThumbnail = ({
  title = "YOUR TITLE",
  subtitle,
  bgColor = "#0A0A0A",
  bgImageSrc,
  accentColor = "#FFD700",
  titleColor = "#FFFFFF",
  titleFontSize = 140,
  brandText,
  topLabel,
  showGradientOverlay = true,
  titlePosition = "center",
}) => {
  const verticalAlign = {
    top: "flex-start",
    center: "center",
    bottom: "flex-end",
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bgColor,
        overflow: "hidden",
      }}
    >
      {/* Background image */}
      {bgImageSrc && (
        <Img
          src={bgImageSrc}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      )}

      {/* Gradient overlay */}
      {showGradientOverlay && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: GRADIENTS.darkFade,
          }}
        />
      )}

      {/* Top vignette */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: GRADIENTS.topVignette,
        }}
      />

      {/* Top label */}
      {topLabel && (
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              backgroundColor: accentColor,
              color: "#000000",
              fontSize: 36,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "900",
              letterSpacing: 4,
              textTransform: "uppercase",
              padding: "8px 32px",
              borderRadius: 4,
            }}
          >
            {topLabel}
          </div>
        </div>
      )}

      {/* Main content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: verticalAlign[titlePosition],
          alignItems: "center",
          padding: "120px 60px",
          gap: 24,
        }}
      >
        {/* Accent line */}
        <div
          style={{
            width: 80,
            height: 6,
            backgroundColor: accentColor,
            borderRadius: 3,
          }}
        />

        {/* Title */}
        <h1
          style={{
            color: titleColor,
            fontSize: titleFontSize,
            fontFamily: "Impact, Arial Black, sans-serif",
            fontWeight: "900",
            textAlign: "center",
            lineHeight: 1.05,
            margin: 0,
            textTransform: "uppercase",
            letterSpacing: 2,
            textShadow: "0 4px 30px rgba(0,0,0,0.8)",
          }}
        >
          {title}
        </h1>

        {/* Subtitle */}
        {subtitle && (
          <p
            style={{
              color: "rgba(255,255,255,0.85)",
              fontSize: titleFontSize * 0.35,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "400",
              textAlign: "center",
              margin: 0,
              lineHeight: 1.4,
              maxWidth: 800,
            }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {/* Brand text */}
      {brandText && (
        <div
          style={{
            position: "absolute",
            bottom: 80,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          <span
            style={{
              color: accentColor,
              fontSize: 40,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "700",
              letterSpacing: 2,
            }}
          >
            {brandText}
          </span>
        </div>
      )}
    </div>
  );
};
