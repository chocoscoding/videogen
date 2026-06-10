/**
 * GridBackground
 *
 * DESCRIPTION:
 * Renders an animated perspective grid or flat grid pattern — the "tech/finance"
 * aesthetic. The grid can scroll, pulse, or remain static. Supports both
 * flat 2D grids and a vanishing-point perspective grid.
 *
 * VISUAL CUE:
 * Glowing grid lines on a dark background — instantly communicates "data", "tech",
 * "finance", or "future". Seen in crypto, AI, and business content reels.
 * The perspective variant creates a sense of forward motion.
 *
 * USE CASES:
 * - Tech/AI/crypto content backgrounds
 * - Data visualization scenes
 * - Business/finance reels
 * - Futuristic intro sequences
 *
 * PROPS:
 * @param {string} [lineColor="rgba(0,245,255,0.2)"] - Grid line color
 * @param {string} [bgColor="#050510"] - Background color
 * @param {number} [cellSize=80] - Size of each grid cell in px
 * @param {boolean} [perspective=false] - Use perspective/vanishing-point grid
 * @param {number} [scrollSpeed=1] - How fast the grid scrolls (px per frame)
 * @param {boolean} [glow=true] - Add glow to grid lines
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const GridBackground = ({
  lineColor = "rgba(0,245,255,0.2)",
  bgColor = "#050510",
  cellSize = 80,
  perspective = false,
  scrollSpeed = 1,
  glow = true,
}) => {
  const frame = useCurrentFrame();
  const { width, height } = useVideoConfig();
  const offset = (frame * scrollSpeed) % cellSize;

  const cols = Math.ceil(width / cellSize) + 2;
  const rows = Math.ceil(height / cellSize) + 2;

  return (
    <div style={{ position: "absolute", inset: 0, backgroundColor: bgColor, overflow: "hidden" }}>
      <svg
        width={width}
        height={height}
        style={{
          position: "absolute",
          inset: 0,
          transform: perspective ? "perspective(600px) rotateX(30deg) scaleY(1.5)" : undefined,
          transformOrigin: "50% 100%",
        }}
      >
        {glow && (
          <defs>
            <filter id="grid-glow">
              <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
        )}
        <g filter={glow ? "url(#grid-glow)" : undefined} stroke={lineColor} strokeWidth="1" fill="none">
          {/* Vertical lines */}
          {Array.from({ length: cols }, (_, i) => (
            <line
              key={`v${i}`}
              x1={(i - 1) * cellSize - offset}
              y1={0}
              x2={(i - 1) * cellSize - offset}
              y2={height}
            />
          ))}
          {/* Horizontal lines */}
          {Array.from({ length: rows }, (_, i) => (
            <line
              key={`h${i}`}
              x1={0}
              y1={(i - 1) * cellSize + offset}
              x2={width}
              y2={(i - 1) * cellSize + offset}
            />
          ))}
        </g>
      </svg>
    </div>
  );
};
