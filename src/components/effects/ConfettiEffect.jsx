/**
 * ConfettiEffect
 *
 * DESCRIPTION:
 * Rains colorful confetti pieces from the top of the frame. Each piece has
 * a unique color, size, rotation, and fall speed — all deterministically
 * calculated so renders are consistent. Triggered at a specific frame.
 *
 * VISUAL CUE:
 * Colorful rectangular confetti pieces falling from the top of the frame,
 * rotating as they fall. Creates a celebratory, achievement-unlocked feeling.
 * Seen in "results reveal", "milestone reached", and celebration reels.
 *
 * USE CASES:
 * - Celebrating a milestone or achievement
 * - "Results reveal" moments
 * - Product launch announcements
 * - "Congratulations" scenes
 * - New Year / birthday content
 *
 * PROPS:
 * @param {number} [count=60] - Number of confetti pieces
 * @param {string[]} [colors] - Array of confetti colors
 * @param {number} [startFrame=0] - Frame when confetti starts falling
 * @param {number} [gravity=4] - Fall speed (px per frame)
 * @param {number} [spread=1] - Horizontal spread factor
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

const seededRandom = (seed) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

const DEFAULT_COLORS = [
  "#FFD700", "#FF6B35", "#FF1744", "#00F5FF", "#9B59B6",
  "#00E676", "#FF4081", "#FFEB3B", "#40C4FF", "#FF6D00",
];

export const ConfettiEffect = ({
  count = 60,
  colors = DEFAULT_COLORS,
  startFrame = 0,
  gravity = 4,
  spread = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const f = Math.max(0, frame - startFrame);

  const pieces = Array.from({ length: count }, (_, i) => {
    const x = seededRandom(i * 7) * width;
    const startY = -20 - seededRandom(i * 11) * 200; // stagger start heights
    const fallSpeed = gravity * (0.5 + seededRandom(i * 13) * 1.5);
    const rotation = seededRandom(i * 17) * 360 + f * (seededRandom(i * 19) * 6 - 3);
    const w = 8 + seededRandom(i * 23) * 16;
    const h = 4 + seededRandom(i * 29) * 8;
    const color = colors[Math.floor(seededRandom(i * 31) * colors.length)];
    const driftX = Math.sin(f * 0.05 + seededRandom(i * 37) * Math.PI * 2) * 30 * spread;

    const y = startY + f * fallSpeed;

    return { x: x + driftX, y, w, h, rotation, color };
  });

  // Only render pieces that are on screen
  const visible = pieces.filter((p) => p.y < height + 50 && p.y > -50);

  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {visible.map((p, i) => (
          <rect
            key={i}
            x={p.x - p.w / 2}
            y={p.y - p.h / 2}
            width={p.w}
            height={p.h}
            fill={p.color}
            transform={`rotate(${p.rotation}, ${p.x}, ${p.y})`}
            opacity={0.9}
          />
        ))}
      </svg>
    </div>
  );
};
