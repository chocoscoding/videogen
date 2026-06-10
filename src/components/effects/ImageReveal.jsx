/**
 * ImageReveal
 *
 * DESCRIPTION:
 * Reveals an image with a dramatic animated entrance. Supports multiple reveal
 * styles: wipe (panel slides to reveal), zoom (image scales in from center),
 * iris (circular reveal from center), and fade. The image can also have a
 * parallax effect where it slowly drifts/zooms while visible.
 *
 * VISUAL CUE:
 * An image that dramatically appears — either wiped in by a panel, zoomed in
 * from the center, or revealed through an expanding circle. After reveal, the
 * image can slowly zoom in (Ken Burns effect) for a cinematic feel.
 * Seen in product reveals, before/after content, and dramatic story moments.
 *
 * USE CASES:
 * - Product reveal moments
 * - Before/after image comparisons
 * - Person/subject introduction
 * - Location/setting reveals
 * - "The result" reveal in transformation content
 *
 * PROPS:
 * @param {string} src - Image source URL or path
 * @param {"wipe"|"zoom"|"iris"|"fade"} [revealType="wipe"] - Reveal animation style
 * @param {"left"|"right"|"up"|"down"} [wipeDirection="left"] - Wipe direction (for wipe type)
 * @param {number} [delay=0] - Frame delay before reveal starts
 * @param {number} [revealDuration=25] - Duration of reveal animation in frames
 * @param {boolean} [kenBurns=false] - Slow zoom/pan after reveal (Ken Burns effect)
 * @param {number} [kenBurnsScale=1.1] - Max scale for Ken Burns zoom
 * @param {number} [kenBurnsDuration=120] - Duration of Ken Burns effect in frames
 * @param {string} [objectFit="cover"] - CSS object-fit for the image
 * @param {string} [objectPosition="center"] - CSS object-position
 * @param {number} [borderRadius=0] - Border radius in px
 * @param {number} [width] - Width in px (defaults to 100%)
 * @param {number} [height] - Height in px (defaults to 100%)
 */

import { useCurrentFrame, Img } from "remotion";
import { easeOutQuart, easeInOutCubic } from "../../utils/easings";

export const ImageReveal = ({
  src,
  revealType = "wipe",
  wipeDirection = "left",
  delay = 0,
  revealDuration = 25,
  kenBurns = false,
  kenBurnsScale = 1.1,
  kenBurnsDuration = 120,
  objectFit = "cover",
  objectPosition = "center",
  borderRadius = 0,
  width,
  height,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const revealProgress = easeOutQuart(Math.min(1, f / revealDuration));

  // Ken Burns: slow zoom after reveal
  const kbProgress = kenBurns && f > revealDuration
    ? Math.min(1, (f - revealDuration) / kenBurnsDuration)
    : 0;
  const kbScale = 1 + (kenBurnsScale - 1) * kbProgress;

  const containerStyle = {
    position: "relative",
    width: width ?? "100%",
    height: height ?? "100%",
    overflow: "hidden",
    borderRadius,
  };

  const imgStyle = {
    width: "100%",
    height: "100%",
    objectFit,
    objectPosition,
    transform: `scale(${kbScale})`,
    display: "block",
  };

  if (!src) {
    return (
      <div
        style={{
          ...containerStyle,
          backgroundColor: "#333",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <span style={{ color: "#666", fontSize: 32 }}>No image src</span>
      </div>
    );
  }

  if (revealType === "fade") {
    return (
      <div style={{ ...containerStyle, opacity: revealProgress }}>
        <Img src={src} style={imgStyle} />
      </div>
    );
  }

  if (revealType === "zoom") {
    const scale = 0.5 + revealProgress * 0.5;
    return (
      <div style={{ ...containerStyle, opacity: revealProgress, transform: `scale(${scale})` }}>
        <Img src={src} style={imgStyle} />
      </div>
    );
  }

  if (revealType === "iris") {
    const clipSize = revealProgress * 150; // percentage
    return (
      <div
        style={{
          ...containerStyle,
          clipPath: `circle(${clipSize}% at center)`,
        }}
      >
        <Img src={src} style={imgStyle} />
      </div>
    );
  }

  // Wipe reveal — clip-path slides to reveal image
  const getClipPath = () => {
    const p = revealProgress * 100;
    switch (wipeDirection) {
      case "left":
        return `inset(0 ${100 - p}% 0 0)`;
      case "right":
        return `inset(0 0 0 ${100 - p}%)`;
      case "up":
        return `inset(0 0 ${100 - p}% 0)`;
      case "down":
        return `inset(${100 - p}% 0 0 0)`;
      default:
        return `inset(0 ${100 - p}% 0 0)`;
    }
  };

  return (
    <div style={{ ...containerStyle, clipPath: getClipPath() }}>
      <Img src={src} style={imgStyle} />
    </div>
  );
};
