/**
 * Vignette
 *
 * DESCRIPTION:
 * Adds a darkened edge vignette to the frame — the classic cinematic look.
 * Darkens the corners and edges while keeping the center bright, naturally
 * drawing the viewer's eye to the center content. Can be animated to pulse.
 *
 * VISUAL CUE:
 * Dark gradient edges fading to transparent in the center — like a lens vignette
 * in photography. Subtle but powerful: makes any scene feel more cinematic and
 * professional. Often invisible to the viewer but always felt.
 *
 * USE CASES:
 * - Applied to EVERY scene as a base layer for cinematic quality
 * - Over video backgrounds to improve text readability
 * - Dramatic scenes where you want to focus attention
 * - Portrait/talking-head scenes
 *
 * PROPS:
 * @param {string} [color="#000000"] - Vignette color
 * @param {number} [opacity=0.6] - Vignette strength (0-1)
 * @param {number} [spread=60] - How far the vignette extends (% of frame)
 * @param {boolean} [animated=false] - Slowly pulse the vignette
 */

import { useCurrentFrame } from "remotion";

export const Vignette = ({
  color = "#000000",
  opacity = 0.6,
  spread = 60,
  animated = false,
}) => {
  const frame = useCurrentFrame();
  const pulseOpacity = animated
    ? opacity * (0.85 + Math.sin(frame * 0.05) * 0.15)
    : opacity;

  // Parse color to RGB for gradient
  const gradient = `radial-gradient(ellipse at center, transparent ${100 - spread}%, ${color} 100%)`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: gradient,
        opacity: pulseOpacity,
        pointerEvents: "none",
      }}
    />
  );
};
