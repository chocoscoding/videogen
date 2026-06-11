/**
 * DSAlgorithmVideo — JavaScript Data Structures & Algorithms Tutorial
 *
 * A full-featured educational video composition for teaching JavaScript
 * data structures and algorithms. Uses all DS visualization components.
 *
 * ─── SCENE STRUCTURE ────────────────────────────────────────────────────────
 *
 *  Scene 1 — INTRO (0–90f / 0–3s)
 *    Title card: "JavaScript Data Structures" with animated background.
 *
 *  Scene 2 — ARRAYS (90–270f / 3–9s)
 *    Array visualization with element movement (insertion sort step).
 *    Shows index labels, pointer, and swap animation.
 *
 *  Scene 3 — LINKED LIST (270–450f / 9–15s)
 *    Linked list growing node by node. Traversal pointer moves.
 *
 *  Scene 4 — BINARY TREE (450–660f / 15–22s)
 *    BST growing from root. Nodes expand one by one. Tree scales down.
 *    Path highlighting shows traversal.
 *
 *  Scene 5 — HASH MAP (660–840f / 22–28s)
 *    Hash map with key-value entries appearing. Hashing animation.
 *
 *  Scene 6 — STACK & QUEUE (840–1020f / 28–34s)
 *    Side-by-side stack and queue with push/enqueue animations.
 *
 *  Scene 7 — GRAPH (1020–1200f / 34–40s)
 *    Graph with BFS traversal — nodes turn green, active edges flow.
 *
 *  Scene 8 — OUTRO / CTA (1200–1320f / 40–44s)
 *    Subscribe CTA with summary.
 *
 *  Total: 1320 frames @ 30fps = 44 seconds
 *
 * PROPS:
 * @param {string} [accentColor="#00D4FF"] - Brand accent color
 * @param {string} [bgColor="#0A0E1A"] - Background color
 * @param {string} [brandName="@jsmastery"] - Channel handle
 * @param {boolean} [reelMode=false] - 9:16 portrait layout
 */

import { AbsoluteFill, Sequence, useVideoConfig, useCurrentFrame } from "remotion";
import { ArrayBlock, ArrayPointer } from "../components/ds/ArrayBlock";
import { TreeVisualizer } from "../components/ds/TreeVisualizer";
import { LinkedList } from "../components/ds/LinkedList";
import { GraphVisualizer } from "../components/ds/GraphVisualizer";
import { HashMapBlock, ObjectBlock } from "../components/ds/HashMapBlock";
import { StackVisualizer, QueueVisualizer } from "../components/ds/StackQueue";
import { GradientBackground } from "../components/backgrounds/GradientBackground";
import { GridBackground } from "../components/backgrounds/GridBackground";
import { ParticleBackground } from "../components/backgrounds/ParticleBackground";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { CodeHighlight, SYNTAX_COLORS } from "../components/text/CodeHighlight";
import { BulletList } from "../components/text/BulletList";
import { ChapterLabel } from "../components/overlays/ChapterLabel";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { CallToAction } from "../components/overlays/CallToAction";
import { LowerThird } from "../components/overlays/LowerThird";
import { FadeTransition } from "../components/transitions/FadeTransition";
import { SceneContainer } from "../components/layout/SceneContainer";
import { Vignette } from "../components/overlays/Vignette";

// ─── Timeline ─────────────────────────────────────────────────────────────────
export const DS_TOTAL_FRAMES = 1320; // 44s @ 30fps

const S1_START = 0,    S1_DUR = 90;
const S2_START = 90,   S2_DUR = 180;
const S3_START = 270,  S3_DUR = 180;
const S4_START = 450,  S4_DUR = 210;
const S5_START = 660,  S5_DUR = 180;
const S6_START = 840,  S6_DUR = 180;
const S7_START = 1020, S7_DUR = 180;
const S8_START = 1200, S8_DUR = 120;

// ─── Scene label style helper ─────────────────────────────────────────────────
const SceneLabel = ({ text, accentColor, frame }) => (
  <div style={{
    position: "absolute",
    top: 28,
    left: 0,
    right: 0,
    display: "flex",
    justifyContent: "center",
    opacity: Math.min(1, frame / 12),
  }}>
    <div style={{
      background: `${accentColor}22`,
      border: `1px solid ${accentColor}55`,
      borderRadius: 20,
      padding: "4px 18px",
      fontFamily: "'Fira Code', monospace",
      fontSize: 13,
      color: accentColor,
      fontWeight: "700",
      letterSpacing: 2,
      textTransform: "uppercase",
    }}>
      {text}
    </div>
  </div>
);

// ─── Scene 1: Intro ───────────────────────────────────────────────────────────
const IntroScene = ({ accentColor, bgColor, brandName, reelMode }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <GradientBackground
        colorA={bgColor}
        colorB="#0D1B2A"
        colorC={`${accentColor}22`}
        angle={135}
        animate
        animateSpeed={0.3}
      />
      <GridBackground
        lineColor={`${accentColor}18`}
        bgColor="transparent"
        cellSize={60}
        scrollSpeed={0.5}
      />
      <ParticleBackground
        count={30}
        color={accentColor}
        minSize={1}
        maxSize={3}
        speed={0.3}
        bgColor="transparent"
      />
      <SceneContainer>
        <div style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: reelMode ? 20 : 16,
        }}>
          {/* Tag line */}
          <div style={{
            fontFamily: "'Fira Code', monospace",
            fontSize: reelMode ? 18 : 16,
            color: accentColor,
            fontWeight: "700",
            letterSpacing: 3,
            opacity: Math.min(1, frame / 15),
            textTransform: "uppercase",
          }}>
            {brandName}
          </div>

          <KineticTitle
            text="JavaScript"
            fontSize={reelMode ? 100 : 120}
            color="#FFFFFF"
            animation="scale"
            animDuration={20}
            delay={5}
            letterSpacing={-3}
          />
          <KineticTitle
            text="Data Structures"
            fontSize={reelMode ? 64 : 80}
            color={accentColor}
            animation="slideUp"
            animDuration={20}
            delay={18}
            letterSpacing={-1}
          />
          <SubtitleText
            text="Arrays · Trees · Graphs · Hash Maps · Stacks · Queues"
            color="rgba(255,255,255,0.55)"
            fontSize={reelMode ? 22 : 26}
            delay={35}
            animDuration={18}
            animation="fade"
          />
        </div>
      </SceneContainer>
      <Vignette opacity={0.5} />
    </AbsoluteFill>
  );
};

// ─── Scene 2: Arrays ─────────────────────────────────────────────────────────
const ArrayScene = ({ accentColor, bgColor, reelMode }) => {
  const frame = useCurrentFrame();

  // Simulate insertion sort: [5, 2, 8, 1, 9, 3]
  // At frame 60, show element at index 1 (value 2) moving to index 0
  const showSwap = frame > 60;
  const swapDone = frame > 100;

  const elements = swapDone
    ? [{ value: 2 }, { value: 5 }, { value: 8 }, { value: 1 }, { value: 9 }, { value: 3 }]
    : [{ value: 5 }, { value: 2 }, { value: 8 }, { value: 1 }, { value: 9 }, { value: 3 }];

  const sortedCount = swapDone ? 2 : frame > 80 ? 1 : 0;
  const sortedIndices = Array.from({ length: sortedCount }, (_, i) => i);

  const codeLines = [
    { code: "// Insertion Sort", color: SYNTAX_COLORS.comment },
    { code: "function insertionSort(arr) {", color: SYNTAX_COLORS.keyword },
    { code: "  for (let i = 1; i < arr.length; i++) {", color: SYNTAX_COLORS.default },
    { code: "    let key = arr[i];", color: SYNTAX_COLORS.variable },
    { code: "    let j = i - 1;", color: SYNTAX_COLORS.variable },
    { code: "    while (j >= 0 && arr[j] > key) {", color: SYNTAX_COLORS.default },
    { code: "      arr[j + 1] = arr[j];", color: SYNTAX_COLORS.default },
    { code: "      j--;", color: SYNTAX_COLORS.default },
    { code: "    }", color: SYNTAX_COLORS.default },
    { code: "    arr[j + 1] = key;", color: SYNTAX_COLORS.variable },
    { code: "  }", color: SYNTAX_COLORS.default },
    { code: "}", color: SYNTAX_COLORS.default },
  ];

  const dsScale = reelMode ? 0.85 : 1;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <GridBackground lineColor="rgba(0,212,255,0.06)" bgColor="transparent" cellSize={80} />
      <SceneLabel text="Arrays" accentColor={accentColor} frame={frame} />

      {reelMode ? (
        // Portrait: stacked layout
        <SceneContainer flexDirection="column" gap="24px" padding={40}>
          <KineticTitle
            text="Array Traversal"
            fontSize={52}
            color="#FFFFFF"
            animation="slideUp"
            animDuration={18}
            delay={0}
          />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <ArrayBlock
              elements={elements}
              highlightIndices={showSwap && !swapDone ? [0, 1] : []}
              compareIndices={showSwap && !swapDone ? [0, 1] : []}
              sortedIndices={sortedIndices}
              pointerIndex={swapDone ? 1 : showSwap ? 0 : 1}
              movingFrom={showSwap && !swapDone ? 1 : null}
              movingTo={showSwap && !swapDone ? 0 : null}
              moveStartFrame={60}
              moveDuration={35}
              cellSize={70}
              accentColor={accentColor}
              delay={10}
              staggerFrames={6}
              scale={dsScale}
            />
          </div>
          <div style={{ maxWidth: 500 }}>
            <CodeHighlight lines={codeLines} staggerFrames={10} delay={20} fontSize={13} lineHeight={20} />
          </div>
        </SceneContainer>
      ) : (
        // Landscape: side-by-side
        <SceneContainer flexDirection="row" gap="60px" padding={80}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            <KineticTitle
              text="Array Traversal"
              fontSize={64}
              color="#FFFFFF"
              animation="slideUp"
              animDuration={18}
              delay={0}
            />
            <SubtitleText
              text="Elements stored at contiguous memory addresses. O(1) access by index."
              color="rgba(255,255,255,0.6)"
              fontSize={22}
              delay={15}
              animDuration={15}
            />
            <div style={{ marginTop: 8 }}>
              <ArrayBlock
                elements={elements}
                highlightIndices={showSwap && !swapDone ? [0, 1] : []}
                compareIndices={showSwap && !swapDone ? [0, 1] : []}
                sortedIndices={sortedIndices}
                pointerIndex={swapDone ? 1 : showSwap ? 0 : 1}
                movingFrom={showSwap && !swapDone ? 1 : null}
                movingTo={showSwap && !swapDone ? 0 : null}
                moveStartFrame={60}
                moveDuration={35}
                cellSize={80}
                accentColor={accentColor}
                delay={10}
                staggerFrames={6}
              />
            </div>
            {swapDone && (
              <div style={{
                fontFamily: "'Fira Code', monospace",
                fontSize: 14,
                color: "#00CC66",
                opacity: Math.min(1, (frame - 100) / 15),
              }}>
                ✓ Sorted: [2, 5] — continuing...
              </div>
            )}
          </div>
          <div style={{ flex: 1 }}>
            <CodeHighlight lines={codeLines} staggerFrames={10} delay={20} fontSize={14} lineHeight={22} />
          </div>
        </SceneContainer>
      )}
      <Vignette opacity={0.3} />
    </AbsoluteFill>
  );
};

// ─── Scene 3: Linked List ─────────────────────────────────────────────────────
const LinkedListScene = ({ accentColor, bgColor, reelMode }) => {
  const frame = useCurrentFrame();

  const visibleNodes = Math.min(5, Math.floor(frame / 28) + 1);
  const activeIdx = frame > 100 ? Math.min(4, Math.floor((frame - 100) / 20)) : null;
  const visitedIdxs = activeIdx !== null
    ? Array.from({ length: activeIdx }, (_, i) => i)
    : [];

  const codeLines = [
    { code: "class Node {", color: SYNTAX_COLORS.keyword },
    { code: "  constructor(val) {", color: SYNTAX_COLORS.function },
    { code: "    this.val = val;", color: SYNTAX_COLORS.variable },
    { code: "    this.next = null;", color: SYNTAX_COLORS.variable },
    { code: "  }", color: SYNTAX_COLORS.default },
    { code: "}", color: SYNTAX_COLORS.default },
    { code: "", color: SYNTAX_COLORS.default },
    { code: "// Traverse the list", color: SYNTAX_COLORS.comment },
    { code: "let current = head;", color: SYNTAX_COLORS.variable },
    { code: "while (current !== null) {", color: SYNTAX_COLORS.keyword },
    { code: "  console.log(current.val);", color: SYNTAX_COLORS.function },
    { code: "  current = current.next;", color: SYNTAX_COLORS.variable },
    { code: "}", color: SYNTAX_COLORS.default },
  ];

  const llScale = reelMode ? 0.75 : 0.9;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <GridBackground lineColor="rgba(0,212,255,0.05)" bgColor="transparent" cellSize={80} />
      <SceneLabel text="Linked Lists" accentColor={accentColor} frame={frame} />

      {reelMode ? (
        <SceneContainer flexDirection="column" gap="20px" padding={40}>
          <KineticTitle text="Linked List" fontSize={56} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
          <div style={{ display: "flex", justifyContent: "center", overflow: "visible" }}>
            <LinkedList
              nodes={[{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 }]}
              visibleCount={visibleNodes}
              activeIndex={activeIdx}
              visitedIndices={visitedIdxs}
              nodeWidth={90}
              nodeHeight={56}
              arrowLength={40}
              accentColor={accentColor}
              delay={10}
              staggerFrames={28}
              scale={llScale}
            />
          </div>
          <CodeHighlight lines={codeLines} staggerFrames={9} delay={30} fontSize={13} lineHeight={20} />
        </SceneContainer>
      ) : (
        <SceneContainer flexDirection="row" gap="60px" padding={80}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            <KineticTitle text="Linked List" fontSize={64} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
            <SubtitleText
              text="Nodes connected by pointers. O(n) traversal, O(1) insert at head."
              color="rgba(255,255,255,0.6)"
              fontSize={22}
              delay={15}
              animDuration={15}
            />
            <div style={{ marginTop: 16, overflow: "visible" }}>
              <LinkedList
                nodes={[{ value: 1 }, { value: 2 }, { value: 3 }, { value: 4 }, { value: 5 }]}
                visibleCount={visibleNodes}
                activeIndex={activeIdx}
                visitedIndices={visitedIdxs}
                nodeWidth={100}
                nodeHeight={60}
                arrowLength={50}
                accentColor={accentColor}
                delay={10}
                staggerFrames={28}
                scale={llScale}
              />
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <CodeHighlight lines={codeLines} staggerFrames={9} delay={30} fontSize={14} lineHeight={22} />
          </div>
        </SceneContainer>
      )}
      <Vignette opacity={0.3} />
    </AbsoluteFill>
  );
};

// ─── Scene 4: Binary Tree ─────────────────────────────────────────────────────
const TreeScene = ({ accentColor, bgColor, reelMode }) => {
  const frame = useCurrentFrame();

  const bst = {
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
  };

  // In-order traversal path: 3, 5, 7, 10, 12, 15, 20
  const inOrder = [3, 5, 7, 10, 12, 15, 20];
  const visitedCount = frame > 120 ? Math.min(inOrder.length, Math.floor((frame - 120) / 12)) : 0;
  const visitedVals = inOrder.slice(0, visitedCount);
  const activeVal = visitedCount < inOrder.length ? [inOrder[visitedCount]] : [];

  const codeLines = [
    { code: "// In-order traversal", color: SYNTAX_COLORS.comment },
    { code: "function inOrder(node) {", color: SYNTAX_COLORS.keyword },
    { code: "  if (!node) return;", color: SYNTAX_COLORS.default },
    { code: "  inOrder(node.left);", color: SYNTAX_COLORS.function },
    { code: "  console.log(node.val);", color: SYNTAX_COLORS.variable },
    { code: "  inOrder(node.right);", color: SYNTAX_COLORS.function },
    { code: "}", color: SYNTAX_COLORS.default },
  ];

  const treeW = reelMode ? 700 : 620;
  const treeH = reelMode ? 380 : 420;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <GridBackground lineColor="rgba(0,212,255,0.05)" bgColor="transparent" cellSize={80} />
      <SceneLabel text="Binary Search Tree" accentColor={accentColor} frame={frame} />

      {reelMode ? (
        <SceneContainer flexDirection="column" gap="16px" padding={40}>
          <KineticTitle text="Binary Tree" fontSize={56} color="#FFFFFF" animation="scale" animDuration={18} delay={0} />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <TreeVisualizer
              tree={bst}
              framesPerNode={22}
              nodeRadius={28}
              levelHeight={95}
              accentColor={accentColor}
              visitedValues={visitedVals}
              highlightValues={activeVal}
              directed={false}
              delay={8}
              width={treeW}
              height={treeH}
            />
          </div>
          <CodeHighlight lines={codeLines} staggerFrames={12} delay={40} fontSize={13} lineHeight={20} />
        </SceneContainer>
      ) : (
        <SceneContainer flexDirection="row" gap="40px" padding={60}>
          <div style={{ flex: 1.2, display: "flex", flexDirection: "column", gap: 20 }}>
            <KineticTitle text="Binary Search Tree" fontSize={58} color="#FFFFFF" animation="scale" animDuration={18} delay={0} />
            <SubtitleText
              text="Left < Root < Right. In-order traversal gives sorted output."
              color="rgba(255,255,255,0.6)"
              fontSize={20}
              delay={15}
              animDuration={15}
            />
            <TreeVisualizer
              tree={bst}
              framesPerNode={22}
              nodeRadius={30}
              levelHeight={100}
              accentColor={accentColor}
              visitedValues={visitedVals}
              highlightValues={activeVal}
              directed={false}
              delay={8}
              width={treeW}
              height={treeH}
            />
          </div>
          <div style={{ flex: 0.8 }}>
            <CodeHighlight lines={codeLines} staggerFrames={12} delay={40} fontSize={14} lineHeight={22} />
            {visitedCount > 0 && (
              <div style={{
                marginTop: 20,
                fontFamily: "'Fira Code', monospace",
                fontSize: 14,
                color: "#00CC66",
                opacity: Math.min(1, (frame - 120) / 15),
              }}>
                Output: [{visitedVals.join(", ")}]
              </div>
            )}
          </div>
        </SceneContainer>
      )}
      <Vignette opacity={0.3} />
    </AbsoluteFill>
  );
};

// ─── Scene 5: Hash Map ────────────────────────────────────────────────────────
const HashMapScene = ({ accentColor, bgColor, reelMode }) => {
  const frame = useCurrentFrame();

  const entries = [
    { key: "name", value: '"Alice"', bucketIndex: 2 },
    { key: "age", value: 30, bucketIndex: 5 },
    { key: "city", value: '"NYC"', bucketIndex: 1 },
    { key: "score", value: 99, bucketIndex: 5 },
    { key: "lang", value: '"JS"', bucketIndex: 3 },
  ];

  const visibleEntries = entries.slice(0, Math.min(entries.length, Math.floor(frame / 28) + 1));
  const activeBucket = frame > 80 ? (Math.floor((frame - 80) / 28) % 8) : null;

  const codeLines = [
    { code: "const map = new Map();", color: SYNTAX_COLORS.keyword },
    { code: "", color: SYNTAX_COLORS.default },
    { code: "map.set('name', 'Alice');", color: SYNTAX_COLORS.function },
    { code: "map.set('age', 30);", color: SYNTAX_COLORS.function },
    { code: "map.set('city', 'NYC');", color: SYNTAX_COLORS.function },
    { code: "", color: SYNTAX_COLORS.default },
    { code: "// O(1) average lookup", color: SYNTAX_COLORS.comment },
    { code: "map.get('name'); // 'Alice'", color: SYNTAX_COLORS.variable },
    { code: "map.has('age');  // true", color: SYNTAX_COLORS.variable },
  ];

  const hmScale = reelMode ? 0.75 : 0.85;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <GridBackground lineColor="rgba(0,212,255,0.05)" bgColor="transparent" cellSize={80} />
      <SceneLabel text="Hash Maps" accentColor={accentColor} frame={frame} />

      {reelMode ? (
        <SceneContainer flexDirection="column" gap="16px" padding={40}>
          <KineticTitle text="Hash Map" fontSize={56} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <HashMapBlock
              entries={visibleEntries}
              bucketCount={8}
              activeBucket={activeBucket}
              accentColor={accentColor}
              delay={10}
              staggerFrames={28}
              scale={hmScale}
              bucketWidth={260}
              bucketHeight={44}
              title="HashMap (8 buckets)"
            />
          </div>
          <CodeHighlight lines={codeLines} staggerFrames={12} delay={30} fontSize={13} lineHeight={20} />
        </SceneContainer>
      ) : (
        <SceneContainer flexDirection="row" gap="60px" padding={80}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
            <KineticTitle text="Hash Map" fontSize={64} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
            <SubtitleText
              text="Key-value pairs with O(1) average insert, delete, and lookup."
              color="rgba(255,255,255,0.6)"
              fontSize={22}
              delay={15}
              animDuration={15}
            />
            <HashMapBlock
              entries={visibleEntries}
              bucketCount={8}
              activeBucket={activeBucket}
              accentColor={accentColor}
              delay={10}
              staggerFrames={28}
              scale={hmScale}
              bucketWidth={300}
              bucketHeight={48}
              title="HashMap (8 buckets)"
            />
          </div>
          <div style={{ flex: 1 }}>
            <CodeHighlight lines={codeLines} staggerFrames={12} delay={30} fontSize={14} lineHeight={22} />
          </div>
        </SceneContainer>
      )}
      <Vignette opacity={0.3} />
    </AbsoluteFill>
  );
};

// ─── Scene 6: Stack & Queue ───────────────────────────────────────────────────
const StackQueueScene = ({ accentColor, bgColor, reelMode }) => {
  const frame = useCurrentFrame();

  const stackElements = [
    { value: "main()" },
    { value: "foo()" },
    { value: "bar()" },
  ];
  const stackVisible = Math.min(3, Math.floor(frame / 35) + 1);

  const queueElements = [
    { value: "Task1" }, { value: "Task2" }, { value: "Task3" },
  ];
  const queueVisible = Math.min(3, Math.floor(frame / 35) + 1);

  const codeLines = [
    { code: "// Stack (LIFO)", color: SYNTAX_COLORS.comment },
    { code: "const stack = [];", color: SYNTAX_COLORS.keyword },
    { code: "stack.push('main()');", color: SYNTAX_COLORS.function },
    { code: "stack.push('foo()');", color: SYNTAX_COLORS.function },
    { code: "stack.pop(); // 'foo()'", color: SYNTAX_COLORS.variable },
    { code: "", color: SYNTAX_COLORS.default },
    { code: "// Queue (FIFO)", color: SYNTAX_COLORS.comment },
    { code: "const queue = [];", color: SYNTAX_COLORS.keyword },
    { code: "queue.push('Task1');", color: SYNTAX_COLORS.function },
    { code: "queue.shift(); // 'Task1'", color: SYNTAX_COLORS.variable },
  ];

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <GridBackground lineColor="rgba(0,212,255,0.05)" bgColor="transparent" cellSize={80} />
      <SceneLabel text="Stack & Queue" accentColor={accentColor} frame={frame} />

      {reelMode ? (
        <SceneContainer flexDirection="column" gap="20px" padding={40}>
          <KineticTitle text="Stack & Queue" fontSize={52} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
          <div style={{ display: "flex", justifyContent: "space-around", width: "100%" }}>
            <StackVisualizer
              elements={stackElements}
              visibleCount={stackVisible}
              accentColor={accentColor}
              cellWidth={130}
              cellHeight={52}
              delay={10}
              staggerFrames={35}
              scale={0.85}
              title="Call Stack"
            />
            <QueueVisualizer
              elements={queueElements}
              visibleCount={queueVisible}
              accentColor="#FFD700"
              cellWidth={80}
              cellHeight={60}
              delay={10}
              staggerFrames={35}
              scale={0.85}
              title="Task Queue"
            />
          </div>
          <CodeHighlight lines={codeLines} staggerFrames={10} delay={30} fontSize={13} lineHeight={20} />
        </SceneContainer>
      ) : (
        <SceneContainer flexDirection="row" gap="60px" padding={80}>
          <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 24 }}>
            <KineticTitle text="Stack & Queue" fontSize={64} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
            <SubtitleText
              text="Stack: LIFO (Last In, First Out). Queue: FIFO (First In, First Out)."
              color="rgba(255,255,255,0.6)"
              fontSize={20}
              delay={15}
              animDuration={15}
            />
            <div style={{ display: "flex", gap: 60, alignItems: "flex-end", marginTop: 16 }}>
              <StackVisualizer
                elements={stackElements}
                visibleCount={stackVisible}
                accentColor={accentColor}
                cellWidth={140}
                cellHeight={56}
                delay={10}
                staggerFrames={35}
                title="Call Stack"
              />
              <QueueVisualizer
                elements={queueElements}
                visibleCount={queueVisible}
                accentColor="#FFD700"
                cellWidth={90}
                cellHeight={64}
                delay={10}
                staggerFrames={35}
                title="Task Queue"
              />
            </div>
          </div>
          <div style={{ flex: 1 }}>
            <CodeHighlight lines={codeLines} staggerFrames={10} delay={30} fontSize={14} lineHeight={22} />
          </div>
        </SceneContainer>
      )}
      <Vignette opacity={0.3} />
    </AbsoluteFill>
  );
};

// ─── Scene 7: Graph ───────────────────────────────────────────────────────────
const GraphScene = ({ accentColor, bgColor, reelMode }) => {
  const frame = useCurrentFrame();

  const graphNodes = [
    { id: "A", x: 120, y: 200, label: "A" },
    { id: "B", x: 300, y: 80,  label: "B" },
    { id: "C", x: 300, y: 320, label: "C" },
    { id: "D", x: 480, y: 200, label: "D" },
    { id: "E", x: 620, y: 80,  label: "E" },
    { id: "F", x: 620, y: 320, label: "F" },
  ];

  const graphEdges = [
    { from: "A", to: "B" }, { from: "A", to: "C" },
    { from: "B", to: "D" }, { from: "C", to: "D" },
    { from: "D", to: "E" }, { from: "D", to: "F" },
  ];

  // BFS traversal: A → B → C → D → E → F
  const bfsOrder = ["A", "B", "C", "D", "E", "F"];
  const visitedCount = frame > 60 ? Math.min(bfsOrder.length, Math.floor((frame - 60) / 20)) : 0;
  const visitedNodes = bfsOrder.slice(0, visitedCount);
  const activeNodes = visitedCount < bfsOrder.length ? [bfsOrder[visitedCount]] : [];

  // Active path edges
  const pathEdges = [];
  for (let i = 0; i < visitedCount - 1; i++) {
    pathEdges.push({ from: bfsOrder[i], to: bfsOrder[i + 1] });
  }

  const codeLines = [
    { code: "// BFS Traversal", color: SYNTAX_COLORS.comment },
    { code: "function bfs(graph, start) {", color: SYNTAX_COLORS.keyword },
    { code: "  const visited = new Set();", color: SYNTAX_COLORS.variable },
    { code: "  const queue = [start];", color: SYNTAX_COLORS.variable },
    { code: "  while (queue.length) {", color: SYNTAX_COLORS.default },
    { code: "    const node = queue.shift();", color: SYNTAX_COLORS.variable },
    { code: "    if (visited.has(node)) continue;", color: SYNTAX_COLORS.default },
    { code: "    visited.add(node);", color: SYNTAX_COLORS.function },
    { code: "    queue.push(...graph[node]);", color: SYNTAX_COLORS.function },
    { code: "  }", color: SYNTAX_COLORS.default },
    { code: "}", color: SYNTAX_COLORS.default },
  ];

  const gScale = reelMode ? 0.7 : 0.95;

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>
      <GridBackground lineColor="rgba(0,212,255,0.05)" bgColor="transparent" cellSize={80} />
      <SceneLabel text="Graph Traversal (BFS)" accentColor={accentColor} frame={frame} />

      {reelMode ? (
        <SceneContainer flexDirection="column" gap="16px" padding={40}>
          <KineticTitle text="Graph BFS" fontSize={56} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
          <div style={{ display: "flex", justifyContent: "center" }}>
            <GraphVisualizer
              nodes={graphNodes}
              edges={graphEdges}
              visitedNodes={visitedNodes}
              activeNodes={activeNodes}
              activePath={pathEdges}
              directed={true}
              accentColor={accentColor}
              delay={10}
              staggerFrames={8}
              width={700}
              height={420}
              scale={gScale}
            />
          </div>
          <CodeHighlight lines={codeLines} staggerFrames={10} delay={30} fontSize={13} lineHeight={20} />
        </SceneContainer>
      ) : (
        <SceneContainer flexDirection="row" gap="40px" padding={60}>
          <div style={{ flex: 1.3, display: "flex", flexDirection: "column", gap: 20 }}>
            <KineticTitle text="Graph BFS" fontSize={64} color="#FFFFFF" animation="slideUp" animDuration={18} delay={0} />
            <SubtitleText
              text="Breadth-First Search explores neighbors level by level. O(V + E) time."
              color="rgba(255,255,255,0.6)"
              fontSize={20}
              delay={15}
              animDuration={15}
            />
            <GraphVisualizer
              nodes={graphNodes}
              edges={graphEdges}
              visitedNodes={visitedNodes}
              activeNodes={activeNodes}
              activePath={pathEdges}
              directed={true}
              accentColor={accentColor}
              delay={10}
              staggerFrames={8}
              width={720}
              height={430}
              scale={gScale}
            />
          </div>
          <div style={{ flex: 0.9 }}>
            <CodeHighlight lines={codeLines} staggerFrames={10} delay={30} fontSize={14} lineHeight={22} />
            {visitedCount > 0 && (
              <div style={{
                marginTop: 16,
                fontFamily: "'Fira Code', monospace",
                fontSize: 13,
                color: "#00CC66",
                opacity: Math.min(1, (frame - 60) / 15),
              }}>
                Visited: [{visitedNodes.join(" → ")}]
              </div>
            )}
          </div>
        </SceneContainer>
      )}
      <Vignette opacity={0.3} />
    </AbsoluteFill>
  );
};

// ─── Scene 8: Outro / CTA ─────────────────────────────────────────────────────
const OutroScene = ({ accentColor, bgColor, brandName, reelMode }) => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill>
      <GradientBackground
        colorA={bgColor}
        colorB="#0D1B2A"
        colorC={`${accentColor}22`}
        angle={135}
        animate
        animateSpeed={0.3}
      />
      <ParticleBackground count={25} color={accentColor} minSize={1} maxSize={3} speed={0.4} bgColor="transparent" />
      <SceneContainer>
        <KineticTitle
          text="Master JS DSA"
          fontSize={reelMode ? 72 : 90}
          color="#FFFFFF"
          animation="scale"
          animDuration={20}
          delay={0}
          accentColor={accentColor}
          accentWord="DSA"
        />
        <SubtitleText
          text="Arrays · Linked Lists · Trees · Hash Maps · Stacks · Queues · Graphs"
          color="rgba(255,255,255,0.5)"
          fontSize={reelMode ? 20 : 24}
          delay={20}
          animDuration={18}
          animation="fade"
        />
        <CallToAction
          text="Subscribe"
          subtext="New DSA videos every week"
          bgColor={accentColor}
          textColor="#000000"
          fontSize={reelMode ? 32 : 38}
          delay={35}
          animDuration={20}
          pulse
          showArrow={false}
        />
        <LowerThird
          name={brandName}
          title="Like · Comment · Subscribe"
          accentColor={accentColor}
          bgColor="rgba(0,0,0,0.7)"
          nameFontSize={reelMode ? 32 : 40}
          titleFontSize={reelMode ? 20 : 26}
          inFrame={50}
          slideFrom="bottom"
          animDuration={18}
        />
      </SceneContainer>
      <Vignette opacity={0.5} />
    </AbsoluteFill>
  );
};

// ─── Main Composition ─────────────────────────────────────────────────────────
export const DSAlgorithmVideo = ({
  accentColor = "#00D4FF",
  bgColor = "#0A0E1A",
  brandName = "@jsmastery",
  reelMode = false,
}) => {
  const { width, height } = useVideoConfig();
  const isReel = reelMode || height > width;

  const sceneProps = { accentColor, bgColor, brandName, reelMode: isReel };

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>

      {/* Global watermark */}
      <WatermarkLogo text={brandName} position="top-right" opacity={0.4} fontSize={16} />

      {/* Scene 1: Intro */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <FadeTransition fadeInDuration={20} fadeOutDuration={12}>
          <IntroScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 2: Arrays */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <FadeTransition fadeInDuration={12} fadeOutDuration={10}>
          <ArrayScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 3: Linked List */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <LinkedListScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 4: Binary Tree */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <TreeScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 5: Hash Map */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <HashMapScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 6: Stack & Queue */}
      <Sequence from={S6_START} durationInFrames={S6_DUR}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <StackQueueScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 7: Graph */}
      <Sequence from={S7_START} durationInFrames={S7_DUR}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <GraphScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

      {/* Scene 8: Outro */}
      <Sequence from={S8_START} durationInFrames={S8_DUR}>
        <FadeTransition fadeInDuration={12} fadeOutDuration={18}>
          <OutroScene {...sceneProps} />
        </FadeTransition>
      </Sequence>

    </AbsoluteFill>
  );
};
