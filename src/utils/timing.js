/**
 * Timing utilities for Remotion compositions.
 * Converts between frames, seconds, and provides scene timing helpers.
 */

/** Convert seconds to frames at a given FPS (default 30) */
export const secToFrames = (seconds, fps = 30) => Math.round(seconds * fps);

/** Convert frames to seconds */
export const framesToSec = (frames, fps = 30) => frames / fps;

/**
 * Create a stagger offset for sequential animations.
 * @param {number} index - Element index in the sequence
 * @param {number} staggerFrames - Frames between each element's start
 * @returns {number} Frame offset for this element
 */
export const stagger = (index, staggerFrames = 5) => index * staggerFrames;

/**
 * Returns a normalized 0→1 progress value for a given frame window.
 * Clamps to [0, 1] so it's safe to use directly.
 * @param {number} frame - Current frame from useCurrentFrame()
 * @param {number} startFrame - When the animation begins
 * @param {number} durationFrames - How long the animation lasts
 */
export const progress = (frame, startFrame, durationFrames) =>
  Math.min(1, Math.max(0, (frame - startFrame) / durationFrames));

/**
 * Standard scene durations for social media formats.
 * All values in frames at 30fps.
 */
export const SCENE_DURATIONS = {
  flashCard: 45,      // 1.5s — quick fact/stat reveal
  titleCard: 60,      // 2s — main title hold
  bodyText: 90,       // 3s — body copy reading time
  longBody: 120,      // 4s — longer reading time
  transition: 20,     // ~0.67s — cut/wipe transition
  logoSting: 45,      // 1.5s — logo reveal
  callToAction: 75,   // 2.5s — CTA hold
  intro: 30,          // 1s — quick intro beat
  outro: 60,          // 2s — outro/end card
};

/**
 * Standard video format configs.
 */
export const VIDEO_FORMATS = {
  reel: { width: 1080, height: 1920, fps: 30 },
  square: { width: 1080, height: 1080, fps: 30 },
  landscape: { width: 1920, height: 1080, fps: 30 },
  thumbnail: { width: 1280, height: 720, fps: 1 },
  reelThumbnail: { width: 1080, height: 1920, fps: 1 },
};
