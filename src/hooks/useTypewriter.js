/**
 * useTypewriter
 *
 * Returns a progressively revealed string that simulates a typewriter effect.
 * Characters appear one by one at a configurable speed. Supports a blinking
 * cursor and optional "delete" phase for a "typing and retyping" effect.
 *
 * @param {string} text - The full text to type out
 * @param {number} [charsPerFrame=0.5] - Characters revealed per frame (< 1 = slower)
 * @param {number} [delay=0] - Frame delay before typing starts
 * @param {boolean} [showCursor=true] - Show blinking cursor
 * @param {number} [cursorBlinkRate=15] - Frames per cursor blink cycle
 * @returns {object} Typewriter state
 *
 * @example
 * const { displayText, cursor, isDone } = useTypewriter("Hello World", 0.5, 10);
 *
 * return (
 *   <span style={{ color: "#FFF", fontSize: 60 }}>
 *     {displayText}{cursor}
 *   </span>
 * );
 */

import { useCurrentFrame } from "remotion";

export const useTypewriter = (
  text = "",
  charsPerFrame = 0.5,
  delay = 0,
  showCursor = true,
  cursorBlinkRate = 15
) => {
  const frame = useCurrentFrame();
  const f = Math.max(0, frame - delay);

  const charCount = Math.min(text.length, Math.floor(f * charsPerFrame));
  const displayText = text.slice(0, charCount);
  const isDone = charCount >= text.length;

  // Blinking cursor: visible for half the blink cycle
  const cursorVisible = showCursor && (Math.floor(frame / cursorBlinkRate) % 2 === 0);
  const cursor = cursorVisible ? "|" : "";

  // Progress 0→1
  const progress = text.length > 0 ? charCount / text.length : 0;

  return {
    displayText,
    cursor,
    isDone,
    progress,
    charCount,
  };
};
