/**
 * VSCodeWindow
 *
 * DESCRIPTION:
 * A blank, resizable container styled to look like a VS Code editor window.
 * This is a PLACEHOLDER — drop your actual VS Code screen recording on top
 * of this in post, or pass a videoSrc to fill it with a real recording.
 *
 * The window chrome (title bar, traffic lights, tab bar, sidebar strip) is
 * rendered so the placeholder looks realistic at any size. The inner content
 * area is left transparent/dark so a screen recording can be composited over it.
 *
 * PROPS:
 * @param {number} [width] - Override width (defaults to 100% of parent)
 * @param {number} [height] - Override height (defaults to 100% of parent)
 * @param {string} [fileName="index.tsx"] - File name shown in the tab
 * @param {string} [accentColor="#007ACC"] - VS Code blue accent
 * @param {boolean} [showSidebar=true] - Show the left activity bar strip
 * @param {boolean} [showMinimap=true] - Show a fake minimap on the right
 * @param {boolean} [showStatusBar=true] - Show the bottom status bar
 * @param {string} [theme="dark"] - "dark" | "light"
 * @param {number} [borderRadius=12] - Window corner radius
 * @param {number} [animateIn=0] - Frame delay for fade-in entrance
 * @param {React.ReactNode} [children] - Optional content to render inside the editor area
 * @param {string} [placeholderLabel="[ VS Code Recording ]"] - Label shown in empty area
 * @param {boolean} [showPlaceholderLabel=true] - Whether to show the placeholder label
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../../utils/easings";

const THEMES = {
  dark: {
    titleBar: "#3C3C3C",
    activityBar: "#333333",
    sidebarBg: "#252526",
    editorBg: "#1E1E1E",
    tabBar: "#2D2D2D",
    tabActive: "#1E1E1E",
    tabInactive: "#2D2D2D",
    tabText: "#CCCCCC",
    tabTextActive: "#FFFFFF",
    statusBar: "#007ACC",
    statusText: "#FFFFFF",
    minimapBg: "#1E1E1E",
    minimapLines: "rgba(255,255,255,0.06)",
    lineNumbers: "rgba(255,255,255,0.18)",
    border: "rgba(255,255,255,0.08)",
    trafficClose: "#FF5F57",
    trafficMin: "#FFBD2E",
    trafficMax: "#28CA41",
    placeholderText: "rgba(255,255,255,0.12)",
    placeholderBorder: "rgba(255,255,255,0.08)",
  },
  light: {
    titleBar: "#DDDDDD",
    activityBar: "#2C2C2C",
    sidebarBg: "#F3F3F3",
    editorBg: "#FFFFFF",
    tabBar: "#ECECEC",
    tabActive: "#FFFFFF",
    tabInactive: "#ECECEC",
    tabText: "#666666",
    tabTextActive: "#333333",
    statusBar: "#007ACC",
    statusText: "#FFFFFF",
    minimapBg: "#F8F8F8",
    minimapLines: "rgba(0,0,0,0.06)",
    lineNumbers: "rgba(0,0,0,0.2)",
    border: "rgba(0,0,0,0.1)",
    trafficClose: "#FF5F57",
    trafficMin: "#FFBD2E",
    trafficMax: "#28CA41",
    placeholderText: "rgba(0,0,0,0.1)",
    placeholderBorder: "rgba(0,0,0,0.06)",
  },
};

export const VSCodeWindow = ({
  width,
  height,
  fileName = "index.tsx",
  accentColor = "#007ACC",
  showSidebar = true,
  showMinimap = true,
  showStatusBar = true,
  theme = "dark",
  borderRadius = 12,
  animateIn = 0,
  children,
  placeholderLabel = "[ VS Code Recording ]",
  showPlaceholderLabel = true,
}) => {
  const frame = useCurrentFrame();
  const t = THEMES[theme] || THEMES.dark;

  // Entrance animation
  const f = Math.max(0, frame - animateIn);
  const progress = animateIn > 0 ? Math.min(1, f / 20) : 1;
  const eased = easeOutQuart(progress);

  const TITLE_BAR_H = 32;
  const TAB_BAR_H = 36;
  const STATUS_BAR_H = 24;
  const ACTIVITY_BAR_W = showSidebar ? 48 : 0;
  const MINIMAP_W = showMinimap ? 80 : 0;

  // Fake minimap lines
  const minimapLines = Array.from({ length: 40 }, (_, i) => ({
    y: i * 10 + 8,
    w: 20 + Math.sin(i * 2.3) * 30 + Math.cos(i * 1.7) * 20,
    opacity: 0.3 + Math.sin(i * 0.8) * 0.2,
  }));

  // Fake line numbers
  const lineCount = 30;

  return (
    <div
      style={{
        width: width || "100%",
        height: height || "100%",
        borderRadius,
        overflow: "hidden",
        boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 8px 24px rgba(0,0,0,0.4)",
        opacity: eased,
        transform: `scale(${0.96 + eased * 0.04}) translateY(${(1 - eased) * 20}px)`,
        display: "flex",
        flexDirection: "column",
        border: `1px solid ${t.border}`,
        position: "relative",
      }}
    >
      {/* ── Title Bar ─────────────────────────────────────────────────── */}
      <div
        style={{
          height: TITLE_BAR_H,
          backgroundColor: t.titleBar,
          display: "flex",
          alignItems: "center",
          paddingLeft: 12,
          paddingRight: 12,
          gap: 8,
          flexShrink: 0,
          userSelect: "none",
        }}
      >
        {/* Traffic lights */}
        <div style={{ display: "flex", gap: 6, alignItems: "center" }}>
          {[t.trafficClose, t.trafficMin, t.trafficMax].map((c, i) => (
            <div
              key={i}
              style={{
                width: 12,
                height: 12,
                borderRadius: "50%",
                backgroundColor: c,
                opacity: 0.9,
              }}
            />
          ))}
        </div>

        {/* Title */}
        <div
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: 12,
            color: theme === "dark" ? "rgba(255,255,255,0.5)" : "rgba(0,0,0,0.5)",
            fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
            letterSpacing: 0.3,
          }}
        >
          {fileName} — Visual Studio Code
        </div>
      </div>

      {/* ── Body (activity bar + editor + minimap) ─────────────────────── */}
      <div style={{ flex: 1, display: "flex", flexDirection: "row", overflow: "hidden", minHeight: 0 }}>

        {/* Activity Bar */}
        {showSidebar && (
          <div
            style={{
              width: ACTIVITY_BAR_W,
              backgroundColor: t.activityBar,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              paddingTop: 8,
              gap: 16,
              flexShrink: 0,
            }}
          >
            {/* Activity icons (simple rectangles) */}
            {[
              { h: 18, w: 18, active: true },
              { h: 16, w: 16, active: false },
              { h: 16, w: 16, active: false },
              { h: 16, w: 16, active: false },
            ].map((icon, i) => (
              <div
                key={i}
                style={{
                  width: icon.w,
                  height: icon.h,
                  borderRadius: 3,
                  backgroundColor: icon.active
                    ? "rgba(255,255,255,0.85)"
                    : "rgba(255,255,255,0.3)",
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        )}

        {/* Editor Area */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
          {/* Tab Bar */}
          <div
            style={{
              height: TAB_BAR_H,
              backgroundColor: t.tabBar,
              display: "flex",
              alignItems: "stretch",
              flexShrink: 0,
              borderBottom: `1px solid ${t.border}`,
            }}
          >
            {/* Active tab */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                paddingLeft: 16,
                paddingRight: 16,
                backgroundColor: t.tabActive,
                borderTop: `2px solid ${accentColor}`,
                gap: 8,
                minWidth: 120,
              }}
            >
              {/* File icon dot */}
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  backgroundColor: accentColor,
                  opacity: 0.8,
                }}
              />
              <span
                style={{
                  fontSize: 12,
                  color: t.tabTextActive,
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                {fileName}
              </span>
            </div>

            {/* Inactive tab */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                paddingLeft: 16,
                paddingRight: 16,
                backgroundColor: t.tabInactive,
                gap: 8,
                minWidth: 100,
                opacity: 0.6,
              }}
            >
              <span
                style={{
                  fontSize: 12,
                  color: t.tabText,
                  fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                  whiteSpace: "nowrap",
                }}
              >
                styles.css
              </span>
            </div>
          </div>

          {/* Editor Content */}
          <div
            style={{
              flex: 1,
              backgroundColor: t.editorBg,
              display: "flex",
              flexDirection: "row",
              overflow: "hidden",
              position: "relative",
            }}
          >
            {/* Line numbers gutter */}
            <div
              style={{
                width: 48,
                backgroundColor: t.editorBg,
                display: "flex",
                flexDirection: "column",
                paddingTop: 12,
                paddingRight: 8,
                gap: 2,
                flexShrink: 0,
                alignItems: "flex-end",
              }}
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div
                  key={i}
                  style={{
                    fontSize: 11,
                    lineHeight: "18px",
                    color: t.lineNumbers,
                    fontFamily: "'Fira Code', 'Cascadia Code', 'Consolas', monospace",
                    userSelect: "none",
                  }}
                >
                  {i + 1}
                </div>
              ))}
            </div>

            {/* Main editor placeholder / children */}
            <div
              style={{
                flex: 1,
                position: "relative",
                overflow: "hidden",
              }}
            >
              {children ? (
                children
              ) : (
                /* Placeholder — replace with actual screen recording */
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "column",
                    gap: 12,
                  }}
                >
                  {showPlaceholderLabel && (
                    <>
                      <div
                        style={{
                          border: `2px dashed ${t.placeholderBorder}`,
                          borderRadius: 8,
                          padding: "16px 32px",
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 8,
                        }}
                      >
                        <span
                          style={{
                            color: t.placeholderText,
                            fontSize: 14,
                            fontFamily: "'Fira Code', 'Cascadia Code', monospace",
                            letterSpacing: 1,
                            textAlign: "center",
                          }}
                        >
                          {placeholderLabel}
                        </span>
                        <span
                          style={{
                            color: t.placeholderText,
                            fontSize: 10,
                            fontFamily: "-apple-system, sans-serif",
                            opacity: 0.6,
                            textAlign: "center",
                          }}
                        >
                          composite your screen recording here
                        </span>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Minimap */}
            {showMinimap && (
              <div
                style={{
                  width: MINIMAP_W,
                  backgroundColor: t.minimapBg,
                  flexShrink: 0,
                  position: "relative",
                  overflow: "hidden",
                  borderLeft: `1px solid ${t.border}`,
                }}
              >
                <svg
                  width={MINIMAP_W}
                  height="100%"
                  style={{ position: "absolute", inset: 0 }}
                >
                  {minimapLines.map((line, i) => (
                    <rect
                      key={i}
                      x={8}
                      y={line.y}
                      width={Math.min(line.w, MINIMAP_W - 16)}
                      height={3}
                      rx={1}
                      fill={t.minimapLines}
                      opacity={line.opacity}
                    />
                  ))}
                  {/* Viewport indicator */}
                  <rect
                    x={0}
                    y={0}
                    width={MINIMAP_W}
                    height={80}
                    fill="rgba(255,255,255,0.04)"
                  />
                </svg>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ── Status Bar ────────────────────────────────────────────────── */}
      {showStatusBar && (
        <div
          style={{
            height: STATUS_BAR_H,
            backgroundColor: accentColor,
            display: "flex",
            alignItems: "center",
            paddingLeft: 12,
            paddingRight: 12,
            gap: 16,
            flexShrink: 0,
          }}
        >
          {["main", "TypeScript", "Ln 42, Col 18", "UTF-8"].map((item, i) => (
            <span
              key={i}
              style={{
                fontSize: 11,
                color: t.statusText,
                fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
                opacity: 0.9,
              }}
            >
              {item}
            </span>
          ))}
        </div>
      )}
    </div>
  );
};
