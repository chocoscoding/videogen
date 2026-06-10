/**
 * YoutubeThumbnail
 *
 * DESCRIPTION:
 * A YouTube-optimized thumbnail in 16:9 format (1280×720). Follows YouTube's
 * best practices: bold text, high contrast, face/subject on one side, text on
 * the other. Includes optional "reaction face" placeholder zone and title block.
 *
 * VISUAL CUE:
 * Classic YouTube thumbnail layout — subject/image on the right, bold text on
 * the left (or vice versa). High-contrast background, large readable text,
 * optional colored text outline. The "MrBeast formula" — shocking expression +
 * bold text + bright colors.
 *
 * USE CASES:
 * - YouTube video thumbnails (16:9)
 * - YouTube Shorts thumbnails
 * - Facebook/LinkedIn video covers
 * - Any 16:9 video thumbnail
 *
 * PROPS:
 * @param {string} title - Main title text
 * @param {string} [subtitle] - Secondary text
 * @param {string} [bgColor="#0A0A0A"] - Background color
 * @param {string} [bgImageSrc] - Background image
 * @param {string} [subjectImageSrc] - Subject/face image (right side)
 * @param {string} [accentColor="#FF0000"] - Accent color (YouTube red by default)
 * @param {string} [titleColor="#FFFFFF"] - Title color
 * @param {number} [titleFontSize=100] - Title font size
 * @param {string} [titleOutlineColor="#000000"] - Text outline color
 * @param {boolean} [showBadge=false] - Show a "NEW" or custom badge
 * @param {string} [badgeText="NEW"] - Badge text
 * @param {"left"|"right"} [textSide="left"] - Which side the text is on
 */

import { Img } from "remotion";

export const YoutubeThumbnail = ({
  title = "WATCH THIS",
  subtitle,
  bgColor = "#0A0A0A",
  bgImageSrc,
  subjectImageSrc,
  accentColor = "#FF0000",
  titleColor = "#FFFFFF",
  titleFontSize = 100,
  titleOutlineColor = "#000000",
  showBadge = false,
  badgeText = "NEW",
  textSide = "left",
}) => {
  const textStyle = {
    color: titleColor,
    fontSize: titleFontSize,
    fontFamily: "Impact, Arial Black, sans-serif",
    fontWeight: "900",
    textTransform: "uppercase",
    lineHeight: 1.1,
    textShadow: `
      -3px -3px 0 ${titleOutlineColor},
       3px -3px 0 ${titleOutlineColor},
      -3px  3px 0 ${titleOutlineColor},
       3px  3px 0 ${titleOutlineColor},
       0    4px 20px rgba(0,0,0,0.8)
    `,
  };

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bgColor,
        overflow: "hidden",
        display: "flex",
        flexDirection: textSide === "left" ? "row" : "row-reverse",
      }}
    >
      {/* Background */}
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

      {/* Dark overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "linear-gradient(90deg, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.3) 60%, transparent 100%)",
        }}
      />

      {/* Text panel */}
      <div
        style={{
          position: "relative",
          width: subjectImageSrc ? "55%" : "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "60px 60px",
          gap: 20,
          zIndex: 2,
        }}
      >
        {showBadge && (
          <div
            style={{
              backgroundColor: accentColor,
              color: "#FFFFFF",
              fontSize: 36,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "900",
              letterSpacing: 4,
              textTransform: "uppercase",
              padding: "6px 24px",
              borderRadius: 4,
              display: "inline-block",
              alignSelf: "flex-start",
            }}
          >
            {badgeText}
          </div>
        )}

        <h1 style={{ ...textStyle, margin: 0 }}>{title}</h1>

        {subtitle && (
          <p
            style={{
              color: "rgba(255,255,255,0.8)",
              fontSize: titleFontSize * 0.4,
              fontFamily: "'Helvetica Neue', Arial, sans-serif",
              fontWeight: "600",
              margin: 0,
              lineHeight: 1.3,
            }}
          >
            {subtitle}
          </p>
        )}

        {/* Accent bar */}
        <div
          style={{
            width: 60,
            height: 6,
            backgroundColor: accentColor,
            borderRadius: 3,
          }}
        />
      </div>

      {/* Subject image */}
      {subjectImageSrc && (
        <div
          style={{
            position: "absolute",
            right: textSide === "left" ? 0 : "auto",
            left: textSide === "right" ? 0 : "auto",
            top: 0,
            bottom: 0,
            width: "50%",
          }}
        >
          <Img
            src={subjectImageSrc}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
            }}
          />
        </div>
      )}
    </div>
  );
};
