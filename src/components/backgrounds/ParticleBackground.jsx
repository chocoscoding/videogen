/**
 * ParticleBackground
 *
 * DESCRIPTION:
 * Renders animated floating particles (dots, stars, or sparks) that drift upward
 * or in random directions. Each particle is deterministically positioned using
 * a seeded pattern so renders are consistent frame-to-frame.
 *
 * VISUAL CUE:
 * Glowing dots or sparkles floating across a dark background — the "premium" look
 * seen in luxury brand reels, crypto/finance content, and motivational videos.
 * Creates depth and movement without distracting from the main message.
 *
 * USE CASES:
 * - Dark luxury/premium brand intros
 * - Finance or crypto content backgrounds
 * - Motivational quote scenes
 * - End cards / outro screens
 * - Any scene needing subtle ambient motion
 *
 * PROPS:
 * @param {number} [count=40] - Number of particles
 * @param {string} [color="#FFD700"] - Particle color
 * @param {number} [minSize=2] - Minimum particle size in px
 * @param {number} [maxSize=6] - Maximum particle size in px
 * @param {number} [speed=0.5] - Upward drift speed (px per frame)
 * @param {boolean} [glow=true] - Whether particles have a glow effect
 * @param {string} [bgColor="#0A0A0A"] - Background color behind particles
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

const seededRandom = (seed) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

export const ParticleBackground = ({
  count = 40,
  color = "#FFD700",
  minSize = 2,
  maxSize = 6,
  speed = 0.5,
  glow = true,
  bgColor = "#0A0A0A",
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();

  const particles = Array.from({ length: count }, (_, i) => {
    const x = seededRandom(i * 3) * width;
    const baseY = seededRandom(i * 3 + 1) * height;
    const size = minSize + seededRandom(i * 3 + 2) * (maxSize - minSize);
    const opacity = 0.3 + seededRandom(i * 5) * 0.7;
    const drift = seededRandom(i * 7) * 0.5 - 0.25; // horizontal drift
    const phaseOffset = seededRandom(i * 11) * 100;

    // Wrap vertically
    const y = ((baseY - (frame + phaseOffset) * speed) % height + height) % height;
    const xPos = x + Math.sin((frame + phaseOffset) * 0.02) * drift * 20;

    return { x: xPos, y, size, opacity };
  });

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: bgColor, overflow: "hidden" }}>
      <svg width={width} height={height} style={{ position: "absolute", inset: 0 }}>
        {glow && (
          <defs>
            <filter id="particle-glow">
              <feGaussianBlur stdDeviation="2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        )}
        {particles.map((p, i) => (
          <circle
            key={i}
            cx={p.x}
            cy={p.y}
            r={p.size / 2}
            fill={color}
            opacity={p.opacity}
            filter={glow ? "url(#particle-glow)" : undefined}
          />
        ))}
      </svg>
    </div>
  );
};
