/**
 * LinkedList — Animated Singly/Doubly Linked List Visualization
 *
 * DESCRIPTION:
 * Renders a linked list as a horizontal chain of node boxes connected by
 * animated arrows. Nodes appear one-by-one with a slide-in animation.
 * Arrows draw themselves from left to right. Supports highlighting the
 * current pointer, marking nodes as visited, and showing a "null" terminator.
 * Doubly linked lists show back-arrows above the forward arrows.
 *
 * VISUAL CUE:
 * Rectangular nodes with a value box and a "next →" pointer box. Arrows
 * animate in with a stroke-dashoffset draw effect. The active pointer node
 * glows in the accent color. Null terminator shows "∅" at the end.
 *
 * USE CASES:
 * - Singly/doubly linked list traversal
 * - Insertion at head/tail/middle
 * - Deletion of a node (node fades out, arrows reconnect)
 * - Reversing a linked list
 * - Explaining .next pointer chasing
 *
 * PROPS:
 * @param {Array<{value: string|number, color?: string}>} nodes - List nodes
 * @param {boolean} [doubly=false] - Show back-pointers (doubly linked)
 * @param {number|null} [activeIndex=null] - Currently active/highlighted node
 * @param {number[]} [visitedIndices=[]] - Nodes already traversed (green)
 * @param {number[]} [deletedIndices=[]] - Nodes being deleted (fade out red)
 * @param {boolean} [showNull=true] - Show null terminator at end
 * @param {number} [nodeWidth=100] - Width of each node box
 * @param {number} [nodeHeight=60] - Height of each node box
 * @param {number} [arrowLength=50] - Length of connecting arrows
 * @param {string} [accentColor="#00D4FF"] - Active node highlight color
 * @param {string} [nodeColor="#1E2A3A"] - Default node background
 * @param {string} [textColor="#FFFFFF"] - Node text color
 * @param {number} [fontSize=22] - Font size inside nodes
 * @param {number} [delay=0] - Frame delay before list starts appearing
 * @param {number} [staggerFrames=18] - Frames between each node appearing
 * @param {number} [scale=1] - Scale factor for the entire component
 * @param {string} [headLabel="head"] - Label above first node
 * @param {string} [tailLabel="tail"] - Label above last node (if shown)
 * @param {boolean} [showTailLabel=false] - Whether to show tail label
 */

import { useCurrentFrame } from "remotion";

export const LinkedList = ({
  nodes = [
    { value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 },
  ],
  doubly = false,
  activeIndex = null,
  visitedIndices = [],
  deletedIndices = [],
  showNull = true,
  nodeWidth = 100,
  nodeHeight = 60,
  arrowLength = 50,
  accentColor = "#00D4FF",
  nodeColor = "#1E2A3A",
  textColor = "#FFFFFF",
  fontSize = 22,
  delay = 0,
  staggerFrames = 18,
  scale = 1,
  headLabel = "head",
  tailLabel = "tail",
  showTailLabel = false,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const totalWidth = nodes.length * (nodeWidth + arrowLength) + (showNull ? 60 : 0);
  const svgHeight = nodeHeight + (doubly ? 60 : 40) + 30; // extra for labels

  const nodeY = doubly ? 50 : 30; // top of node boxes

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "left center", display: "inline-block" }}>
      <svg width={totalWidth} height={svgHeight} overflow="visible">
        <defs>
          <marker id="ll-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="rgba(255,255,255,0.6)" />
          </marker>
          <marker id="ll-arrow-accent" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={accentColor} />
          </marker>
          <marker id="ll-arrow-visited" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#00CC66" />
          </marker>
          <marker id="ll-arrow-back" markerWidth="8" markerHeight="6" refX="1" refY="3" orient="auto-start-reverse">
            <polygon points="8 0, 0 3, 8 6" fill="rgba(255,255,255,0.35)" />
          </marker>
          <filter id="ll-glow">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {nodes.map((node, i) => {
          const nodeRevealFrame = i * staggerFrames;
          const nodeF = Math.max(0, f - nodeRevealFrame);
          const appear = Math.min(1, nodeF / 12);
          if (appear === 0) return null;

          const x = i * (nodeWidth + arrowLength);
          const isActive = activeIndex === i;
          const isVisited = visitedIndices.includes(i);
          const isDeleted = deletedIndices.includes(i);

          let fill = node.color || nodeColor;
          let stroke = "rgba(255,255,255,0.2)";
          let labelColor = textColor;
          let filterRef = undefined;
          let nodeOpacity = appear;

          if (isVisited) { fill = "#1A4A2A"; stroke = "#00CC66"; labelColor = "#00CC66"; }
          if (isActive) { fill = `${accentColor}22`; stroke = accentColor; labelColor = accentColor; filterRef = "url(#ll-glow)"; }
          if (isDeleted) { fill = "#4A1A1A"; stroke = "#FF4444"; labelColor = "#FF4444"; nodeOpacity = appear * 0.4; }

          // Arrow reveal: animate after node appears
          const arrowRevealFrame = nodeRevealFrame + 10;
          const arrowF = Math.max(0, f - arrowRevealFrame);
          const arrowProgress = Math.min(1, arrowF / 10);

          const arrowStartX = x + nodeWidth;
          const arrowEndX = x + nodeWidth + arrowLength - 6;
          const arrowMidX = arrowStartX + (arrowEndX - arrowStartX) * arrowProgress;
          const arrowY = nodeY + nodeHeight / 2;

          const isLastNode = i === nodes.length - 1;
          const arrowColor = isActive ? accentColor : isVisited ? "#00CC66" : "rgba(255,255,255,0.6)";
          const arrowMarkerId = isActive ? "ll-arrow-accent" : isVisited ? "ll-arrow-visited" : "ll-arrow";

          return (
            <g key={i} opacity={nodeOpacity}>
              {/* Head/Tail labels */}
              {i === 0 && (
                <text
                  x={x + nodeWidth / 2}
                  y={nodeY - 12}
                  textAnchor="middle"
                  fill={accentColor}
                  fontSize={13}
                  fontFamily="'Fira Code', monospace"
                  fontWeight="700"
                >
                  {headLabel}
                </text>
              )}
              {showTailLabel && isLastNode && (
                <text
                  x={x + nodeWidth / 2}
                  y={nodeY - 12}
                  textAnchor="middle"
                  fill="#FFD700"
                  fontSize={13}
                  fontFamily="'Fira Code', monospace"
                  fontWeight="700"
                >
                  {tailLabel}
                </text>
              )}

              {/* Node box */}
              <g filter={filterRef}>
                {/* Value section */}
                <rect
                  x={x}
                  y={nodeY}
                  width={nodeWidth * 0.65}
                  height={nodeHeight}
                  fill={fill}
                  stroke={stroke}
                  strokeWidth={2}
                  rx={6}
                  transform={`scale(1) translate(0, ${(1 - appear) * 20})`}
                />
                {/* Next pointer section */}
                <rect
                  x={x + nodeWidth * 0.65}
                  y={nodeY}
                  width={nodeWidth * 0.35}
                  height={nodeHeight}
                  fill={isActive ? `${accentColor}15` : "rgba(255,255,255,0.05)"}
                  stroke={stroke}
                  strokeWidth={2}
                  rx={6}
                />
                {/* Divider line */}
                <line
                  x1={x + nodeWidth * 0.65}
                  y1={nodeY + 4}
                  x2={x + nodeWidth * 0.65}
                  y2={nodeY + nodeHeight - 4}
                  stroke={stroke}
                  strokeWidth={1}
                />
                {/* Value text */}
                <text
                  x={x + nodeWidth * 0.32}
                  y={nodeY + nodeHeight / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={labelColor}
                  fontSize={fontSize}
                  fontFamily="'Fira Code', monospace"
                  fontWeight="700"
                >
                  {node.value}
                </text>
                {/* Next label */}
                <text
                  x={x + nodeWidth * 0.825}
                  y={nodeY + nodeHeight / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="rgba(255,255,255,0.4)"
                  fontSize={10}
                  fontFamily="'Fira Code', monospace"
                >
                  {isLastNode ? "∅" : "→"}
                </text>
              </g>

              {/* Forward arrow */}
              {!isLastNode && arrowProgress > 0 && (
                <line
                  x1={arrowStartX}
                  y1={arrowY}
                  x2={arrowMidX}
                  y2={arrowY}
                  stroke={arrowColor}
                  strokeWidth={2}
                  markerEnd={arrowProgress >= 1 ? `url(#${arrowMarkerId})` : undefined}
                />
              )}

              {/* Back arrow (doubly linked) */}
              {doubly && i > 0 && arrowProgress > 0 && (
                <line
                  x1={x + 4}
                  y1={arrowY - 14}
                  x2={x - arrowLength + 4}
                  y2={arrowY - 14}
                  stroke="rgba(255,255,255,0.35)"
                  strokeWidth={1.5}
                  strokeDasharray="4 3"
                  markerEnd="url(#ll-arrow-back)"
                  opacity={arrowProgress}
                />
              )}

              {/* Active pointer label */}
              {isActive && (
                <g>
                  <line
                    x1={x + nodeWidth / 2}
                    y1={nodeY + nodeHeight + 8}
                    x2={x + nodeWidth / 2}
                    y2={nodeY + nodeHeight + 24}
                    stroke={accentColor}
                    strokeWidth={2}
                  />
                  <text
                    x={x + nodeWidth / 2}
                    y={nodeY + nodeHeight + 38}
                    textAnchor="middle"
                    fill={accentColor}
                    fontSize={13}
                    fontFamily="'Fira Code', monospace"
                    fontWeight="700"
                    filter="url(#ll-glow)"
                  >
                    current
                  </text>
                </g>
              )}
            </g>
          );
        })}

        {/* Null terminator */}
        {showNull && (() => {
          const lastIdx = nodes.length - 1;
          const lastReveal = lastIdx * staggerFrames + 10;
          const nullF = Math.max(0, f - lastReveal);
          const nullAppear = Math.min(1, nullF / 10);
          if (nullAppear === 0) return null;
          const x = nodes.length * (nodeWidth + arrowLength);
          return (
            <g opacity={nullAppear}>
              <rect
                x={x}
                y={nodeY + nodeHeight * 0.2}
                width={50}
                height={nodeHeight * 0.6}
                fill="rgba(255,255,255,0.05)"
                stroke="rgba(255,255,255,0.15)"
                strokeWidth={1.5}
                rx={4}
              />
              <text
                x={x + 25}
                y={nodeY + nodeHeight / 2}
                textAnchor="middle"
                dominantBaseline="central"
                fill="rgba(255,255,255,0.35)"
                fontSize={16}
                fontFamily="'Fira Code', monospace"
              >
                null
              </text>
            </g>
          );
        })()}
      </svg>
    </div>
  );
};
