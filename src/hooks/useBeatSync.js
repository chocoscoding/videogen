/**
 * useBeatSync
 *
 * Synchronizes animations to a musical beat (BPM). Returns a 0→1 pulse value
 * that peaks on each beat, plus utilities for beat-aligned timing.
 * Use this to create music-driven animations that feel locked to the rhythm.
 *
 * @param {number} bpm - Beats per minute of the music track
 * @param {number} [fps=30] - Frames per second (should match composition fps)
 * @param {number} [offset=0] - Frame offset to align beat 1 with the music
 * @param {number} [subdivision=1] - Beat subdivision (1=quarter, 2=eighth, 0.5=half)
 * @returns {object} Beat sync utilities
 *
 * @example
 * // For a 120 BPM track at 30fps:
 * const beat = useBeatSync(120, 30);
 *
 * // Pulse value (0→1→0) that peaks on each beat
 * beat.pulse          // → 0.0 to 1.0
 *
 * // True on the exact frame of each beat
 * beat.isOnBeat       // → boolean
 *
 * // Which beat number we're on (1-indexed)
 * beat.beatNumber     // → 1, 2, 3, 4, 1, 2, ...
 *
 * // Progress within the current beat (0→1)
 * beat.beatProgress   // → 0.0 to 1.0
 *
 * // Scale value for a "pump" effect (1.0 → 1.05 on beat)
 * beat.pumpScale      // → 1.0 to 1.05
 *
 * // Use for flash/strobe on beat
 * const flashOpacity = beat.pulse * 0.3;
 *
 * // Use for scale pump
 * <div style={{ transform: `scale(${beat.pumpScale})` }}>
 */

import { useCurrentFrame, useVideoConfig } from "remotion";

export const useBeatSync = (bpm, fps, offset = 0, subdivision = 1) => {
  const frame = useCurrentFrame();
  const config = useVideoConfig();
  const actualFps = fps ?? config.fps;

  // Frames per beat
  const framesPerBeat = (actualFps * 60) / (bpm * subdivision);

  // Current position within the beat cycle
  const adjustedFrame = Math.max(0, frame - offset);
  const beatProgress = (adjustedFrame % framesPerBeat) / framesPerBeat;

  // Beat number (1-indexed, resets every 4 beats for bar tracking)
  const totalBeats = Math.floor(adjustedFrame / framesPerBeat);
  const beatNumber = (totalBeats % 4) + 1;

  // True on the first frame of each beat
  const isOnBeat = adjustedFrame % framesPerBeat < 1;

  // Pulse: sharp attack, exponential decay (like a kick drum envelope)
  // Peaks at 1.0 on beat, decays to 0 by next beat
  const pulse = Math.pow(1 - beatProgress, 2);

  // Smooth pulse: sine wave (softer, more musical)
  const smoothPulse = (Math.cos(beatProgress * Math.PI * 2) + 1) / 2;

  // Scale pump: subtle scale increase on beat (great for text/elements)
  const pumpScale = 1 + pulse * 0.05;

  // Brightness pulse: for glow/brightness effects
  const brightnessPulse = 1 + pulse * 0.3;

  // Bar progress: 0→1 over 4 beats
  const barProgress = (adjustedFrame % (framesPerBeat * 4)) / (framesPerBeat * 4);

  return {
    pulse,
    smoothPulse,
    isOnBeat,
    beatNumber,
    beatProgress,
    pumpScale,
    brightnessPulse,
    barProgress,
    framesPerBeat,
    totalBeats,
  };
};
