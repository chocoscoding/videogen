/**
 * CodeHighlight
 *
 * DESCRIPTION:
 * Renders syntax-highlighted code lines inside the VS Code window editor area.
 * Lines appear one-by-one with a typewriter/fade-in effect. Use this when you
 * want to animate code appearing without a real screen recording.
 *
 * VISUAL CUE:
 * Lines of code appear sequentially, each fading/sliding in from the left.
 * A blinking cursor sits at the end of the last visible line.
 * Looks like someone is live-coding in VS Code.
 *
 * PROPS:
 * @param {Array<{code: string, color?: string, indent?: number}>} lines - Code lines
 * @param {number} [staggerFrames=8] - Frames between each line appearing
 * @param {number} [delay=0] - Frame delay before first line
 * @param {boolean} [showCursor=true] - Show blinking cursor
 * @param {string} [fontFamily="'Fira Code', 'Cascadia Code', 'Consolas', monospace"]
 * @param {number} [fontSize=14] - Font size in px
 * @param {number} [lineHeight=22] - Line height in px
 * @param {string} [defaultColor="#D4D4D4"] - Default text color (VS Code default)
 */

import { useCurrentFrame } from "remotion";

const SYNTAX_COLORS = {
  keyword: "#569CD6",    // blue — const, let, function, return, import
  string: "#CE9178",     // orange — "strings"
  comment: "#6A9955",    // green — // comments
  type: "#4EC9B0",       // teal — TypeScript types
  number: "#B5CEA8",     // light green — numbers
  function: "#DCDCAA",   // yellow — function names
  variable: "#9CDCFE",   // light blue — variables
  operator: "#D4D4D4",   // white — operators
  bracket: "#FFD700",    // gold — brackets
  decorator: "#C586C0",  // purple — decorators
  default: "#D4D4D4",    // default white
};

export const CodeHighlight = ({
  lines = [
    { code: "import { useState } from 'react';", color: SYNTAX_COLORS.keyword },
    { code: "" },
    { code: "const App = () => {", color: SYNTAX_COLORS.default },
    { code: "  const [count, setCount] = useState(0);", color: SYNTAX_COLORS.variable, indent: 0 },
    { code: "  return <div>{count}</div>;", color: SYNTAX_COLORS.default },
    { code: "};", color: SYNTAX_COLORS.default },
  ],
  staggerFrames = 8,
  delay = 0,
  showCursor = true,
  fontFamily = "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
  fontSize = 14,
  lineHeight = 22,
  defaultColor = "#D4D4D4",
}) => {
  const frame = useCurrentFrame();

  // Blinking cursor
  const cursorVisible = Math.floor(frame / 15) % 2 === 0;

  return (
    <div
      style={{
        padding: "12px 0",
        fontFamily,
        fontSize,
        lineHeight: `${lineHeight}px`,
        display: "flex",
        flexDirection: "column",
        gap: 0,
      }}
    >
      {lines.map((line, i) => {
        const lineDelay = delay + i * staggerFrames;
        const f = Math.max(0, frame - lineDelay);
        const progress = Math.min(1, f / 10);
        const isLastVisible = i === Math.min(
          lines.length - 1,
          Math.floor(Math.max(0, frame - delay) / staggerFrames)
        );

        if (progress === 0) return null;

        return (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              opacity: progress,
              transform: `translateX(${(1 - progress) * -8}px)`,
              minHeight: lineHeight,
            }}
          >
            <span
              style={{
                color: line.color || defaultColor,
                whiteSpace: "pre",
              }}
            >
              {line.code}
            </span>
            {/* Blinking cursor on last visible line */}
            {showCursor && isLastVisible && (
              <span
                style={{
                  display: "inline-block",
                  width: 2,
                  height: fontSize * 1.2,
                  backgroundColor: "#AEAFAD",
                  marginLeft: 1,
                  opacity: cursorVisible ? 1 : 0,
                  verticalAlign: "middle",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

// Export syntax colors for use in compositions
export { SYNTAX_COLORS };
