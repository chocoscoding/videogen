/**
 * AudioTrack
 *
 * DESCRIPTION:
 * Plays an audio file synchronized with the video timeline. Supports volume
 * control, fade in/out, and looping. Uses Remotion's <Audio> component for
 * frame-accurate audio sync. This is the primary way to add music or SFX.
 *
 * VISUAL CUE:
 * No visual output — pure audio. Place this component anywhere in your
 * composition tree and it will play the audio in sync with the video.
 *
 * USE CASES:
 * - Background music track for the entire reel
 * - Sound effects at specific moments (whoosh, impact, ding)
 * - Voiceover narration
 * - Beat-synced audio for transitions
 * - Ambient sound design
 *
 * PROPS:
 * @param {string} src - Path or URL to the audio file
 * @param {number} [volume=1] - Volume level (0-1)
 * @param {number} [startFrom=0] - Frame offset to start audio from
 * @param {boolean} [loop=false] - Whether to loop the audio
 * @param {number} [fadeInDuration=0] - Frames to fade in
 * @param {number} [fadeOutDuration=0] - Frames to fade out before end
 * @param {number} [delay=0] - Frame delay before audio starts playing
 */

import { Audio, useCurrentFrame, useVideoConfig } from "remotion";

export const AudioTrack = ({
  src,
  volume = 1,
  startFrom = 0,
  loop = false,
  fadeInDuration = 0,
  fadeOutDuration = 0,
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const f = frame - delay;
  if (f < 0) return null;

  let currentVolume = volume;

  if (fadeInDuration > 0 && f < fadeInDuration) {
    currentVolume = volume * (f / fadeInDuration);
  }

  const fadeOutStart = durationInFrames - fadeOutDuration - delay;
  if (fadeOutDuration > 0 && f >= fadeOutStart) {
    currentVolume = volume * ((durationInFrames - delay - f) / fadeOutDuration);
  }

  currentVolume = Math.max(0, Math.min(1, currentVolume));

  return (
    <Audio
      src={src}
      volume={currentVolume}
      startFrom={startFrom}
      loop={loop}
    />
  );
};
