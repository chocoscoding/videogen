/**
 * Timing utilities for Remotion compositions.
 * Converts between frames, seconds, and provides scene timing helpers.
 *
 * USAGE:
 * import { secToFrames, SCENE_DURATIONS, VIDEO_FORMATS } from "../utils/timing";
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
 * Build a sequential timeline from an array of scene durations.
 * Returns an array of { start, duration, end } objects.
 *
 * @param {number[]} durations - Array of scene durations in frames
 * @param {number} [offset=0] - Starting frame offset
 * @returns {Array<{start: number, duration: number, end: number}>}
 *
 * @example
 * const scenes = buildTimeline([60, 90, 75, 60]);
 * // scenes[0] = { start: 0,   duration: 60, end: 60  }
 * // scenes[1] = { start: 60,  duration: 90, end: 150 }
 * // scenes[2] = { start: 150, duration: 75, end: 225 }
 * // scenes[3] = { start: 225, duration: 60, end: 285 }
 *
 * // Use in JSX:
 * <Sequence from={scenes[0].start} durationInFrames={scenes[0].duration}>
 */
export const buildTimeline = (durations, offset = 0) => {
  let cursor = offset;
  return durations.map((duration) => {
    const scene = { start: cursor, duration, end: cursor + duration };
    cursor += duration;
    return scene;
  });
};

/**
 * Get total duration from a buildTimeline result.
 * @param {Array<{end: number}>} timeline - Result of buildTimeline()
 * @returns {number} Total frames
 */
export const totalDuration = (timeline) =>
  timeline.length > 0 ? timeline[timeline.length - 1].end : 0;

/**
 * Standard scene durations for social media formats.
 * All values in frames at 30fps.
 *
 * QUICK REFERENCE:
 * 30f  = 1s   — very quick flash/cut
 * 45f  = 1.5s — fast reveal
 * 60f  = 2s   — standard title card
 * 90f  = 3s   — body text reading time
 * 120f = 4s   — longer reading time
 * 150f = 5s   — extended scene
 * 180f = 6s   — slow, deliberate scene
 */
export const SCENE_DURATIONS = {
  flash: 20,          // 0.67s — single frame flash/impact
  flashCard: 45,      // 1.5s — quick fact/stat reveal
  titleCard: 60,      // 2s — main title hold
  bodyText: 90,       // 3s — body copy reading time
  longBody: 120,      // 4s — longer reading time
  transition: 20,     // ~0.67s — cut/wipe transition
  logoSting: 45,      // 1.5s — logo reveal
  callToAction: 75,   // 2.5s — CTA hold
  intro: 30,          // 1s — quick intro beat
  outro: 60,          // 2s — outro/end card
  countdown: 90,      // 3s — 3-2-1 countdown
  statReveal: 75,     // 2.5s — animated stat counter
  quoteCard: 100,     // 3.3s — quote reading time
};

/**
 * Standard video format configs.
 *
 * FORMATS:
 * reel          — 9:16 vertical (Instagram Reels, TikTok, YouTube Shorts)
 * square        — 1:1 (Instagram Feed, Facebook)
 * landscape     — 16:9 (YouTube, LinkedIn, Twitter)
 * thumbnail     — 16:9 still (YouTube thumbnail)
 * reelThumbnail — 9:16 still (Instagram Reel cover)
 */
export const VIDEO_FORMATS = {
  reel: { width: 1080, height: 1920, fps: 30 },
  square: { width: 1080, height: 1080, fps: 30 },
  landscape: { width: 1920, height: 1080, fps: 30 },
  thumbnail: { width: 1280, height: 720, fps: 1 },
  reelThumbnail: { width: 1080, height: 1920, fps: 1 },
};

/**
 * Common BPM values for music-driven content.
 * Use with useBeatSync hook.
 */
export const BPM = {
  slow: 70,       // Slow, emotional content
  medium: 100,    // Standard pop/hip-hop
  upbeat: 120,    // Energetic, motivational
  fast: 140,      // High-energy, sports, action
  veryFast: 160,  // EDM, extreme sports
};
