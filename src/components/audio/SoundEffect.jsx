/**
 * SoundEffect
 *
 * DESCRIPTION:
 * Plays a short sound effect at a specific frame. Designed for one-shot SFX
 * like whooshes, impacts, dings, and transitions. Uses react-sound for
 * lightweight playback without Remotion's timeline sync overhead.
 *
 * VISUAL CUE:
 * No visual output — pure audio trigger. Place at the frame where you want
 * the sound to fire. Multiple SoundEffect components can be placed at
 * different frames for complex sound design.
 *
 * USE CASES:
 * - Whoosh sound on text slide-in
 * - Impact sound on stat reveal
 * - Ding/chime on bullet list item appearance
 * - Transition sound effects
 * - UI feedback sounds
 *
 * PROPS:
 * @param {string} src - Path to the sound file
 * @param {number} [triggerFrame=0] - Frame at which to play the sound
 * @param {number} [volume=1] - Volume (0-1)
 * @param {number} [playbackRate=1] - Playback speed (0.5 = half speed, 2 = double)
 */

import { useCurrentFrame } from "remotion";
import { Audio } from "remotion";

export const SoundEffect = ({
  src,
  triggerFrame = 0,
  volume = 1,
  playbackRate = 1,
}) => {
  const frame = useCurrentFrame();

  // Only render the Audio component at and after the trigger frame
  if (frame < triggerFrame) return null;

  const startFrom = 0;
  const framesSinceTrigger = frame - triggerFrame;

  return (
    <Audio
      src={src}
      volume={volume}
      startFrom={startFrom}
      playbackRate={playbackRate}
    />
  );
};
