/**
 * EmojiRain
 *
 * DESCRIPTION:
 * Rains emoji characters from the top of the frame — like confetti but with
 * emoji. Each emoji has a unique size, speed, rotation, and drift. Creates a
 * fun, playful, social-media-native feel. Extremely effective for engagement
 * and reaction content. The emoji selection defines the mood entirely.
 *
 * VISUAL CUE:
 * Emoji characters of varying sizes falling from the top of the frame, rotating
 * as they fall. The density and speed can be adjusted from a gentle shower to
 * a heavy downpour. Seen in celebration reels, reaction content, and any
 * content targeting younger audiences.
 *
 * USE CASES:
 * - Celebration / achievement reels (🎉🎊🏆)
 * - Love/appreciation content (❤️💕✨)
 * - Money/success content (💰💸🤑)
 * - Fire/hype content (🔥⚡💥)
 * - Reaction content matching the video's emotion
 *
 * PROPS:
 * @param {string[]} [emojis=["🎉","⭐","✨"]] - Array of emoji to rain
 * @param {number} [count=30] - Number of emoji particles
 * @param {number} [startFrame=0] - Frame when rain starts
 * @param {number} [gravity=3] - Fall speed (px per frame)
 * @param {number} [spread=1] - Horizontal drift spread factor
 * @param {number} [minSize=40] - Minimum emoji font size in px
 * @param {number} [maxSize=80] - Maximum emoji font size in px
 * @param {number} [opacity=1] - Overall opacity
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

const seededRandom = (seed) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

export const EmojiRain = ({
  emojis = ["🎉", "⭐", "✨", "🏆", "💫"],
  count = 30,
  startFrame = 0,
  gravity = 3,
  spread = 1,
  minSize = 40,
  maxSize = 80,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const f = Math.max(0, frame - startFrame);

  const particles = Array.from({ length: count }, (_, i) => {
    const x = seededRandom(i * 7) * width;
    const startY = -60 - seededRandom(i * 11) * 300;
    const fallSpeed = gravity * (0.5 + seededRandom(i * 13) * 1.5);
    const rotation = seededRandom(i * 17) * 360 + f * (seededRandom(i * 19) * 4 - 2);
    const size = minSize + seededRandom(i * 23) * (maxSize - minSize);
    const emoji = emojis[Math.floor(seededRandom(i * 31) * emojis.length)];
    const driftX = Math.sin(f * 0.04 + seededRandom(i * 37) * Math.PI * 2) * 40 * spread;

    const y = startY + f * fallSpeed;

    return { x: x + driftX, y, rotation, size, emoji };
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        pointerEvents: "none",
        opacity,
      }}
    >
      {particles
        .filter((p) => p.y < height + 100)
        .map((p, i) => (
          <span
            key={i}
            style={{
              position: "absolute",
              left: p.x,
              top: p.y,
              fontSize: p.size,
              transform: `rotate(${p.rotation}deg)`,
              lineHeight: 1,
              userSelect: "none",
            }}
          >
            {p.emoji}
          </span>
        ))}
    </div>
  );
};
