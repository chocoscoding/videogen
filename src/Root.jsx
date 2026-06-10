/**
 * Root.jsx — Remotion Composition Registry
 *
 * Register ALL your compositions here. Each <Composition> entry defines:
 * - id: Unique identifier (used in CLI render commands)
 * - component: The React component to render
 * - durationInFrames: Total length of the video
 * - fps: Frames per second
 * - width/height: Output resolution
 *
 * VIDEO FORMAT REFERENCE:
 * ┌─────────────────────────────────────────────────────────┐
 * │ Format          │ Width  │ Height │ Aspect │ Use Case   │
 * ├─────────────────────────────────────────────────────────┤
 * │ Reel/Short      │ 1080   │ 1920   │ 9:16   │ IG/TT/YT  │
 * │ Square          │ 1080   │ 1080   │ 1:1    │ IG Feed    │
 * │ Landscape       │ 1920   │ 1080   │ 16:9   │ YouTube    │
 * │ Reel Thumbnail  │ 1080   │ 1920   │ 9:16   │ IG Cover   │
 * │ YT Thumbnail    │ 1280   │ 720    │ 16:9   │ YouTube    │
 * └─────────────────────────────────────────────────────────┘
 *
 * RENDER COMMANDS:
 * npx remotion render src/index.jsx MotivationalReel out/reel.mp4
 * npx remotion render src/index.jsx TechReel out/tech-reel.mp4
 * npx remotion render src/index.jsx BusinessReel out/business-reel.mp4
 * npx remotion render src/index.jsx LifestyleReel out/lifestyle-reel.mp4
 * npx remotion still src/index.jsx ReelThumbnailComp out/thumb.jpg --frame=0
 * npx remotion still src/index.jsx YoutubeThumbnailComp out/yt-thumb.jpg --frame=0
 */

import { Composition } from "remotion";

// ─── Compositions ─────────────────────────────────────────────────────────────
import { MotivationalReel } from "./compositions/MotivationalReel";
import { TechReel } from "./compositions/TechReel";
import { BusinessReel } from "./compositions/BusinessReel";
import { LifestyleReel } from "./compositions/LifestyleReel";

// ─── Thumbnails ───────────────────────────────────────────────────────────────
import { ReelThumbnailComp } from "./compositions/ReelThumbnailComp";
import { YoutubeThumbnailComp } from "./compositions/YoutubeThumbnailComp";

// ─── Utils ────────────────────────────────────────────────────────────────────
import { VIDEO_FORMATS } from "./utils/timing";

export const RemotionRoot = () => {
  return (
    <>
      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* REELS (9:16 vertical — Instagram, TikTok, YouTube Shorts)          */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Motivational — dark gold, particles, quote, stats, bullet list */}
      <Composition
        id="MotivationalReel"
        component={MotivationalReel}
        durationInFrames={420}
        fps={30}
        width={VIDEO_FORMATS.reel.width}
        height={VIDEO_FORMATS.reel.height}
        defaultProps={{}}
      />

      {/* Tech — neon cyber, glitch text, grid bg, circular progress, cards */}
      <Composition
        id="TechReel"
        component={TechReel}
        durationInFrames={300}
        fps={30}
        width={VIDEO_FORMATS.reel.width}
        height={VIDEO_FORMATS.reel.height}
        defaultProps={{}}
      />

      {/* Business — dark gold, mask reveal, stat counters, quote, steps */}
      <Composition
        id="BusinessReel"
        component={BusinessReel}
        durationInFrames={390}
        fps={30}
        width={VIDEO_FORMATS.reel.width}
        height={VIDEO_FORMATS.reel.height}
        defaultProps={{}}
      />

      {/* Lifestyle — morph bg, word highlight, info cards, emoji rain */}
      <Composition
        id="LifestyleReel"
        component={LifestyleReel}
        durationInFrames={300}
        fps={30}
        width={VIDEO_FORMATS.reel.width}
        height={VIDEO_FORMATS.reel.height}
        defaultProps={{}}
      />

      {/* ═══════════════════════════════════════════════════════════════════ */}
      {/* THUMBNAILS (static still frames)                                   */}
      {/* ═══════════════════════════════════════════════════════════════════ */}

      {/* Reel Thumbnail — 9:16 for Instagram/TikTok cover */}
      <Composition
        id="ReelThumbnailComp"
        component={ReelThumbnailComp}
        durationInFrames={1}
        fps={30}
        width={VIDEO_FORMATS.reelThumbnail.width}
        height={VIDEO_FORMATS.reelThumbnail.height}
        defaultProps={{
          title: "YOUR TITLE",
          subtitle: "Supporting subtitle text",
          accentColor: "#FFD700",
        }}
      />

      {/* YouTube Thumbnail — 16:9 for YouTube */}
      <Composition
        id="YoutubeThumbnailComp"
        component={YoutubeThumbnailComp}
        durationInFrames={1}
        fps={30}
        width={VIDEO_FORMATS.thumbnail.width}
        height={VIDEO_FORMATS.thumbnail.height}
        defaultProps={{
          title: "WATCH THIS",
          subtitle: "You won't believe what happened",
          accentColor: "#FF0000",
        }}
      />
    </>
  );
};
