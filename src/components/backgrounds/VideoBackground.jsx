/**
 * VideoBackground
 *
 * DESCRIPTION:
 * Plays a video file as a full-bleed background. Supports overlay tinting,
 * blur, and brightness controls to ensure foreground text remains readable.
 * Uses Remotion's <Video> component for frame-accurate sync.
 *
 * VISUAL CUE:
 * Full-screen video footage playing behind content — the most common pattern
 * in lifestyle, travel, and motivational reels. The overlay darkens the footage
 * so white text pops. Often seen with slow-motion B-roll or looping stock footage.
 *
 * USE CASES:
 * - B-roll footage behind talking-head quotes
 * - Lifestyle/travel reel backgrounds
 * - Product showcase with ambient video
 * - Any scene where real-world footage adds context
 *
 * PROPS:
 * @param {string} src - Path or URL to the video file
 * @param {number} [overlayOpacity=0.5] - Darkness of the overlay (0=none, 1=black)
 * @param {string} [overlayColor="#000000"] - Color of the overlay tint
 * @param {number} [blur=0] - CSS blur in pixels applied to the video
 * @param {number} [brightness=1] - CSS brightness filter (1=normal, 0.5=darker)
 * @param {number} [startFrom=0] - Frame offset to start the video from
 * @param {boolean} [muted=true] - Whether to mute the video (use AudioTrack instead)
 * @param {string} [objectFit="cover"] - CSS object-fit for the video element
 */

import { Video } from "remotion";

export const VideoBackground = ({
  src,
  overlayOpacity = 0.5,
  overlayColor = "#000000",
  blur = 0,
  brightness = 1,
  startFrom = 0,
  muted = true,
  objectFit = "cover",
}) => {
  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <Video
        src={src}
        startFrom={startFrom}
        muted={muted}
        style={{
          width: "100%",
          height: "100%",
          objectFit,
          filter: `blur(${blur}px) brightness(${brightness})`,
        }}
      />
      {overlayOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: overlayColor,
            opacity: overlayOpacity,
          }}
        />
      )}
    </div>
  );
};
