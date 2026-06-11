/**
 * GraphVisualizer — Animated Graph with Dashed SVG Edges & Arrowheads
 *
 * DESCRIPTION:
 * Renders a general graph (directed or undirected) with nodes at arbitrary
 * positions and animated edges. Edges draw themselves with a stroke-dashoffset
 * animation. Active/path edges illuminate with a brighter color and a flowing
 * dash animation — perfect for showing BFS/DFS traversal, Dijkstra's algorithm,
 * or backtracking paths. Multiple edges can be highlighted simultaneously with
 * different colors to show different paths.
 *
 * VISUAL CUE:
 * Circular nodes connected by dashed lines with arrowheads. When an edge is
 * "active", its dashes flow (march-ant animation) and it glows brighter.
 * Backtracking edges show in a muted red. Visited nodes turn green.
 * The active frontier node pulses in the accent color.
 *
 * USE CASES:
 * - BFS / DFS traversal visualization
 * - Dijkstra's shortest path
 * - Backtracking (dashed red edges)
 * - Topological sort
 * - Graph connectivity / cycle detection
 *
 * PROPS:
 * @param {Array<{id: string, x: number, y: number, label?: string, color?: string}>} nodes
 * @param {Array<{from: string, to: string, weight?: number, color?: string}>} edges
 * @param {string[]} [highlightNodes=[]] - Node IDs to highlight (accent glow)
 * @param {string[]} [visitedNodes=[]] - Node IDs marked visited (green)
 * @param {string[]} [activeNodes=[]] - Currently processing nodes (pulse)
 * @param {Array<{from: string, to: string}>} [activePath=[]] - Edges on active path (bright)
 * @param {Array<{from: string, to: string}>} [backtrackEdges=[]] - Backtrack edges (red dashed)
 * @param {boolean} [directed=true] - Show arrowheads on edges
 * @param {boolean} [weighted=false] - Show edge weight labels
 * @param {number} [nodeRadius=28] - Radius of node circles
 * @param {string} [accentColor="#00D4FF"] - Highlight color
 * @param {string} [nodeColor="#1E2A3A"] - Default node fill
 * @param {string} [edgeColor="rgba(255,255,255,0.25)"] - Default edge color
 * @param {number} [delay=0] - Frame delay before graph appears
 * @param {number} [staggerFrames=12] - Frames between each edge appearing
 * @param {number} [width=800] - SVG canvas width
 * @param {number} [height=500] - SVG canvas height
 * @param {number} [scale=1] - Scale factor
 * @param {number} [dashFlowSpeed=2] - Speed of flowing dash animation on active edges
 */

import { useCurrentFrame } from "remotion";

export const GraphVisualizer = ({
  nodes = [
    { id: "A", x: 100, y: 250, label: "A" },
    { id: "B", x: 280, y: 100, label: "B" },
    { id: "C", x: 280, y: 400, label: "C" },
    { id: "D", x: 460, y: 250, label: "D" },
    { id: "E", x: 640, y: 100, label: "E" },
    { id: "F", x: 640, y: 400, label: "F" },
  ],
  edges = [
    { from: "A", to: "B" },
    { from: "A", to: "C" },
    { from: "B", to: "D" },
    { from: "C", to: "D" },
    { from: "D", to: "E" },
    { from: "D", to: "F" },
  ],
  highlightNodes = [],
  visitedNodes = [],
  activeNodes = [],
  activePath = [],
  backtrackEdges = [],
  directed = true,
  weighted = false,
  nodeRadius = 28,
  accentColor = "#00D4FF",
  nodeColor = "#1E2A3A",
  edgeColor = "rgba(255,255,255,0.25)",
  delay = 0,
  staggerFrames = 12,
  width = 800,
  height = 500,
  scale = 1,
  dashFlowSpeed = 2,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const nodeMap = {};
  nodes.forEach(n => { nodeMap[n.id] = n; });

  const isActivePath = (from, to) =>
    activePath.some(e => e.from === from && e.to === to) ||
    (!directed && activePath.some(e => e.from === to && e.to === from));

  const isBacktrack = (from, to) =>
    backtrackEdges.some(e => e.from === from && e.to === to) ||
    (!directed && backtrackEdges.some(e => e.from === to && e.to === from));

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "center center", display: "inline-block" }}>
      <svg width={width} height={height} overflow="visible">
        <defs>
          {/* Default arrowhead */}
          <marker id="g-arrow" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={edgeColor} />
          </marker>
          {/* Active path arrowhead */}
          <marker id="g-arrow-active" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill={accentColor} />
          </marker>
          {/* Backtrack arrowhead */}
          <marker id="g-arrow-back" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#FF4444" />
          </marker>
          {/* Visited arrowhead */}
          <marker id="g-arrow-visited" markerWidth="8" markerHeight="6" refX="7" refY="3" orient="auto">
            <polygon points="0 0, 8 3, 0 6" fill="#00CC66" />
          </marker>
          <filter id="g-glow-accent">
            <feGaussianBlur stdDeviation="5" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
          <filter id="g-glow-node">
            <feGaussianBlur stdDeviation="8" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* ── Edges ── */}
        {edges.map((edge, i) => {
          const fromNode = nodeMap[edge.from];
          const toNode = nodeMap[edge.to];
          if (!fromNode || !toNode) return null;

          const edgeRevealFrame = i * staggerFrames;
          const edgeF = Math.max(0, f - edgeRevealFrame);
          const edgeAppear = Math.min(1, edgeF / 15);
          if (edgeAppear === 0) return null;

          const dx = toNode.x - fromNode.x;
          const dy = toNode.y - fromNode.y;
          const len = Math.sqrt(dx * dx + dy * dy);
          const ux = dx / len, uy = dy / len;

          // Shorten to not overlap nodes
          const x1 = fromNode.x + ux * nodeRadius;
          const y1 = fromNode.y + uy * nodeRadius;
          const x2 = toNode.x - ux * (nodeRadius + (directed ? 8 : 0));
          const y2 = toNode.y - uy * (nodeRadius + (directed ? 8 : 0));

          const isActive = isActivePath(edge.from, edge.to);
          const isBack = isBacktrack(edge.from, edge.to);
          const isVisitedEdge = visitedNodes.includes(edge.from) && visitedNodes.includes(edge.to);

          let strokeColor = edge.color || edgeColor;
          let strokeWidth = 1.5;
          let dashArray = "none";
          let dashOffset = 0;
          let markerId = "g-arrow";
          let filterRef = undefined;
          let opacity = edgeAppear;

          if (isVisitedEdge && !isActive && !isBack) {
            strokeColor = "#00CC6688";
            strokeWidth = 2;
            markerId = "g-arrow-visited";
          }

          if (isActive) {
            strokeColor = accentColor;
            strokeWidth = 3;
            dashArray = "10 5";
            dashOffset = -(f * dashFlowSpeed) % 15; // flowing animation
            markerId = "g-arrow-active";
            filterRef = "url(#g-glow-accent)";
            opacity = 1;
          }

          if (isBack) {
            strokeColor = "#FF4444";
            strokeWidth = 2;
            dashArray = "6 4";
            dashOffset = (f * dashFlowSpeed * 0.5) % 10;
            markerId = "g-arrow-back";
            opacity = edgeAppear * 0.8;
          }

          // Weight label midpoint
          const midX = (x1 + x2) / 2;
          const midY = (y1 + y2) / 2;
          // Perpendicular offset for label
          const perpX = -uy * 16;
          const perpY = ux * 16;

          return (
            <g key={i} opacity={opacity} filter={filterRef}>
              <line
                x1={x1} y1={y1} x2={x2} y2={y2}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
                markerEnd={directed ? `url(#${markerId})` : undefined}
              />
              {weighted && edge.weight !== undefined && (
                <text
                  x={midX + perpX}
                  y={midY + perpY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill="rgba(255,255,255,0.7)"
                  fontSize={12}
                  fontFamily="'Fira Code', monospace"
                  fontWeight="600"
                >
                  {edge.weight}
                </text>
              )}
            </g>
          );
        })}

        {/* ── Nodes ── */}
        {nodes.map((node, i) => {
          const nodeRevealFrame = i * staggerFrames * 0.5;
          const nodeF = Math.max(0, f - nodeRevealFrame);
          const appear = Math.min(1, nodeF / 12);
          if (appear === 0) return null;

          const isHighlighted = highlightNodes.includes(node.id);
          const isVisited = visitedNodes.includes(node.id);
          const isActive = activeNodes.includes(node.id);

          let fill = node.color || nodeColor;
          let stroke = "rgba(255,255,255,0.2)";
          let labelColor = "#FFFFFF";
          let filterRef = undefined;
          let pulseRing = false;

          if (isVisited) { fill = "#1A4A2A"; stroke = "#00CC66"; labelColor = "#00CC66"; }
          if (isHighlighted) { fill = `${accentColor}22`; stroke = accentColor; labelColor = accentColor; }
          if (isActive) {
            fill = `${accentColor}33`;
            stroke = accentColor;
            labelColor = accentColor;
            filterRef = "url(#g-glow-node)";
            pulseRing = true;
          }

          const springScale = appear < 1 ? appear * 1.2 : 1;

          return (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`} filter={filterRef}>
              {/* Pulse ring for active node */}
              {pulseRing && (
                <circle
                  r={nodeRadius + 8 + Math.sin(frame * 0.2) * 5}
                  fill="none"
                  stroke={accentColor}
                  strokeWidth={1.5}
                  opacity={0.3 + Math.sin(frame * 0.2) * 0.2}
                />
              )}
              {/* Node circle */}
              <circle
                r={nodeRadius}
                fill={fill}
                stroke={stroke}
                strokeWidth={2}
                transform={`scale(${springScale})`}
              />
              {/* Label */}
              <text
                textAnchor="middle"
                dominantBaseline="central"
                fill={labelColor}
                fontSize={nodeRadius * 0.65}
                fontFamily="'Fira Code', monospace"
                fontWeight="700"
                opacity={appear}
              >
                {node.label || node.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
