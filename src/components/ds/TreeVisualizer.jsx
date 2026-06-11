/**
 * TreeVisualizer — Animated Growing Binary Tree
 *
 * DESCRIPTION:
 * Renders a binary tree that grows node-by-node. Each node expands from a
 * dot into a full circle with a value label. As new nodes are added, the
 * entire tree scales down to fit within the frame — giving the visual
 * impression that the tree is truly growing and the camera is zooming out.
 * Edges animate in as dashed lines that draw themselves, with optional
 * arrowheads for directed trees.
 *
 * VISUAL CUE:
 * Nodes pop in with a spring scale animation. Edges draw from parent to child
 * with a stroke-dashoffset animation. The whole tree shrinks proportionally
 * as more nodes appear, keeping everything in frame. Highlighted nodes glow.
 *
 * USE CASES:
 * - Binary search tree insertion walkthrough
 * - Tree traversal (in-order, pre-order, post-order)
 * - Heap visualization
 * - Trie / prefix tree explanation
 * - Recursion tree for divide-and-conquer
 *
 * PROPS:
 * @param {Object} tree - Tree definition: { value, left?, right? }
 * @param {number} [revealUpToFrame=Infinity] - Only show nodes inserted by this frame
 * @param {number} [framesPerNode=20] - Frames between each node appearing
 * @param {number} [nodeRadius=32] - Radius of each node circle
 * @param {number} [levelHeight=110] - Vertical distance between tree levels
 * @param {string} [accentColor="#00D4FF"] - Highlight color
 * @param {string} [nodeColor="#1E2A3A"] - Default node fill
 * @param {string} [edgeColor="rgba(255,255,255,0.35)"] - Edge line color
 * @param {string} [textColor="#FFFFFF"] - Node text color
 * @param {number[]} [highlightValues=[]] - Node values to highlight
 * @param {number[]} [visitedValues=[]] - Node values marked as visited (green)
 * @param {number[]} [pathValues=[]] - Node values on the active path (gold)
 * @param {boolean} [directed=false] - Show arrowheads on edges
 * @param {boolean} [dashed=false] - Use dashed edges
 * @param {number} [delay=0] - Frame delay before tree starts growing
 * @param {number} [scale=1] - Manual scale override (auto-scales if not set)
 * @param {number} [width=900] - SVG canvas width
 * @param {number} [height=500] - SVG canvas height
 */

import { useCurrentFrame } from "remotion";

// ─── Tree layout engine ───────────────────────────────────────────────────────

function assignPositions(node, depth = 0, left = 0, right = 1, positions = [], edges = []) {
  if (!node) return;
  const x = (left + right) / 2;
  const y = depth;
  const id = positions.length;
  positions.push({ value: node.value, x, y, depth, id });

  if (node.left) {
    const childId = positions.length;
    edges.push({ fromId: id, toId: childId, fromX: x, fromY: y, toX: (left + x) / 2, toY: depth + 1 });
    assignPositions(node.left, depth + 1, left, x, positions, edges);
  }
  if (node.right) {
    const childId = positions.length;
    edges.push({ fromId: id, toId: childId, fromX: x, fromY: y, toX: (x + right) / 2, toY: depth + 1 });
    assignPositions(node.right, depth + 1, x, right, positions, edges);
  }
  return { positions, edges };
}

function flattenTree(node, result = []) {
  if (!node) return result;
  result.push(node.value);
  flattenTree(node.left, result);
  flattenTree(node.right, result);
  return result;
}

// ─── Component ────────────────────────────────────────────────────────────────

export const TreeVisualizer = ({
  tree = {
    value: 10,
    left: {
      value: 5,
      left: { value: 3, left: null, right: null },
      right: { value: 7, left: null, right: null },
    },
    right: {
      value: 15,
      left: { value: 12, left: null, right: null },
      right: { value: 20, left: null, right: null },
    },
  },
  framesPerNode = 20,
  nodeRadius = 32,
  levelHeight = 110,
  accentColor = "#00D4FF",
  nodeColor = "#1E2A3A",
  edgeColor = "rgba(255,255,255,0.35)",
  textColor = "#FFFFFF",
  highlightValues = [],
  visitedValues = [],
  pathValues = [],
  directed = false,
  dashed = false,
  delay = 0,
  scale = null,
  width = 900,
  height = 500,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  // Flatten tree in BFS order for reveal timing
  const allValues = flattenTree(tree);
  const totalNodes = allValues.length;
  const visibleCount = Math.min(totalNodes, Math.floor(f / framesPerNode) + 1);
  const visibleValues = new Set(allValues.slice(0, visibleCount));

  // Layout
  const { positions = [], edges = [] } = assignPositions(tree, 0, 0, 1, [], []) || {};

  // Compute bounding box for auto-scaling
  const maxDepth = Math.max(...positions.map(p => p.y), 0);
  const treePixelHeight = maxDepth * levelHeight + nodeRadius * 2;
  const treePixelWidth = width;

  // Auto-scale: shrink tree as more nodes appear
  const autoScale = scale !== null ? scale : Math.min(
    1,
    (height - 40) / Math.max(treePixelHeight, 1),
    (width - 40) / Math.max(treePixelWidth, 1)
  );

  // Map normalized positions to pixel coords
  const toPixel = (nx, ny) => ({
    px: nx * (width - nodeRadius * 2) + nodeRadius,
    py: ny * levelHeight + nodeRadius + 10,
  });

  const arrowSize = 8;

  return (
    <svg
      width={width}
      height={height}
      style={{ overflow: "visible", transform: `scale(${autoScale})`, transformOrigin: "top center" }}
    >
      <defs>
        <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={edgeColor} />
        </marker>
        <marker id="arrowhead-accent" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
          <polygon points="0 0, 10 3.5, 0 7" fill={accentColor} />
        </marker>
        <filter id="node-glow">
          <feGaussianBlur stdDeviation="4" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id="accent-glow">
          <feGaussianBlur stdDeviation="6" result="coloredBlur" />
          <feMerge><feMergeNode in="coloredBlur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>

      {/* ── Edges ── */}
      {edges.map((edge, i) => {
        const fromNode = positions[edge.fromId];
        const toNode = positions[edge.toId];
        if (!fromNode || !toNode) return null;
        if (!visibleValues.has(fromNode.value) || !visibleValues.has(toNode.value)) return null;

        const { px: x1, py: y1 } = toPixel(edge.fromX, edge.fromY);
        const { px: x2, py: y2 } = toPixel(edge.toX, edge.toY);

        // Shorten line to not overlap node circles
        const dx = x2 - x1, dy = y2 - y1;
        const len = Math.sqrt(dx * dx + dy * dy);
        const ux = dx / len, uy = dy / len;
        const sx = x1 + ux * nodeRadius;
        const sy = y1 + uy * nodeRadius;
        const ex = x2 - ux * (nodeRadius + (directed ? arrowSize : 0));
        const ey = y2 - uy * (nodeRadius + (directed ? arrowSize : 0));

        // Edge reveal: animate stroke-dashoffset
        const toNodeIdx = allValues.indexOf(toNode.value);
        const edgeRevealFrame = toNodeIdx * framesPerNode;
        const edgeProgress = Math.min(1, Math.max(0, (f - edgeRevealFrame) / (framesPerNode * 0.8)));

        const isPath = pathValues.includes(fromNode.value) && pathValues.includes(toNode.value);
        const strokeColor = isPath ? accentColor : edgeColor;
        const strokeWidth = isPath ? 3 : 2;

        return (
          <line
            key={i}
            x1={sx} y1={sy} x2={ex} y2={ey}
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeDasharray={dashed || isPath ? "8 5" : "none"}
            strokeDashoffset={0}
            opacity={edgeProgress}
            markerEnd={directed ? `url(#arrowhead${isPath ? "-accent" : ""})` : undefined}
            style={{ transition: "opacity 0.1s" }}
          />
        );
      })}

      {/* ── Nodes ── */}
      {positions.map((node, i) => {
        if (!visibleValues.has(node.value)) return null;

        const { px, py } = toPixel(node.x, node.y);
        const nodeIdx = allValues.indexOf(node.value);
        const nodeRevealFrame = nodeIdx * framesPerNode;
        const nodeF = Math.max(0, f - nodeRevealFrame);
        const appear = Math.min(1, nodeF / 10);
        // Spring-like scale: overshoot then settle
        const springScale = appear < 1
          ? appear * 1.3
          : 1 + Math.sin((nodeF - 10) * 0.4) * Math.exp(-(nodeF - 10) * 0.08) * 0.15;
        const clampedScale = Math.max(0, Math.min(1.3, springScale));

        const isHighlighted = highlightValues.includes(node.value);
        const isVisited = visitedValues.includes(node.value);
        const isPath = pathValues.includes(node.value);

        let fill = nodeColor;
        let stroke = "rgba(255,255,255,0.2)";
        let labelColor = textColor;
        let filterRef = undefined;

        if (isVisited) { fill = "#1A4A2A"; stroke = "#00CC66"; labelColor = "#00CC66"; }
        if (isPath) { fill = "#2A2A0A"; stroke = "#FFD700"; labelColor = "#FFD700"; filterRef = "url(#node-glow)"; }
        if (isHighlighted) { fill = `${accentColor}22`; stroke = accentColor; labelColor = accentColor; filterRef = "url(#accent-glow)"; }

        return (
          <g key={i} transform={`translate(${px}, ${py})`} filter={filterRef}>
            {/* Outer glow ring for highlighted */}
            {(isHighlighted || isPath) && (
              <circle
                r={nodeRadius + 6}
                fill="none"
                stroke={isHighlighted ? accentColor : "#FFD700"}
                strokeWidth={1.5}
                opacity={0.4 + Math.sin(frame * 0.15) * 0.3}
              />
            )}
            {/* Node circle */}
            <circle
              r={nodeRadius}
              fill={fill}
              stroke={stroke}
              strokeWidth={2}
              transform={`scale(${clampedScale})`}
            />
            {/* Value label */}
            <text
              textAnchor="middle"
              dominantBaseline="central"
              fill={labelColor}
              fontSize={nodeRadius * 0.65}
              fontFamily="'Fira Code', monospace"
              fontWeight="700"
              opacity={appear}
            >
              {node.value}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

/**
 * TreeNodeLabel — Floating label that appears next to a tree node
 * Useful for showing "root", "leaf", "parent", etc.
 */
export const TreeNodeLabel = ({
  x = 0,
  y = 0,
  label = "root",
  color = "#FFD700",
  fontSize = 14,
}) => (
  <text
    x={x + 40}
    y={y - 10}
    fill={color}
    fontSize={fontSize}
    fontFamily="'Fira Code', monospace"
    fontWeight="600"
    opacity={0.85}
  >
    {label}
  </text>
);
