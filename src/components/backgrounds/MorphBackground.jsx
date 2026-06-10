/**
 * MorphBackground
 *
 * DESCRIPTION:
 * An animated organic blob/morphing shape background. Large, soft, rounded
 * shapes slowly morph and drift across the frame — creating a fluid, living
 * background. The shapes are rendered as SVG blobs with animated border-radius
 * or SVG path morphing. Creates a modern, design-forward aesthetic.
 *
 * VISUAL CUE:
 * Large, soft, rounded blobs of color that slowly shift shape and position —
 * like lava lamp blobs or ink drops in water. The background feels alive and
 * organic without being distracting. Seen in modern SaaS, lifestyle, and
 * creative brand content. Often used with blur for a "glassmorphism" feel.
 *
 * USE CASES:
 * - Modern lifestyle/creative brand reels
 * - SaaS/tech product announcements
 * - Beauty/wellness content backgrounds
 * - Abstract art-style intros
 * - Any scene needing a modern, design-forward background
 *
 * PROPS:
 * @param {string} [bgColor="#0A0A0A"] - Base background color
 * @param {string[]} [blobColors=["#FFD700","#FF6B35","#9B59B6"]] - Blob colors
 * @param {number} [blobCount=3] - Number of blobs (max 5)
 * @param {number} [blobSize=600] - Base blob size in px
 * @param {number} [speed=0.3] - Animation speed (lower = slower)
 * @param {number} [blur=80] - Blur amount in px (creates soft glow)
 * @param {number} [opacity=0.6] - Blob opacity
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

const seededRandom = (seed) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

export const MorphBackground = ({
  bgColor = "#0A0A0A",
  blobColors = ["#FFD700", "#FF6B35", "#9B59B6"],
  blobCount = 3,
  blobSize = 600,
  speed = 0.3,
  blur = 80,
  opacity = 0.6,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const count = Math.min(blobCount, 5);

  const blobs = Array.from({ length: count }, (_, i) => {
    const color = blobColors[i % blobColors.length];

    // Each blob has its own phase offset for independent movement
    const phaseX = seededRandom(i * 7) * Math.PI * 2;
    const phaseY = seededRandom(i * 11) * Math.PI * 2;
    const phaseScale = seededRandom(i * 13) * Math.PI * 2;

    const baseX = seededRandom(i * 3) * width;
    const baseY = seededRandom(i * 5) * height;

    const t = frame * speed * 0.02;

    const x = baseX + Math.sin(t + phaseX) * (width * 0.2);
    const y = baseY + Math.cos(t + phaseY) * (height * 0.15);
    const scale = 0.8 + Math.sin(t * 0.7 + phaseScale) * 0.3;

    // Morphing border-radius (8 values for full control)
    const r = (seed) => 30 + Math.sin(t * 0.5 + seed) * 20;
    const borderRadius = `${r(1)}% ${r(2)}% ${r(3)}% ${r(4)}% / ${r(5)}% ${r(6)}% ${r(7)}% ${r(8)}%`;

    return { x, y, scale, color, borderRadius };
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bgColor,
        overflow: "hidden",
      }}
    >
      {blobs.map((blob, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            width: blobSize,
            height: blobSize,
            left: blob.x - blobSize / 2,
            top: blob.y - blobSize / 2,
            backgroundColor: blob.color,
            borderRadius: blob.borderRadius,
            transform: `scale(${blob.scale})`,
            opacity,
            filter: `blur(${blur}px)`,
            willChange: "transform",
          }}
        />
      ))}
    </div>
  );
};
