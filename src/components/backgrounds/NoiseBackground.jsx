/**
 * NoiseBackground
 *
 * DESCRIPTION:
 * A textured background with animated film grain / noise overlay. Adds organic
 * texture and warmth to flat color or gradient backgrounds. The noise animates
 * frame-by-frame for a "film grain" effect. Can be layered over any other
 * background component for added depth and texture.
 *
 * VISUAL CUE:
 * A subtle (or heavy) grain/noise texture over the background — like film grain
 * on analog footage or the texture of a printed poster. Makes digital content
 * feel more tactile and premium. Seen in vintage-aesthetic reels, documentary-
 * style content, and high-end brand videos.
 *
 * USE CASES:
 * - Vintage/retro aesthetic content
 * - Documentary-style reels
 * - Premium brand content (adds texture = adds perceived value)
 * - Layered over GradientBackground for a "printed poster" look
 * - Any scene where flat digital colors feel too sterile
 *
 * PROPS:
 * @param {string} [bgColor="#1A1A1A"] - Base background color
 * @param {string} [colorA] - Optional gradient start color
 * @param {string} [colorB] - Optional gradient end color
 * @param {number} [grainOpacity=0.08] - Grain overlay opacity (0-1)
 * @param {number} [grainSize=200] - SVG noise tile size (smaller = finer grain)
 * @param {boolean} [animate=true] - Animate grain (true = film grain, false = static)
 * @param {number} [animSpeed=2] - How many frames between grain updates
 * @param {number} [gradientAngle=135] - Gradient angle if using colorA/colorB
 */

import { useCurrentFrame } from "remotion";

export const NoiseBackground = ({
  bgColor = "#1A1A1A",
  colorA,
  colorB,
  grainOpacity = 0.08,
  grainSize = 200,
  animate = true,
  animSpeed = 2,
  gradientAngle = 135,
}) => {
  const frame = useCurrentFrame();

  // Change noise seed every `animSpeed` frames for film grain effect
  const noiseSeed = animate ? Math.floor(frame / animSpeed) : 0;

  const background =
    colorA && colorB
      ? `linear-gradient(${gradientAngle}deg, ${colorA} 0%, ${colorB} 100%)`
      : bgColor;

  // SVG turbulence filter for noise
  const filterId = `noise-${noiseSeed}`;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background,
        overflow: "hidden",
      }}
    >
      {/* SVG noise overlay */}
      <svg
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          opacity: grainOpacity,
          mixBlendMode: "overlay",
          pointerEvents: "none",
        }}
      >
        <defs>
          <filter id={filterId} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency={`${0.65 + (noiseSeed % 10) * 0.001}`}
              numOctaves="3"
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix type="saturate" values="0" in="noise" result="grayNoise" />
            <feBlend in="SourceGraphic" in2="grayNoise" mode="overlay" />
          </filter>
        </defs>
        <rect
          width="100%"
          height="100%"
          filter={`url(#${filterId})`}
          fill="white"
        />
      </svg>
    </div>
  );
};
