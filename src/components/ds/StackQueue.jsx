/**
 * StackQueue — Animated Stack and Queue Visualizations
 *
 * DESCRIPTION:
 * Two components in one file:
 *
 * StackVisualizer: Renders a vertical stack of elements. Push animates a new
 * element sliding in from the top. Pop animates the top element flying out
 * upward. The "TOP" pointer always points to the topmost element.
 *
 * QueueVisualizer: Renders a horizontal queue. Enqueue animates an element
 * sliding in from the right. Dequeue animates the front element sliding out
 * to the left. "FRONT" and "REAR" pointers are shown.
 *
 * VISUAL CUE:
 * Stack: Vertical tower of colored blocks. New blocks drop in from above.
 * Popped blocks fly upward and fade out. A glowing "TOP" label tracks the top.
 * Queue: Horizontal row of blocks. Elements enter from the right, exit left.
 * "FRONT" and "REAR" labels with arrows mark the ends.
 *
 * USE CASES:
 * - Call stack explanation (function calls pushing/popping)
 * - Undo/redo stack
 * - BFS queue traversal
 * - Event loop / task queue explanation
 * - Balanced parentheses algorithm
 *
 * ─── StackVisualizer Props ───────────────────────────────────────────────────
 * @param {Array<{value: string|number, color?: string}>} elements - Stack items (bottom to top)
 * @param {number} [visibleCount=Infinity] - How many elements are currently visible
 * @param {boolean} [isPushing=false] - Animate a push (new element entering)
 * @param {boolean} [isPopping=false] - Animate a pop (top element leaving)
 * @param {number} [pushPopFrame=0] - Frame when push/pop animation starts
 * @param {number} [pushPopDuration=25] - Frames for push/pop animation
 * @param {{value: string|number, color?: string}|null} [pushingElement=null] - Element being pushed
 * @param {string} [accentColor="#00D4FF"] - Highlight color
 * @param {string} [cellColor="#1E2A3A"] - Default cell background
 * @param {number} [cellWidth=120] - Width of each stack cell
 * @param {number} [cellHeight=56] - Height of each stack cell
 * @param {number} [delay=0] - Frame delay before stack appears
 * @param {number} [staggerFrames=8] - Frames between each cell appearing
 * @param {number} [scale=1] - Scale factor
 * @param {string} [title="Stack"] - Title label
 *
 * ─── QueueVisualizer Props ───────────────────────────────────────────────────
 * @param {Array<{value: string|number, color?: string}>} elements - Queue items (front to rear)
 * @param {number} [visibleCount=Infinity] - How many elements are currently visible
 * @param {boolean} [isEnqueuing=false] - Animate enqueue
 * @param {boolean} [isDequeuing=false] - Animate dequeue
 * @param {number} [enqDeqFrame=0] - Frame when animation starts
 * @param {number} [enqDeqDuration=25] - Frames for animation
 * @param {{value: string|number, color?: string}|null} [enqueuingElement=null] - Element being enqueued
 * @param {string} [accentColor="#00D4FF"] - Highlight color
 * @param {string} [cellColor="#1E2A3A"] - Default cell background
 * @param {number} [cellWidth=80] - Width of each queue cell
 * @param {number} [cellHeight=60] - Height of each queue cell
 * @param {number} [delay=0] - Frame delay
 * @param {number} [staggerFrames=8] - Frames between cells
 * @param {number} [scale=1] - Scale factor
 * @param {string} [title="Queue"] - Title label
 */

import { useCurrentFrame } from "remotion";

// ─── Stack Visualizer ─────────────────────────────────────────────────────────

export const StackVisualizer = ({
  elements = [
    { value: "main()" },
    { value: "foo()" },
    { value: "bar()" },
    { value: "baz()" },
  ],
  visibleCount = Infinity,
  isPushing = false,
  isPopping = false,
  pushPopFrame = 0,
  pushPopDuration = 25,
  pushingElement = null,
  accentColor = "#00D4FF",
  cellColor = "#1E2A3A",
  cellWidth = 140,
  cellHeight = 56,
  delay = 0,
  staggerFrames = 8,
  scale = 1,
  title = "Call Stack",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const visible = elements.slice(0, Math.min(elements.length, visibleCount));
  const totalHeight = visible.length * (cellHeight + 4) + 80;

  // Push/pop animation progress
  const animProgress = Math.min(1, Math.max(0, (f - pushPopFrame) / pushPopDuration));
  const animEased = 1 - (1 - animProgress) ** 3;

  // Popping element flies up
  const popY = isPopping ? -animEased * (cellHeight + 40) : 0;
  const popOpacity = isPopping ? 1 - animEased : 1;

  // Pushing element slides down from above
  const pushY = isPushing ? (1 - animEased) * -(cellHeight + 20) : 0;
  const pushOpacity = isPushing ? animEased : 0;

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "bottom center", display: "inline-block" }}>
      {/* Title */}
      <div style={{
        fontFamily: "'Fira Code', monospace",
        fontSize: 14,
        color: accentColor,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 8,
        opacity: Math.min(1, f / 10),
        letterSpacing: 1,
      }}>
        {title}
      </div>

      <div style={{ position: "relative", width: cellWidth + 60 }}>
        {/* Stack container outline */}
        <div style={{
          position: "absolute",
          left: 30,
          top: 0,
          width: cellWidth,
          height: totalHeight - 40,
          border: "1.5px solid rgba(255,255,255,0.1)",
          borderTop: "none",
          borderRadius: "0 0 8px 8px",
          pointerEvents: "none",
        }} />

        {/* Pushing element (entering from top) */}
        {isPushing && pushingElement && (
          <div style={{
            position: "absolute",
            left: 30,
            top: 0,
            width: cellWidth,
            transform: `translateY(${pushY}px)`,
            opacity: pushOpacity,
            zIndex: 10,
          }}>
            <StackCell
              value={pushingElement.value}
              color={pushingElement.color}
              cellColor={`${accentColor}33`}
              borderColor={accentColor}
              textColor={accentColor}
              cellWidth={cellWidth}
              cellHeight={cellHeight}
              isTop={true}
              accentColor={accentColor}
              appear={1}
            />
          </div>
        )}

        {/* Stack elements (rendered bottom to top, displayed top to bottom) */}
        {[...visible].reverse().map((el, ri) => {
          const i = visible.length - 1 - ri; // original index
          const isTop = i === visible.length - 1;
          const isBottom = i === 0;

          const cellRevealFrame = i * staggerFrames;
          const cellF = Math.max(0, f - cellRevealFrame);
          const appear = Math.min(1, cellF / 10);

          // Pop animation on top element
          const topStyle = isTop && isPopping
            ? { transform: `translateY(${popY}px)`, opacity: popOpacity }
            : {};

          return (
            <div
              key={i}
              style={{
                position: "relative",
                left: 30,
                marginBottom: 4,
                ...topStyle,
              }}
            >
              <StackCell
                value={el.value}
                color={el.color}
                cellColor={cellColor}
                borderColor={isTop ? accentColor : "rgba(255,255,255,0.15)"}
                textColor={isTop ? accentColor : "#FFFFFF"}
                cellWidth={cellWidth}
                cellHeight={cellHeight}
                isTop={isTop}
                isBottom={isBottom}
                accentColor={accentColor}
                appear={appear}
              />
              {/* TOP label */}
              {isTop && (
                <div style={{
                  position: "absolute",
                  right: -52,
                  top: "50%",
                  transform: "translateY(-50%)",
                  display: "flex",
                  alignItems: "center",
                  gap: 4,
                  opacity: appear,
                }}>
                  <div style={{
                    width: 20,
                    height: 1.5,
                    backgroundColor: accentColor,
                  }} />
                  <span style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: 11,
                    color: accentColor,
                    fontWeight: "700",
                    filter: `drop-shadow(0 0 4px ${accentColor})`,
                  }}>TOP</span>
                </div>
              )}
            </div>
          );
        })}

        {/* Bottom base */}
        <div style={{
          marginLeft: 30,
          width: cellWidth,
          height: 6,
          backgroundColor: "rgba(255,255,255,0.1)",
          borderRadius: "0 0 6px 6px",
          opacity: Math.min(1, f / 15),
        }} />
      </div>
    </div>
  );
};

// Internal cell component for stack
const StackCell = ({ value, cellColor, borderColor, textColor, cellWidth, cellHeight, isTop, accentColor, appear }) => (
  <div style={{
    width: cellWidth,
    height: cellHeight,
    backgroundColor: cellColor,
    border: `2px solid ${borderColor}`,
    borderRadius: 6,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Fira Code', monospace",
    fontSize: 16,
    fontWeight: "700",
    color: textColor,
    boxShadow: isTop ? `0 0 16px ${accentColor}55` : "none",
    opacity: appear,
    transform: `translateY(${(1 - appear) * -10}px)`,
  }}>
    {value}
  </div>
);

// ─── Queue Visualizer ─────────────────────────────────────────────────────────

export const QueueVisualizer = ({
  elements = [
    { value: "A" }, { value: "B" }, { value: "C" }, { value: "D" },
  ],
  visibleCount = Infinity,
  isEnqueuing = false,
  isDequeuing = false,
  enqDeqFrame = 0,
  enqDeqDuration = 25,
  enqueuingElement = null,
  accentColor = "#00D4FF",
  cellColor = "#1E2A3A",
  cellWidth = 80,
  cellHeight = 64,
  delay = 0,
  staggerFrames = 8,
  scale = 1,
  title = "Queue",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const visible = elements.slice(0, Math.min(elements.length, visibleCount));
  const cellGap = 4;
  const totalWidth = visible.length * (cellWidth + cellGap) + 120;

  const animProgress = Math.min(1, Math.max(0, (f - enqDeqFrame) / enqDeqDuration));
  const animEased = 1 - (1 - animProgress) ** 3;

  // Dequeue: front element slides left and fades
  const deqX = isDequeuing ? -animEased * (cellWidth + 40) : 0;
  const deqOpacity = isDequeuing ? 1 - animEased : 1;

  // Enqueue: new element slides in from right
  const enqX = isEnqueuing ? (1 - animEased) * (cellWidth + 40) : 0;
  const enqOpacity = isEnqueuing ? animEased : 0;

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "center center", display: "inline-block" }}>
      {/* Title */}
      <div style={{
        fontFamily: "'Fira Code', monospace",
        fontSize: 14,
        color: accentColor,
        fontWeight: "700",
        textAlign: "center",
        marginBottom: 8,
        opacity: Math.min(1, f / 10),
        letterSpacing: 1,
      }}>
        {title}
      </div>

      <div style={{ position: "relative", display: "flex", alignItems: "center", gap: 0 }}>
        {/* FRONT label */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginRight: 8,
          opacity: Math.min(1, f / 15),
        }}>
          <span style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: 11,
            color: "#00CC66",
            fontWeight: "700",
          }}>FRONT</span>
          <span style={{ color: "#00CC66", fontSize: 16 }}>→</span>
        </div>

        {/* Queue container */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: cellGap,
          border: "1.5px solid rgba(255,255,255,0.1)",
          borderRadius: 8,
          padding: "8px 10px",
          position: "relative",
          overflow: "visible",
        }}>
          {visible.map((el, i) => {
            const isFront = i === 0;
            const isRear = i === visible.length - 1;

            const cellRevealFrame = i * staggerFrames;
            const cellF = Math.max(0, f - cellRevealFrame);
            const appear = Math.min(1, cellF / 10);

            const frontStyle = isFront && isDequeuing
              ? { transform: `translateX(${deqX}px)`, opacity: deqOpacity }
              : {};

            return (
              <div
                key={i}
                style={{
                  width: cellWidth,
                  height: cellHeight,
                  backgroundColor: isFront ? `${accentColor}22` : el.color || cellColor,
                  border: `2px solid ${isFront ? "#00CC66" : isRear ? accentColor : "rgba(255,255,255,0.15)"}`,
                  borderRadius: 6,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Fira Code', monospace",
                  fontSize: 20,
                  fontWeight: "700",
                  color: isFront ? "#00CC66" : isRear ? accentColor : "#FFFFFF",
                  boxShadow: isFront
                    ? "0 0 12px #00CC6655"
                    : isRear
                    ? `0 0 12px ${accentColor}55`
                    : "none",
                  opacity: appear,
                  transform: `translateY(${(1 - appear) * 10}px)`,
                  flexShrink: 0,
                  ...frontStyle,
                }}
              >
                {el.value}
              </div>
            );
          })}

          {/* Enqueuing element entering from right */}
          {isEnqueuing && enqueuingElement && (
            <div style={{
              width: cellWidth,
              height: cellHeight,
              backgroundColor: `${accentColor}33`,
              border: `2px solid ${accentColor}`,
              borderRadius: 6,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontFamily: "'Fira Code', monospace",
              fontSize: 20,
              fontWeight: "700",
              color: accentColor,
              transform: `translateX(${enqX}px)`,
              opacity: enqOpacity,
              flexShrink: 0,
              filter: `drop-shadow(0 0 8px ${accentColor})`,
            }}>
              {enqueuingElement.value}
            </div>
          )}
        </div>

        {/* REAR label */}
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          marginLeft: 8,
          opacity: Math.min(1, f / 15),
        }}>
          <span style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: 11,
            color: accentColor,
            fontWeight: "700",
          }}>REAR</span>
          <span style={{ color: accentColor, fontSize: 16 }}>←</span>
        </div>
      </div>
    </div>
  );
};
