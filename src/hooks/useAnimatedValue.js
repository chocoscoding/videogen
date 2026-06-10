/**
 * useAnimatedValue
 *
 * A hook that returns an animated value between `from` and `to` over a
 * specified duration, with optional delay and easing function.
 *
 * @param {object} options
 * @param {number} options.from - Start value
 * @param {number} options.to - End value
 * @param {number} options.duration - Duration in frames
 * @param {number} [options.delay=0] - Frame delay before animation starts
 * @param {function} [options.easing] - Easing function (t: 0→1) => 0→1
 * @returns {number} Current animated value
 *
 * @example
 * const opacity = useAnimatedValue({ from: 0, to: 1, duration: 20 });
 * const y = useAnimatedValue({ from: 100, to: 0, duration: 30, delay: 10, easing: easeOutQuart });
 */

import { useCurrentFrame } from "remotion";
import { easeOutQuart } from "../utils/easings";

export const useAnimatedValue = ({
  from,
  to,
  duration,
  delay = 0,
  easing = easeOutQuart,
}) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);
  const progress = Math.min(1, f / duration);
  const eased = easing(progress);
  return from + (to - from) * eased;
};
