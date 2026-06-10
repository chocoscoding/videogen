/**
 * ScanLines
 *
 * DESCRIPTION:
 * Overlays horizontal scan lines across the entire frame — the classic CRT/VHS
 * aesthetic. Lines can be static or slowly scroll downward. Creates a retro,
 * lo-fi, or "surveillance camera" look.
 *
 * VISUAL CUE:
 * Thin horizontal lines evenly spaced across the frame, like a CRT monitor or
 * VHS tape. Semi-transparent so the content shows through. Can be combined with
 * GlitchText for a full retro/cyberpunk aesthetic.
 *
 * USE CASES:
 * - Retro/VHS aesthetic content
 * - "Surveillance footage" style scenes
 * - Cyberpunk/hacker aesthetic
 * - Nostalgia-themed content
 * - Gaming content (retro game aesthetic)
 *
 * PROPS:
 * @param {number} [lineHeight=4] - Height of each scan line in px
 * @param {number} [lineGap=4] - Gap between scan lines in px
 * @param {string} [color="rgba(0,0,0,0.3)"] - Scan line color
 * @param {boolean} [scroll=false] - Slowly scroll lines downward
 * @param {number} [scrollSpeed=0.5] - Scroll speed in px per frame
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const ScanLines = ({
  lineHeight = 4,
  lineGap = 4,
  color = "rgba(0,0,0,0.3)",
  scroll = false,
  scrollSpeed = 0.5,
}) => {
  const frame = useCurrentFrame();
  const { height } = useVideoConfig();
  const period = lineHeight + lineGap;
  const offset = scroll ? (frame * scrollSpeed) % period : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        backgroundImage: `repeating-linear-gradient(
          to bottom,
          transparent 0px,
          transparent ${lineGap}px,
          ${color} ${lineGap}px,
          ${color} ${period}px
        )`,
        backgroundPosition: `0 ${offset}px`,
      }}
    />
  );
};
