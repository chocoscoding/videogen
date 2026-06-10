/**
 * WatermarkLogo
 *
 * DESCRIPTION:
 * A persistent brand watermark/logo overlay that appears in a corner of the frame.
 * Fades in at the start and stays visible throughout the clip. Supports text-based
 * logos, image logos, or a combination. Essential for brand consistency across all content.
 *
 * VISUAL CUE:
 * A semi-transparent logo or brand name in one of the four corners — typically
 * top-right or bottom-right. Subtle enough not to distract but always present.
 * Seen in every professional content creator's videos.
 *
 * USE CASES:
 * - Brand watermark on every video
 * - Social media handle display (@username)
 * - Website URL overlay
 * - Copyright notice
 * - Persistent CTA ("Follow for more")
 *
 * PROPS:
 * @param {string} [text] - Text to display as logo (e.g., "@yourbrand")
 * @param {string} [imageSrc] - Path to logo image (overrides text if provided)
 * @param {"top-left"|"top-right"|"bottom-left"|"bottom-right"} [position="top-right"]
 * @param {number} [opacity=0.7] - Logo opacity
 * @param {string} [color="#FFFFFF"] - Text color
 * @param {number} [fontSize=32] - Text font size in px
 * @param {number} [padding=40] - Distance from edge in px
 * @param {number} [fadeInDuration=20] - Frames to fade in
 * @param {number} [imageSize=80] - Image logo size in px
 */

import { useCurrentFrame } from "remotion";
import { Img } from "remotion";
import { easeOutQuart } from "../../utils/easings";

export const WatermarkLogo = ({
  text,
  imageSrc,
  position = "top-right",
  opacity = 0.7,
  color = "#FFFFFF",
  fontSize = 32,
  padding = 40,
  fadeInDuration = 20,
  imageSize = 80,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / fadeInDuration);
  const eased = easeOutQuart(progress);

  const positionStyles = {
    "top-left": { top: padding, left: padding },
    "top-right": { top: padding, right: padding },
    "bottom-left": { bottom: padding, left: padding },
    "bottom-right": { bottom: padding, right: padding },
  };

  return (
    <div
      style={{
        position: "absolute",
        ...positionStyles[position],
        opacity: eased * opacity,
        display: "flex",
        alignItems: "center",
        gap: 12,
        pointerEvents: "none",
      }}
    >
      {imageSrc && (
        <Img
          src={imageSrc}
          style={{ width: imageSize, height: imageSize, objectFit: "contain" }}
        />
      )}
      {text && (
        <span
          style={{
            color,
            fontSize,
            fontFamily: "'Helvetica Neue', Arial, sans-serif",
            fontWeight: "700",
            letterSpacing: 1,
            textShadow: "0 2px 8px rgba(0,0,0,0.5)",
          }}
        >
          {text}
        </span>
      )}
    </div>
  );
};
