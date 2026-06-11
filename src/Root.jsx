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
 * npx remotion render src/index.jsx CodingTutorialVideo out/tutorial.mp4
 * npx remotion render src/index.jsx CodingTutorialReel out/tutorial-reel.mp4
 * npx remotion still src/index.jsx ReelThumbnailComp out/thumb.jpg --frame=0
 */

import { Composition } from "remotion";
import { MotivationalReel } from "./compositions/MotivationalReel";
import { ReelThumbnailComp } from "./compositions/ReelThumbnailComp";
import { YoutubeThumbnailComp } from "./compositions/YoutubeThumbnailComp";
import { CodingTutorialVideo, TOTAL_FRAMES } from "./compositions/CodingTutorialVideo";
import { DSAlgorithmVideo, DS_TOTAL_FRAMES } from "./compositions/DSAlgorithmVideo";
import { VIDEO_FORMATS } from "./utils/timing";

// ─── Shared defaultProps for CodingTutorialVideo ─────────────────────────────
// Edit these to customize the video content without touching the composition.
const TUTORIAL_DEFAULT_PROPS = {
  accentColor: "#007ACC",
  bgColor: "#0F0F0F",
  brandName: "@devbrand",
  videoTitle: "Build a Full-Stack App in 10 Minutes",
  videoSubtitle: "React + Node.js + TypeScript",
  fileName: "App.tsx",
  vsCodeTheme: "dark",
  whatYoullBuild: [
    "REST API with Express + TypeScript",
    "React frontend with hooks",
    "Type-safe data fetching",
    "Deploy to Vercel in 60 seconds",
  ],
  keyInsightQuote: "The best code is the code you don't have to debug at 2am.",
  keyInsightAuthor: "Every Senior Developer",
  ctaText: "Found This Helpful?",
  ctaSubtext: "Drop a like and subscribe — it helps more than you know.",
};

export const RemotionRoot = () => {
  return (
    <>
      {/* ─── REELS ──────────────────────────────────────────────────── */}

      <Composition
        id="MotivationalReel"
        component={MotivationalReel}
        durationInFrames={420}  // 14 seconds @ 30fps
        fps={30}
        width={VIDEO_FORMATS.reel.width}
        height={VIDEO_FORMATS.reel.height}
        defaultProps={{}}
      />

      {/* ─── CODING TUTORIAL VIDEOS ─────────────────────────────────── */}

      {/*
        CodingTutorialVideo — 16:9 YouTube landscape format
        The VS Code window is a placeholder container — composite your
        actual screen recording on top in your video editor.

        Render: npx remotion render src/index.jsx CodingTutorialVideo out/tutorial.mp4
      */}
      <Composition
        id="CodingTutorialVideo"
        component={CodingTutorialVideo}
        durationInFrames={TOTAL_FRAMES}   // 750f = 25s @ 30fps
        fps={30}
        width={VIDEO_FORMATS.landscape.width}   // 1920
        height={VIDEO_FORMATS.landscape.height} // 1080
        defaultProps={{
          ...TUTORIAL_DEFAULT_PROPS,
          reelMode: false,
        }}
      />

      {/*
        CodingTutorialReel — 9:16 reel/short variant of the same video.
        Same component, same scenes — layout automatically adapts to portrait.
        Use this to repurpose your YouTube video as an Instagram/TikTok reel.

        Render: npx remotion render src/index.jsx CodingTutorialReel out/tutorial-reel.mp4
      */}
      <Composition
        id="CodingTutorialReel"
        component={CodingTutorialVideo}
        durationInFrames={TOTAL_FRAMES}   // 750f = 25s @ 30fps
        fps={30}
        width={VIDEO_FORMATS.reel.width}   // 1080
        height={VIDEO_FORMATS.reel.height} // 1920
        defaultProps={{
          ...TUTORIAL_DEFAULT_PROPS,
          reelMode: true,
        }}
      />

      {/* ─── JS DATA STRUCTURES & ALGORITHMS ───────────────────────── */}

      {/*
        DSAlgorithmVideo — 16:9 YouTube landscape format
        Full 44-second tutorial covering Arrays, Linked Lists, Trees,
        Hash Maps, Stacks, Queues, and Graph BFS with live animations.

        Render: npx remotion render src/index.jsx DSAlgorithmVideo out/ds-video.mp4
      */}
      <Composition
        id="DSAlgorithmVideo"
        component={DSAlgorithmVideo}
        durationInFrames={DS_TOTAL_FRAMES}   // 1320f = 44s @ 30fps
        fps={30}
        width={VIDEO_FORMATS.landscape.width}   // 1920
        height={VIDEO_FORMATS.landscape.height} // 1080
        defaultProps={{
          accentColor: "#00D4FF",
          bgColor: "#0A0E1A",
          brandName: "@jsmastery",
          reelMode: false,
        }}
      />

      {/*
        DSAlgorithmReel — 9:16 portrait/reel variant of the same video.
        Layout auto-adapts to portrait. Use for Instagram/TikTok/YouTube Shorts.

        Render: npx remotion render src/index.jsx DSAlgorithmReel out/ds-reel.mp4
      */}
      <Composition
        id="DSAlgorithmReel"
        component={DSAlgorithmVideo}
        durationInFrames={DS_TOTAL_FRAMES}   // 1320f = 44s @ 30fps
        fps={30}
        width={VIDEO_FORMATS.reel.width}   // 1080
        height={VIDEO_FORMATS.reel.height} // 1920
        defaultProps={{
          accentColor: "#00D4FF",
          bgColor: "#0A0E1A",
          brandName: "@jsmastery",
          reelMode: true,
        }}
      />

      {/* ─── THUMBNAILS ─────────────────────────────────────────────── */}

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
