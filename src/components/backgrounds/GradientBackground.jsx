/**
 * GradientBackground
 *
 * DESCRIPTION:
 * An animated gradient background that slowly shifts angle and color stops over time.
 * Creates a living, breathing feel without being distracting.
 *
 * VISUAL CUE:
 * Smooth color gradient that subtly rotates or shifts. Seen in high-energy motivational
 * reels — the background feels alive while text stays readable. Works especially well
 * with dark-to-vibrant gradients (black → gold, navy → cyan).
 *
 * USE CASES:
 * - Hero/intro scenes for reels
 * - Motivational quote cards
 * - CTA (call-to-action) end screens
 * - Any scene needing visual energy without video footage
 *
 * PROPS:
 * @param {string} colorA - Start color of gradient (default: "#0A0A0A")
 * @param {string} colorB - End color of gradient (default: "#FFD700")
 * @param {string} [colorC] - Optional third color stop
 * @param {number} [angle=135] - Base gradient angle in degrees
 * @param {boolean} [animate=true] - Whether to slowly rotate the gradient
 * @param {number} [animateSpeed=0.3] - Degrees per frame rotation speed
 */

import { useCurrentFrame } from "remotion";

export const GradientBackground = ({
  colorA = "#0A0A0A",
  colorB = "#FFD700",
  colorC,
  angle = 135,
  animate = true,
  animateSpeed = 0.3,
}) => {
  const frame = useCurrentFrame();
  const currentAngle = animate ? angle + frame * animateSpeed : angle;
  const stops = colorC
    ? `${colorA} 0%, ${colorC} 50%, ${colorB} 100%`
    : `${colorA} 0%, ${colorB} 100%`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(${currentAngle}deg, ${stops})`,
      }}
    />
  );
};
