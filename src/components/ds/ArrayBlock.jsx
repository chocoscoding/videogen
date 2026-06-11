/**
 * ArrayBlock — Animated Array Visualization
 *
 * DESCRIPTION:
 * Renders an array as a row of labeled cells. Supports animated element
 * movement (swap, shift, insert), highlight pulses, and pointer arrows
 * beneath cells. Perfect for explaining sorting algorithms, array indexing,
 * insertion, deletion, and traversal.
 *
 * VISUAL CUE:
 * Colored rectangular cells with index labels below. A moving element
 * slides smoothly from one position to another. Highlighted cells glow
 * in the accent color. Pointer arrows (▲) mark the current index.
 *
 * USE CASES:
 * - Insertion sort, bubble sort, selection sort visualization
 * - Array traversal with a moving pointer
 * - Showing element swap between two positions
 * - Explaining indexOf, splice, push, pop
 *
 * PROPS:
 * @param {Array<{value: string|number, color?: string}>} elements - Array items
 * @param {number[]} [highlightIndices=[]] - Indices to highlight (glow accent)
 * @param {number|null} [pointerIndex=null] - Index to show pointer arrow beneath
 * @param {number|null} [movingFrom=null] - Source index of moving element
 * @param {number|null} [movingTo=null] - Destination index of moving element
 * @param {number} [moveStartFrame=0] - Frame when movement animation begins
 * @param {number} [moveDuration=30] - Frames for the move animation
 * @param {number} [cellSize=80] - Width/height of each cell in px
 * @param {number} [cellGap=8] - Gap between cells in px
 * @param {string} [accentColor="#00D4FF"] - Highlight/accent color
 * @param {string} [cellColor="#1E2A3A"] - Default cell background
 * @param {string} [textColor="#FFFFFF"] - Cell text color
 * @param {number} [fontSize=28] - Font size inside cells
 * @param {boolean} [showIndices=true] - Show index labels below cells
 * @param {number} [delay=0] - Frame delay before cells appear
 * @param {number} [staggerFrames=5] - Frames between each cell appearing
 * @param {number} [scale=1] - Scale factor for the entire component
 * @param {string[]} [labels=[]] - Optional custom labels below cells (overrides indices)
 * @param {number[]} [compareIndices=[]] - Indices being compared (orange highlight)
 * @param {number[]} [sortedIndices=[]] - Indices already sorted (green highlight)
 */

import { useCurrentFrame, interpolate, spring } from "remotion";

export const ArrayBlock = ({
  elements = [
    { value: 5 }, { value: 2 }, { value: 8 }, { value: 1 }, { value: 9 }, { value: 3 },
  ],
  highlightIndices = [],
  pointerIndex = null,
  movingFrom = null,
  movingTo = null,
  moveStartFrame = 0,
  moveDuration = 30,
  cellSize = 80,
  cellGap = 8,
  accentColor = "#00D4FF",
  cellColor = "#1E2A3A",
  textColor = "#FFFFFF",
  fontSize = 28,
  showIndices = true,
  delay = 0,
  staggerFrames = 5,
  scale = 1,
  labels = [],
  compareIndices = [],
  sortedIndices = [],
}) => {
  const frame = useCurrentFrame();

  const totalWidth = elements.length * cellSize + (elements.length - 1) * cellGap;

  // Movement animation progress (0 → 1)
  const moveProgress = movingFrom !== null && movingTo !== null
    ? Math.min(1, Math.max(0, (frame - moveStartFrame) / moveDuration))
    : 0;

  // Eased movement (ease-in-out cubic)
  const eased = moveProgress < 0.5
    ? 4 * moveProgress ** 3
    : 1 - (-2 * moveProgress + 2) ** 3 / 2;

  const getMovingOffset = (index) => {
    if (movingFrom === null || movingTo === null) return { x: 0, y: 0 };
    const fromX = movingFrom * (cellSize + cellGap);
    const toX = movingTo * (cellSize + cellGap);
    const arcY = -Math.sin(eased * Math.PI) * cellSize * 1.2; // arc upward

    if (index === movingFrom) {
      return {
        x: (toX - fromX) * eased,
        y: arcY,
      };
    }
    return { x: 0, y: 0 };
  };

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "center center", display: "inline-block" }}>
      <div style={{ position: "relative", width: totalWidth, height: cellSize + (showIndices ? 36 : 0) + 20 }}>
        {elements.map((el, i) => {
          const cellDelay = delay + i * staggerFrames;
          const f = Math.max(0, frame - cellDelay);
          const appear = Math.min(1, f / 12);

          const isHighlighted = highlightIndices.includes(i);
          const isCompare = compareIndices.includes(i);
          const isSorted = sortedIndices.includes(i);
          const isMoving = movingFrom === i;

          const { x: moveX, y: moveY } = getMovingOffset(i);

          let bgColor = el.color || cellColor;
          if (isSorted) bgColor = "#1A4A2A";
          if (isCompare) bgColor = "#3A2A0A";
          if (isHighlighted) bgColor = `${accentColor}33`;

          let borderColor = "#2A3A4A";
          if (isSorted) borderColor = "#00CC66";
          if (isCompare) borderColor = "#FF8C00";
          if (isHighlighted) borderColor = accentColor;
          if (isMoving && moveProgress > 0 && moveProgress < 1) borderColor = "#FFD700";

          const glowShadow = isHighlighted
            ? `0 0 16px ${accentColor}88, 0 0 32px ${accentColor}44`
            : isSorted
            ? "0 0 12px #00CC6688"
            : isCompare
            ? "0 0 12px #FF8C0088"
            : "none";

          const x = i * (cellSize + cellGap);

          return (
            <div key={i} style={{ position: "absolute", left: x, top: 0 }}>
              {/* Cell */}
              <div
                style={{
                  width: cellSize,
                  height: cellSize,
                  backgroundColor: bgColor,
                  border: `2px solid ${borderColor}`,
                  borderRadius: 8,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Fira Code', 'Cascadia Code', monospace",
                  fontSize,
                  fontWeight: "700",
                  color: isHighlighted ? accentColor : isSorted ? "#00CC66" : isCompare ? "#FF8C00" : textColor,
                  boxShadow: glowShadow,
                  opacity: appear,
                  transform: `
                    translateX(${moveX}px)
                    translateY(${(1 - appear) * 20 + moveY}px)
                    scale(${0.7 + appear * 0.3})
                  `,
                  transition: "background-color 0.1s, border-color 0.1s",
                  zIndex: isMoving ? 10 : 1,
                  position: "relative",
                }}
              >
                {el.value}
              </div>

              {/* Index label */}
              {showIndices && (
                <div
                  style={{
                    width: cellSize,
                    textAlign: "center",
                    marginTop: 6,
                    fontFamily: "'Fira Code', monospace",
                    fontSize: 14,
                    color: "rgba(255,255,255,0.4)",
                    opacity: appear,
                  }}
                >
                  {labels[i] !== undefined ? labels[i] : i}
                </div>
              )}

              {/* Pointer arrow */}
              {pointerIndex === i && (
                <div
                  style={{
                    position: "absolute",
                    bottom: showIndices ? -28 : -24,
                    left: "50%",
                    transform: "translateX(-50%)",
                    fontSize: 20,
                    color: accentColor,
                    filter: `drop-shadow(0 0 6px ${accentColor})`,
                    animation: "none",
                  }}
                >
                  ▲
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * ArrayPointer — A labeled pointer arrow that can move between array positions
 *
 * PROPS:
 * @param {number} index - Current index position
 * @param {number} prevIndex - Previous index (for animation)
 * @param {number} cellSize - Must match ArrayBlock cellSize
 * @param {number} cellGap - Must match ArrayBlock cellGap
 * @param {string} [label="i"] - Pointer label
 * @param {string} [color="#FFD700"] - Pointer color
 * @param {number} [animDuration=15] - Frames for pointer movement
 */
export const ArrayPointer = ({
  index = 0,
  prevIndex = 0,
  cellSize = 80,
  cellGap = 8,
  label = "i",
  color = "#FFD700",
  animDuration = 15,
}) => {
  const frame = useCurrentFrame();
  const progress = Math.min(1, frame / animDuration);
  const eased = 1 - (1 - progress) ** 3;

  const fromX = prevIndex * (cellSize + cellGap) + cellSize / 2;
  const toX = index * (cellSize + cellGap) + cellSize / 2;
  const currentX = fromX + (toX - fromX) * eased;

  return (
    <div style={{ position: "relative", height: 40 }}>
      <div
        style={{
          position: "absolute",
          left: currentX,
          transform: "translateX(-50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          color,
          fontFamily: "'Fira Code', monospace",
          fontSize: 14,
          fontWeight: "700",
          filter: `drop-shadow(0 0 6px ${color})`,
        }}
      >
        <span style={{ fontSize: 20 }}>▲</span>
        <span>{label}</span>
      </div>
    </div>
  );
};
