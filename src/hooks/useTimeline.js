/**
 * useTimeline
 *
 * The core timeline management hook. Defines named scenes with start frames
 * and durations, then provides helper functions to query the current scene,
 * get scene-local progress, and check if a scene is active.
 *
 * This is the recommended way to manage complex multi-scene compositions.
 * Instead of hardcoding frame numbers everywhere, define your timeline once
 * and reference scenes by name throughout your composition.
 *
 * @param {Array<{name: string, duration: number}>} scenes - Ordered scene definitions
 * @param {number} [startOffset=0] - Global frame offset (for nested sequences)
 * @returns {object} Timeline utilities
 *
 * @example
 * const tl = useTimeline([
 *   { name: "hook",   duration: 60 },
 *   { name: "body",   duration: 90 },
 *   { name: "stats",  duration: 75 },
 *   { name: "cta",    duration: 60 },
 * ]);
 *
 * // Get start frame for a scene (use in <Sequence from={tl.start("hook")}>)
 * tl.start("hook")   // → 0
 * tl.start("body")   // → 60
 * tl.start("stats")  // → 150
 *
 * // Get duration of a scene
 * tl.duration("hook") // → 60
 *
 * // Total video duration
 * tl.total // → 285
 *
 * // Check if a scene is currently active
 * tl.isActive("body") // → true/false based on current frame
 *
 * // Get 0→1 progress within a scene
 * tl.progress("body") // → 0.0 to 1.0
 */

import { useCurrentFrame } from "remotion";

export const useTimeline = (scenes, startOffset = 0) => {
  const frame = useCurrentFrame();

  // Build scene map with computed start frames
  const sceneMap = {};
  let cursor = startOffset;

  for (const scene of scenes) {
    sceneMap[scene.name] = {
      start: cursor,
      duration: scene.duration,
      end: cursor + scene.duration,
    };
    cursor += scene.duration;
  }

  const total = cursor - startOffset;

  /**
   * Get the start frame of a named scene.
   * Use this as the `from` prop of a <Sequence>.
   */
  const start = (name) => {
    if (!sceneMap[name]) {
      console.warn(`useTimeline: scene "${name}" not found`);
      return 0;
    }
    return sceneMap[name].start;
  };

  /**
   * Get the duration of a named scene.
   * Use this as the `durationInFrames` prop of a <Sequence>.
   */
  const duration = (name) => {
    if (!sceneMap[name]) return 0;
    return sceneMap[name].duration;
  };

  /**
   * Check if the current frame is within a named scene.
   */
  const isActive = (name) => {
    if (!sceneMap[name]) return false;
    const { start: s, end } = sceneMap[name];
    return frame >= s && frame < end;
  };

  /**
   * Get 0→1 progress within a named scene.
   * Returns 0 before the scene starts, 1 after it ends.
   */
  const progress = (name) => {
    if (!sceneMap[name]) return 0;
    const { start: s, duration: d } = sceneMap[name];
    return Math.min(1, Math.max(0, (frame - s) / d));
  };

  /**
   * Get the name of the currently active scene.
   */
  const currentScene = () => {
    for (const [name, data] of Object.entries(sceneMap)) {
      if (frame >= data.start && frame < data.end) return name;
    }
    return null;
  };

  /**
   * Get frame count relative to a scene's start.
   * Useful for delay calculations within a scene.
   */
  const localFrame = (name) => {
    if (!sceneMap[name]) return 0;
    return Math.max(0, frame - sceneMap[name].start);
  };

  return {
    start,
    duration,
    isActive,
    progress,
    currentScene,
    localFrame,
    total,
    scenes: sceneMap,
    frame,
  };
};
