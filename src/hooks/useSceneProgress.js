/**
 * useSceneProgress
 *
 * Returns the current scene's progress as a 0→1 value, plus helper
 * values for common animation patterns.
 *
 * @returns {object}
 * @returns {number} progress - 0 to 1 linear progress through the scene
 * @returns {number} frame - Current frame
 * @returns {number} durationInFrames - Total scene duration
 * @returns {boolean} isFirstHalf - True if in first 50% of scene
 * @returns {boolean} isSecondHalf - True if in second 50% of scene
 * @returns {number} secondsElapsed - Seconds elapsed in scene
 *
 * @example
 * const { progress, isFirstHalf } = useSceneProgress();
 * const opacity = isFirstHalf ? progress * 2 : 1;
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const useSceneProgress = () => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();

  const progress = frame / durationInFrames;

  return {
    progress,
    frame,
    durationInFrames,
    fps,
    isFirstHalf: progress < 0.5,
    isSecondHalf: progress >= 0.5,
    secondsElapsed: frame / fps,
    isNearEnd: progress > 0.8,
    isNearStart: progress < 0.2,
  };
};
