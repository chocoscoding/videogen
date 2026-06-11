/**
 * HashMapBlock — Animated Hash Map / Object / Map Visualization
 *
 * DESCRIPTION:
 * Renders a hash map as a vertical table of bucket rows, each showing
 * an index, key, and value. Entries animate in one-by-one. Collision
 * chains are shown as linked mini-nodes extending to the right of a bucket.
 * A "hashing" animation shows a key being computed into an index — the key
 * flies in from the top, transforms into a hash value, and lands in the
 * correct bucket with a flash.
 *
 * VISUAL CUE:
 * A vertical array of numbered buckets (like an array). Each bucket has
 * a key → value pair. Collision chains extend rightward as linked nodes.
 * The active bucket glows. A hash function label shows "hash(key) = index".
 *
 * USE CASES:
 * - Explaining hash maps / hash tables
 * - Showing collision resolution (chaining or open addressing)
 * - JavaScript object / Map internals
 * - Frequency counting (e.g., counting characters)
 * - Memoization / caching visualization
 *
 * PROPS:
 * @param {Array<{key: string, value: string|number, color?: string, chain?: Array<{key,value}>}>} entries
 * @param {number} [bucketCount=8] - Total number of buckets (including empty ones)
 * @param {number[]} [highlightBuckets=[]] - Bucket indices to highlight
 * @param {number|null} [activeBucket=null] - Currently active bucket (glow)
 * @param {string|null} [hashingKey=null] - Key currently being hashed (shows animation)
 * @param {number|null} [hashingTarget=null] - Target bucket for hashing animation
 * @param {number} [hashAnimStart=0] - Frame when hashing animation starts
 * @param {number} [hashAnimDuration=40] - Frames for hashing animation
 * @param {string} [accentColor="#00D4FF"] - Highlight color
 * @param {string} [bucketColor="#1E2A3A"] - Default bucket background
 * @param {string} [textColor="#FFFFFF"] - Text color
 * @param {number} [bucketHeight=52] - Height of each bucket row
 * @param {number} [bucketWidth=320] - Width of the bucket table
 * @param {number} [delay=0] - Frame delay before entries appear
 * @param {number} [staggerFrames=10] - Frames between each entry appearing
 * @param {number} [scale=1] - Scale factor
 * @param {boolean} [showIndices=true] - Show bucket index numbers
 * @param {string} [title="HashMap"] - Title label above the table
 */

import { useCurrentFrame } from "remotion";

export const HashMapBlock = ({
  entries = [
    { key: "name", value: '"Alice"', bucketIndex: 2 },
    { key: "age", value: 30, bucketIndex: 5 },
    { key: "city", value: '"NYC"', bucketIndex: 1 },
    { key: "score", value: 99, bucketIndex: 5, chain: true }, // collision
  ],
  bucketCount = 8,
  highlightBuckets = [],
  activeBucket = null,
  hashingKey = null,
  hashingTarget = null,
  hashAnimStart = 0,
  hashAnimDuration = 40,
  accentColor = "#00D4FF",
  bucketColor = "#1E2A3A",
  textColor = "#FFFFFF",
  bucketHeight = 52,
  bucketWidth = 320,
  delay = 0,
  staggerFrames = 10,
  scale = 1,
  showIndices = true,
  title = "HashMap",
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  // Build bucket map
  const buckets = Array.from({ length: bucketCount }, (_, i) => ({
    index: i,
    entries: [],
  }));

  entries.forEach((entry, entryIdx) => {
    const bi = entry.bucketIndex !== undefined ? entry.bucketIndex : entryIdx % bucketCount;
    if (bi < bucketCount) {
      buckets[bi].entries.push({ ...entry, entryIdx });
    }
  });

  // Hashing animation
  const hashProgress = hashingKey !== null
    ? Math.min(1, Math.max(0, (f - hashAnimStart) / hashAnimDuration))
    : 0;
  const hashEased = hashProgress < 0.5
    ? 2 * hashProgress ** 2
    : 1 - (-2 * hashProgress + 2) ** 2 / 2;

  const indexColWidth = showIndices ? 44 : 0;
  const totalWidth = bucketWidth + indexColWidth + 200; // extra for chains
  const totalHeight = bucketCount * bucketHeight + 60;

  return (
    <div style={{ transform: `scale(${scale})`, transformOrigin: "top left", display: "inline-block" }}>
      {/* Title */}
      {title && (
        <div style={{
          fontFamily: "'Fira Code', monospace",
          fontSize: 16,
          color: accentColor,
          fontWeight: "700",
          marginBottom: 8,
          letterSpacing: 1,
          opacity: Math.min(1, f / 10),
        }}>
          {title}
        </div>
      )}

      <div style={{ position: "relative" }}>
        {/* Hashing animation: key flying in */}
        {hashingKey && hashProgress > 0 && hashProgress < 1 && (
          <div style={{
            position: "absolute",
            left: indexColWidth + bucketWidth * 0.3,
            top: -50 + hashEased * ((hashingTarget || 0) * bucketHeight + 50 + 10),
            zIndex: 20,
            fontFamily: "'Fira Code', monospace",
            fontSize: 14,
            fontWeight: "700",
            color: "#FFD700",
            background: "rgba(0,0,0,0.8)",
            border: "1px solid #FFD700",
            borderRadius: 6,
            padding: "4px 10px",
            opacity: hashProgress < 0.9 ? 1 : 1 - (hashProgress - 0.9) / 0.1,
            filter: "drop-shadow(0 0 8px #FFD700)",
            transform: `scale(${1 - hashProgress * 0.3})`,
            whiteSpace: "nowrap",
          }}>
            hash("{hashingKey}") → {hashingTarget}
          </div>
        )}

        {/* Bucket rows */}
        {buckets.map((bucket, bi) => {
          const isHighlighted = highlightBuckets.includes(bi);
          const isActive = activeBucket === bi;
          const hasEntries = bucket.entries.length > 0;

          // Reveal timing based on first entry in bucket
          const firstEntry = bucket.entries[0];
          const revealFrame = firstEntry ? firstEntry.entryIdx * staggerFrames : bi * staggerFrames;
          const bucketF = Math.max(0, f - revealFrame);
          const appear = hasEntries ? Math.min(1, bucketF / 10) : Math.min(1, f / 20);

          let bgColor = hasEntries ? bucketColor : "rgba(255,255,255,0.03)";
          let borderColor = hasEntries ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)";
          let rowOpacity = hasEntries ? appear : 0.4;

          if (isHighlighted) { bgColor = `${accentColor}22`; borderColor = accentColor; }
          if (isActive) { bgColor = `${accentColor}33`; borderColor = accentColor; rowOpacity = 1; }

          // Flash when hashing animation lands
          const isHashTarget = hashingTarget === bi && hashProgress > 0.85;
          if (isHashTarget) {
            bgColor = "#FFD70033";
            borderColor = "#FFD700";
          }

          return (
            <div
              key={bi}
              style={{
                display: "flex",
                alignItems: "center",
                height: bucketHeight,
                marginBottom: 2,
                opacity: rowOpacity,
              }}
            >
              {/* Index column */}
              {showIndices && (
                <div style={{
                  width: indexColWidth,
                  height: bucketHeight - 4,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Fira Code', monospace",
                  fontSize: 13,
                  color: "rgba(255,255,255,0.35)",
                  flexShrink: 0,
                }}>
                  {bi}
                </div>
              )}

              {/* Bucket cell */}
              <div style={{
                width: bucketWidth,
                height: bucketHeight - 4,
                backgroundColor: bgColor,
                border: `1.5px solid ${borderColor}`,
                borderRadius: 6,
                display: "flex",
                alignItems: "center",
                padding: "0 14px",
                boxSizing: "border-box",
                boxShadow: isActive || isHashTarget
                  ? `0 0 16px ${isHashTarget ? "#FFD70066" : accentColor + "66"}`
                  : "none",
                position: "relative",
                overflow: "visible",
                flexShrink: 0,
              }}>
                {hasEntries ? (
                  <div style={{ display: "flex", alignItems: "center", gap: 0, width: "100%" }}>
                    {bucket.entries.map((entry, ei) => (
                      <div key={ei} style={{ display: "flex", alignItems: "center" }}>
                        {ei > 0 && (
                          // Chain arrow
                          <div style={{
                            width: 24,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            color: "rgba(255,255,255,0.4)",
                            fontSize: 14,
                          }}>→</div>
                        )}
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                          background: ei > 0 ? "rgba(255,255,255,0.05)" : "transparent",
                          border: ei > 0 ? "1px solid rgba(255,255,255,0.1)" : "none",
                          borderRadius: 4,
                          padding: ei > 0 ? "2px 8px" : 0,
                        }}>
                          <span style={{
                            fontFamily: "'Fira Code', monospace",
                            fontSize: 13,
                            color: isActive ? accentColor : "#CE9178",
                            fontWeight: "600",
                          }}>
                            "{entry.key}"
                          </span>
                          <span style={{
                            color: "rgba(255,255,255,0.3)",
                            fontSize: 12,
                          }}>:</span>
                          <span style={{
                            fontFamily: "'Fira Code', monospace",
                            fontSize: 13,
                            color: isActive ? "#FFD700" : "#B5CEA8",
                            fontWeight: "600",
                          }}>
                            {entry.value}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <span style={{
                    fontFamily: "'Fira Code', monospace",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.15)",
                  }}>
                    empty
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

/**
 * ObjectBlock — Simpler JS Object / Map visualization (key: value pairs)
 * No bucket indices, just a clean key-value display.
 *
 * PROPS:
 * @param {Array<{key: string, value: string|number, color?: string}>} entries
 * @param {string} [title="const obj = {}"] - Title label
 * @param {string} [accentColor="#00D4FF"] - Highlight color
 * @param {number} [delay=0] - Frame delay
 * @param {number} [staggerFrames=12] - Frames between entries
 * @param {number} [scale=1] - Scale factor
 * @param {number[]} [highlightIndices=[]] - Entry indices to highlight
 */
export const ObjectBlock = ({
  entries = [
    { key: "name", value: '"Alice"' },
    { key: "age", value: 30 },
    { key: "isAdmin", value: "false" },
  ],
  title = "const obj = {",
  accentColor = "#00D4FF",
  delay = 0,
  staggerFrames = 12,
  scale = 1,
  highlightIndices = [],
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const titleAppear = Math.min(1, f / 10);

  return (
    <div style={{
      transform: `scale(${scale})`,
      transformOrigin: "top left",
      display: "inline-block",
      fontFamily: "'Fira Code', monospace",
    }}>
      <div style={{ color: "#569CD6", fontSize: 16, fontWeight: "700", opacity: titleAppear, marginBottom: 4 }}>
        {title}
      </div>
      {entries.map((entry, i) => {
        const entryF = Math.max(0, f - (i * staggerFrames + 8));
        const appear = Math.min(1, entryF / 10);
        if (appear === 0) return null;
        const isHighlighted = highlightIndices.includes(i);
        return (
          <div key={i} style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            paddingLeft: 24,
            marginBottom: 4,
            opacity: appear,
            transform: `translateX(${(1 - appear) * -12}px)`,
          }}>
            <span style={{ color: isHighlighted ? accentColor : "#9CDCFE", fontSize: 15 }}>
              {entry.key}
            </span>
            <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 14 }}>:</span>
            <span style={{ color: isHighlighted ? "#FFD700" : "#CE9178", fontSize: 15, fontWeight: "600" }}>
              {entry.value}
            </span>
            <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 14 }}>,</span>
          </div>
        );
      })}
      <div style={{ color: "#569CD6", fontSize: 16, fontWeight: "700", opacity: titleAppear, marginTop: 4 }}>
        {"}"}
      </div>
    </div>
  );
};
