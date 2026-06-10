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
 * npx remotion still src/index.jsx ReelThumbnailComp out/thumb.jpg --frame=0
 */

import { Composition } from "remotion";
import { MotivationalReel } from "./compositions/MotivationalReel";
import { ReelThumbnailComp } from "./compositions/ReelThumbnailComp";
import { YoutubeThumbnailComp } from "./compositions/YoutubeThumbnailComp";
import { CodeTutorial } from "./compositions/CodeTutorial";
import { VIDEO_FORMATS } from "./utils/timing";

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

      <Composition
        id="CodeTutorialReel"
        component={CodeTutorial}
        durationInFrames={300}
        fps={30}
        width={VIDEO_FORMATS.reel.width}
        height={VIDEO_FORMATS.reel.height}
        defaultProps={{
          title: "BUILD A REACT APP",
          subtitle: "In under 60 seconds",
          accentWord: "REACT",
        }}
      />

      <Composition
        id="CodeTutorialLandscape"
        component={CodeTutorial}
        durationInFrames={300}
        fps={30}
        width={VIDEO_FORMATS.landscape.width}
        height={VIDEO_FORMATS.landscape.height}
        defaultProps={{
          title: "BUILD A REACT APP",
          subtitle: "In under 60 seconds",
          accentWord: "REACT",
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
