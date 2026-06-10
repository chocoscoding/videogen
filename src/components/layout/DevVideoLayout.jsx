/**
 * DevVideoLayout
 *
 * DESCRIPTION:
 * The master layout component for developer/coding tutorial videos.
 * Automatically adapts between two modes based on the `reelMode` prop:
 *
 *  LANDSCAPE (16:9) — YouTube / standard video
 *  ┌──────────────────────────────────────────────────────┐
 *  │  [Top bar: chapter label + progress]                 │
 *  │  ┌──────────────────────────┐  ┌──────────────────┐  │
 *  │  │                          │  │                  │  │
 *  │  │   VS Code Window         │  │  Side Panel      │  │
 *  │  │   (screen recording      │  │  (title, text,   │  │
 *  │  │    placeholder)          │  │   stats, CTA)    │  │
 *  │  │                          │  │                  │  │
 *  │  └──────────────────────────┘  └──────────────────┘  │
 *  │  [Bottom bar: watermark + timestamp]                 │
 *  └──────────────────────────────────────────────────────┘
 *
 *  REEL (9:16) — Instagram / TikTok / YouTube Shorts
 *  ┌──────────────────┐
 *  │  [Top: title]    │
 *  │  ┌────────────┐  │
 *  │  │ VS Code    │  │
 *  │  │ Window     │  │
 *  │  └────────────┘  │
 *  │  [Bottom: text]  │
 *  └──────────────────┘
 *
 * PROPS:
 * @param {boolean} [reelMode=false] - Switch to 9:16 reel layout
 * @param {React.ReactNode} [topContent] - Content for the top bar area
 * @param {React.ReactNode} [sideContent] - Content for the right side panel (landscape only)
 * @param {React.ReactNode} [bottomContent] - Content for the bottom bar area
 * @param {React.ReactNode} [editorContent] - Content inside the VS Code window editor area
 * @param {string} [bgColor="#0F0F0F"] - Overall background color
 * @param {string} [accentColor="#007ACC"] - VS Code accent / brand color
 * @param {string} [fileName="index.tsx"] - File name shown in VS Code tab
 * @param {boolean} [showVSCode=true] - Whether to show the VS Code window
 * @param {string} [vsCodeTheme="dark"] - VS Code theme: "dark" | "light"
 * @param {number} [vsCodeAnimateIn=0] - Frame to animate VS Code window in
 * @param {number} [editorWidthRatio=0.62] - Fraction of width for editor (landscape)
 * @param {string} [placeholderLabel="[ VS Code Recording ]"] - Placeholder text
 */

import { useVideoConfig } from "remotion";
import { VSCodeWindow } from "./VSCodeWindow";

export const DevVideoLayout = ({
  reelMode = false,
  topContent,
  sideContent,
  bottomContent,
  editorContent,
  bgColor = "#0F0F0F",
  accentColor = "#007ACC",
  fileName = "index.tsx",
  showVSCode = true,
  vsCodeTheme = "dark",
  vsCodeAnimateIn = 0,
  editorWidthRatio = 0.62,
  placeholderLabel = "[ VS Code Recording ]",
}) => {
  const { width, height } = useVideoConfig();
  const isReel = reelMode || height > width;

  // ── Shared padding values ──────────────────────────────────────────────────
  const PAD = isReel ? 32 : 40;
  const TOP_BAR_H = isReel ? 120 : 72;
  const BOTTOM_BAR_H = isReel ? 0 : 56;

  if (isReel) {
    // ── REEL LAYOUT (9:16) ─────────────────────────────────────────────────
    const REEL_TOP_H = topContent ? 200 : 0;
    const REEL_BOTTOM_H = bottomContent ? 260 : 0;
    const editorH = height - REEL_TOP_H - REEL_BOTTOM_H - PAD * 2;

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: bgColor,
          display: "flex",
          flexDirection: "column",
          padding: PAD,
          gap: 24,
          boxSizing: "border-box",
        }}
      >
        {/* Top content */}
        {topContent && (
          <div
            style={{
              height: REEL_TOP_H,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {topContent}
          </div>
        )}

        {/* VS Code Window */}
        {showVSCode && (
          <div style={{ flex: 1, minHeight: 0 }}>
            <VSCodeWindow
              fileName={fileName}
              accentColor={accentColor}
              theme={vsCodeTheme}
              animateIn={vsCodeAnimateIn}
              showMinimap={false}
              showSidebar={true}
              borderRadius={10}
              placeholderLabel={placeholderLabel}
            >
              {editorContent}
            </VSCodeWindow>
          </div>
        )}

        {/* Bottom content */}
        {bottomContent && (
          <div
            style={{
              height: REEL_BOTTOM_H,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {bottomContent}
          </div>
        )}
      </div>
    );
  }

  // ── LANDSCAPE LAYOUT (16:9) ──────────────────────────────────────────────
  const innerH = height - TOP_BAR_H - BOTTOM_BAR_H - PAD * 2;
  const innerW = width - PAD * 2;
  const editorW = Math.round(innerW * editorWidthRatio);
  const sideW = innerW - editorW - 32; // 32px gap

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: bgColor,
        display: "flex",
        flexDirection: "column",
        boxSizing: "border-box",
      }}
    >
      {/* ── Top Bar ─────────────────────────────────────────────────────── */}
      <div
        style={{
          height: TOP_BAR_H,
          paddingLeft: PAD,
          paddingRight: PAD,
          display: "flex",
          alignItems: "center",
          flexShrink: 0,
        }}
      >
        {topContent}
      </div>

      {/* ── Main Content Row ─────────────────────────────────────────────── */}
      <div
        style={{
          flex: 1,
          paddingLeft: PAD,
          paddingRight: PAD,
          display: "flex",
          flexDirection: "row",
          gap: 32,
          minHeight: 0,
        }}
      >
        {/* VS Code Window */}
        {showVSCode && (
          <div style={{ width: editorW, flexShrink: 0 }}>
            <VSCodeWindow
              fileName={fileName}
              accentColor={accentColor}
              theme={vsCodeTheme}
              animateIn={vsCodeAnimateIn}
              showMinimap={true}
              showSidebar={true}
              borderRadius={10}
              placeholderLabel={placeholderLabel}
            >
              {editorContent}
            </VSCodeWindow>
          </div>
        )}

        {/* Side Panel */}
        {sideContent && (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              gap: 24,
              minWidth: 0,
            }}
          >
            {sideContent}
          </div>
        )}
      </div>

      {/* ── Bottom Bar ───────────────────────────────────────────────────── */}
      {BOTTOM_BAR_H > 0 && (
        <div
          style={{
            height: BOTTOM_BAR_H,
            paddingLeft: PAD,
            paddingRight: PAD,
            display: "flex",
            alignItems: "center",
            flexShrink: 0,
          }}
        >
          {bottomContent}
        </div>
      )}
    </div>
  );
};
