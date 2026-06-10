/**
 * ShakeEffect
 *
 * DESCRIPTION:
 * Applies a camera shake / screen shake effect to its children. The shake
 * is deterministic (same every render) and can be triggered at specific frames.
 * Intensity and duration are configurable. Creates impact and energy.
 *
 * VISUAL CUE:
 * The entire frame (or a specific element) rapidly vibrates/shakes — like a
 * camera impact or explosion. Lasts 10-30 frames. Creates a visceral, physical
 * feeling of impact. Seen in action, sports, and dramatic reveal content.
 *
 * USE CASES:
 * - Impact moments (stat reveal, dramatic number)
 * - Beat drops in music-driven reels
 * - "Explosion" or dramatic reveal effects
 * - Sports/action content emphasis
 * - Emphasizing a shocking fact or statistic
 *
 * PROPS:
 * @param {React.ReactNode} children - Content to shake
 * @param {number} [startFrame=0] - Frame when shake begins
 * @param {number} [duration=20] - How many frames the shake lasts
 * @param {number} [intensity=15] - Maximum shake offset in px
 * @param {number} [decay=0.8] - How quickly shake decays (0-1, higher = slower decay)
 */

import { useCurrentFrame } from "remotion";

const seededRandom = (seed) => {
  const x = Math.sin(seed + 1) * 10000;
  return x - Math.floor(x);
};

export const ShakeEffect = ({
  children,
  startFrame = 0,
  duration = 20,
  intensity = 15,
  decay = 0.8,
}) => {
  const frame = useCurrentFrame();
  const f = frame - startFrame;

  let translateX = 0;
  let translateY = 0;
  let rotation = 0;

  if (f >= 0 && f < duration) {
    const decayFactor = Math.pow(decay, f);
    const currentIntensity = intensity * decayFactor;

    translateX = (seededRandom(f * 3.7) * 2 - 1) * currentIntensity;
    translateY = (seededRandom(f * 5.3) * 2 - 1) * currentIntensity * 0.6;
    rotation = (seededRandom(f * 7.1) * 2 - 1) * currentIntensity * 0.3;
  }

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        transform: `translate(${translateX}px, ${translateY}px) rotate(${rotation}deg)`,
      }}
    >
      {children}
    </div>
  );
};
