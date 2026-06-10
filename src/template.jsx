/**
 * ╔══════════════════════════════════════════════════════════════════════════════╗
 * ║                    VIDEO COMPOSITION TEMPLATE v2                            ║
 * ║                                                                              ║
 * ║  HOW TO USE:                                                                 ║
 * ║  1. Copy this file to src/compositions/MyNewVideo.jsx                       ║
 * ║  2. Rename the export (MyNewVideo) to your composition name                 ║
 * ║  3. Register it in src/Root.jsx with a <Composition> entry                 ║
 * ║  4. Build your scenes by composing components from src/components/           ║
 * ║  5. Render: npx remotion render src/index.jsx MyNewVideo out/video.mp4      ║
 * ║                                                                              ║
 * ╚══════════════════════════════════════════════════════════════════════════════╝
 *
 * ════════════════════════════════════════════════════════════════════════════════
 * FULL COMPONENT LIBRARY REFERENCE
 * ════════════════════════════════════════════════════════════════════════════════
 *
 * ── BACKGROUNDS ─────────────────────────────────────────────────────────────────
 * SolidBackground      Flat color, optional animated color transition
 *                      Props: color, toColor, durationFrames
 *
 * GradientBackground   Animated rotating gradient (2-3 color stops)
 *                      Props: colorA, colorB, colorC, angle, animate, animateSpeed
 *
 * VideoBackground      Full-bleed video with overlay and optional blur
 *                      Props: src, opacity, overlayColor, blur, loop
 *
 * ParticleBackground   Floating glowing particles/stars drifting upward
 *                      Props: count, color, minSize, maxSize, speed, glow, bgColor
 *
 * GridBackground       Tech grid (flat or perspective), optional scroll + glow
 *                      Props: lineColor, bgColor, cellSize, perspective, scrollSpeed, glow
 *
 * MorphBackground      Organic blob shapes that slowly morph and drift
 *                      Props: bgColor, blobColors[], blobCount, blobSize, speed, blur, opacity
 *
 * NoiseBackground      Film grain / noise texture overlay over color or gradient
 *                      Props: bgColor, colorA, colorB, grainOpacity, animate, animSpeed
 *
 * SplitBackground      Two-color split (vertical, horizontal, or diagonal)
 *                      Props: colorA, colorB, splitType, splitPosition, diagonalAngle, animate
 *
 * ── TEXT ────────────────────────────────────────────────────────────────────────
 * KineticTitle         Hero title with slam/slide/word-by-word animation
 *                      Props: text, accentWord, color, accentColor, fontSize, animation,
 *                             delay, animDuration, uppercase, letterSpacing, textShadow
 *                      animation: "slideUp"|"slideDown"|"slideLeft"|"slideRight"|"scale"|"fade"|"wordByWord"
 *
 * SubtitleText         Supporting copy, fade/slide/typewriter entrance
 *                      Props: text, color, fontSize, fontWeight, animation, delay, animDuration,
 *                             textAlign, maxWidth, lineHeight
 *                      animation: "fade"|"slideUp"|"typewriter"
 *
 * StatCounter          Animated number counter (0 → 1,000,000)
 *                      Props: value, from, prefix, suffix, color, fontSize, delay, animDuration,
 *                             formatNumber, decimals
 *
 * QuoteCard            Styled quote with decorative marks and author attribution
 *                      Props: quote, author, authorTitle, quoteColor, accentColor, quoteFontSize,
 *                             delay, animDuration, showQuoteMarks
 *
 * BulletList           Staggered bullet/check/number list items
 *                      Props: items[], bulletType, bulletColor, textColor, fontSize,
 *                             staggerFrames, delay, animDuration, gap
 *                      bulletType: "bullet"|"check"|"number"|"arrow"|"star"
 *
 * GlitchText           Digital glitch/scramble reveal with RGB channel split
 *                      Props: text, color, fontSize, glitchIntensity, rgbSplit, delay, revealDuration
 *
 * TextRevealMask       Cinematic text reveal via sliding mask panel
 *                      Props: text, color, fontSize, maskColor, direction, delay,
 *                             revealDuration, exitDuration, uppercase
 *                      direction: "left"|"right"|"up"|"down"
 *
 * StrokeText           Outlined/hollow text with optional stroke-draw animation
 *                      Props: text, strokeColor, fillColor, strokeWidth, fontSize,
 *                             animate, delay, animDuration, uppercase
 *
 * ScrollingTicker      Horizontal scrolling news ticker / hashtag band
 *                      Props: items[], bgColor, textColor, divider, fontSize, speed,
 *                             scrollDirection, height, uppercase
 *
 * WordHighlight        Text with specific words highlighted by a sweeping marker
 *                      Props: text, highlightWords[], highlightColor, highlightTextColor,
 *                             textColor, fontSize, delay, staggerFrames, highlightStyle
 *                      highlightStyle: "pill"|"underline"|"box"
 *
 * ── TRANSITIONS ─────────────────────────────────────────────────────────────────
 * FadeTransition       Fade in/out wrapper (most universal transition)
 *                      Props: children, fadeInDuration, fadeOutDuration, color
 *
 * SlideTransition      Colored panel wipes across to reveal/conceal content
 *                      Props: children, direction, color, inDuration, holdDuration, outDuration, delay
 *                      direction: "left"|"right"|"up"|"down"
 *
 * ZoomTransition       Punch in / pull out zoom with optional fade
 *                      Props: children, type, scale, duration, delay, fadeOut
 *                      type: "in"|"out"
 *
 * FlashTransition      Camera flash / strobe at a specific frame
 *                      Props: children, color, flashFrame, duration, maxOpacity
 *
 * ── OVERLAYS ────────────────────────────────────────────────────────────────────
 * LowerThird           Broadcast name/title bar that slides in and out
 *                      Props: name, title, accentColor, bgColor, inFrame, outFrame, slideFrom
 *
 * ProgressBar          Animated fill bar (horizontal progress/loading)
 *                      Props: fillDuration, delay, fillColor, fillColorEnd, trackColor,
 *                             height, showPercentage, label, targetPercent
 *
 * Vignette             Cinematic edge darkening (use on EVERY scene)
 *                      Props: color, opacity, spread, animated
 *
 * WatermarkLogo        Corner brand watermark (text or image)
 *                      Props: text, imageSrc, position, color, fontSize, opacity
 *                      position: "top-left"|"top-right"|"bottom-left"|"bottom-right"
 *
 * CallToAction         Animated CTA button with pulse and arrow
 *                      Props: text, subtext, bgColor, textColor, fontSize, delay,
 *                             animDuration, pulse, showArrow, arrowDirection
 *
 * CircularProgress     Animated circular ring with center value
 *                      Props: percentage, size, strokeWidth, strokeColor, trackColor,
 *                             centerText, label, delay, animDuration, showPercentSign
 *
 * CountdownTimer       Countdown numbers with ring (3... 2... 1...)
 *                      Props: from, to, framesPerCount, delay, color, accentColor,
 *                             fontSize, showRing, ringSize, label, animation
 *
 * ── EFFECTS ─────────────────────────────────────────────────────────────────────
 * ConfettiEffect       Celebration confetti rain from top of frame
 *                      Props: count, colors[], startFrame, gravity, spread
 *
 * ShakeEffect          Camera shake wrapper (impact/beat drop)
 *                      Props: children, startFrame, duration, intensity, decay
 *
 * GlowPulse            Pulsing glow halo around any element
 *                      Props: children, color, minBlur, maxBlur, speed, delay, opacity
 *
 * ScanLines            CRT/VHS scan line overlay
 *                      Props: lineHeight, lineGap, color, scroll, scrollSpeed
 *
 * ImageReveal          Image with dramatic wipe/zoom/iris/fade entrance
 *                      Props: src, revealType, wipeDirection, delay, revealDuration,
 *                             kenBurns, kenBurnsScale, objectFit, borderRadius
 *                      revealType: "wipe"|"zoom"|"iris"|"fade"
 *
 * EmojiRain            Emoji characters raining from top of frame
 *                      Props: emojis[], count, startFrame, gravity, spread, minSize, maxSize
 *
 * RippleEffect         Expanding concentric rings (sonar/impact pulse)
 *                      Props: color, maxRadius, ringCount, speed, strokeWidth,
 *                             centerX, centerY, delay, opacity
 *
 * ── LAYOUT ──────────────────────────────────────────────────────────────────────
 * SceneContainer       Root scene wrapper with flex layout
 *                      Props: children, flexDirection, justifyContent, alignItems, padding, gap
 *
 * AbsolutePosition     Precise pixel/percent positioning
 *                      Props: children, top, bottom, left, right, transform
 *
 * SplitScreen          Two-panel before/after layout with animated entrance
 *                      Props: leftContent, rightContent, orientation, splitRatio,
 *                             dividerColor, animate, leftLabel, rightLabel
 *
 * CardStack            Staggered animated card list (facts/tips/features)
 *                      Props: cards[{title,body,icon,accentColor}], cardBg, titleColor,
 *                             staggerFrames, delay, animDuration
 *
 * InfoCard             Single styled info card with tag, icon, title, body
 *                      Props: title, body, icon, tag, accentColor, bgColor,
 *                             accentPosition, delay, animDuration
 *
 * ── AUDIO ───────────────────────────────────────────────────────────────────────
 * AudioTrack           Background music with fade in/out and loop
 *                      Props: src, volume, startFrom, loop, fadeInDuration, fadeOutDuration, delay
 *
 * SoundEffect          One-shot sound effect at a specific frame
 *                      Props: src, triggerFrame, volume, playbackRate
 *
 * ── HOOKS ───────────────────────────────────────────────────────────────────────
 * useTimeline(scenes)  Named scene timeline manager
 *                      Returns: start(name), duration(name), isActive(name), progress(name)
 *
 * useAnimatedValue()   Animated value from→to with easing and delay
 *                      Returns: number
 *
 * useSceneProgress()   Scene progress helpers (0→1, isFirstHalf, isNearEnd, etc.)
 *                      Returns: { progress, frame, isFirstHalf, isSecondHalf, isNearEnd }
 *
 * useBeatSync(bpm)     Music beat synchronization
 *                      Returns: { pulse, smoothPulse, isOnBeat, beatNumber, pumpScale }
 *
 * useTypewriter(text)  Typewriter character reveal
 *                      Returns: { displayText, cursor, isDone, progress }
 *
 * ── UTILS ───────────────────────────────────────────────────────────────────────
 * PALETTES             Color palette presets (darkGold, neonCyber, warmSunset, etc.)
 * GRADIENTS            CSS gradient presets (goldBlack, neonPurple, darkFade, etc.)
 * gradientText(grad)   Returns inline style for gradient-filled text
 * hexToRgba(hex, op)   Convert hex color to rgba with opacity
 * SCENE_DURATIONS      Standard scene length presets in frames
 * VIDEO_FORMATS        Width/height/fps for reel, square, landscape, thumbnail
 * buildTimeline(arr)   Build sequential timeline from duration array
 * secToFrames(s)       Convert seconds to frames
 * BPM                  Common BPM values (slow=70, medium=100, upbeat=120, fast=140)
 */

// ════════════════════════════════════════════════════════════════════════════════
// IMPORTS — uncomment what you need
// ════════════════════════════════════════════════════════════════════════════════

import { Sequence, AbsoluteFill } from "remotion";

// ── Remotion core ──────────────────────────────────────────────────────────────
// import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

// ── Backgrounds ───────────────────────────────────────────────────────────────
import { SolidBackground } from "./components/backgrounds/SolidBackground";
import { GradientBackground } from "./components/backgrounds/GradientBackground";
// import { VideoBackground } from "./components/backgrounds/VideoBackground";
import { ParticleBackground } from "./components/backgrounds/ParticleBackground";
// import { GridBackground } from "./components/backgrounds/GridBackground";
// import { MorphBackground } from "./components/backgrounds/MorphBackground";
// import { NoiseBackground } from "./components/backgrounds/NoiseBackground";
// import { SplitBackground } from "./components/backgrounds/SplitBackground";

// ── Text ──────────────────────────────────────────────────────────────────────
import { KineticTitle } from "./components/text/KineticTitle";
import { SubtitleText } from "./components/text/SubtitleText";
// import { StatCounter } from "./components/text/StatCounter";
// import { QuoteCard } from "./components/text/QuoteCard";
// import { BulletList } from "./components/text/BulletList";
// import { GlitchText } from "./components/text/GlitchText";
// import { TextRevealMask } from "./components/text/TextRevealMask";
// import { StrokeText } from "./components/text/StrokeText";
// import { ScrollingTicker } from "./components/text/ScrollingTicker";
// import { WordHighlight } from "./components/text/WordHighlight";

// ── Transitions ───────────────────────────────────────────────────────────────
import { FadeTransition } from "./components/transitions/FadeTransition";
// import { SlideTransition } from "./components/transitions/SlideTransition";
// import { ZoomTransition } from "./components/transitions/ZoomTransition";
// import { FlashTransition } from "./components/transitions/FlashTransition";

// ── Overlays ──────────────────────────────────────────────────────────────────
import { Vignette } from "./components/overlays/Vignette";
import { WatermarkLogo } from "./components/overlays/WatermarkLogo";
import { CallToAction } from "./components/overlays/CallToAction";
// import { LowerThird } from "./components/overlays/LowerThird";
// import { ProgressBar } from "./components/overlays/ProgressBar";
// import { CircularProgress } from "./components/overlays/CircularProgress";
// import { CountdownTimer } from "./components/overlays/CountdownTimer";

// ── Effects ───────────────────────────────────────────────────────────────────
// import { ConfettiEffect } from "./components/effects/ConfettiEffect";
// import { ShakeEffect } from "./components/effects/ShakeEffect";
// import { GlowPulse } from "./components/effects/GlowPulse";
// import { ScanLines } from "./components/effects/ScanLines";
// import { ImageReveal } from "./components/effects/ImageReveal";
// import { EmojiRain } from "./components/effects/EmojiRain";
// import { RippleEffect } from "./components/effects/RippleEffect";

// ── Layout ────────────────────────────────────────────────────────────────────
import { SceneContainer } from "./components/layout/SceneContainer";
// import { AbsolutePosition } from "./components/layout/AbsolutePosition";
// import { SplitScreen } from "./components/layout/SplitScreen";
// import { CardStack } from "./components/layout/CardStack";
// import { InfoCard } from "./components/layout/InfoCard";

// ── Audio ─────────────────────────────────────────────────────────────────────
// import { AudioTrack } from "./components/audio/AudioTrack";
// import { SoundEffect } from "./components/audio/SoundEffect";

// ── Hooks ─────────────────────────────────────────────────────────────────────
// import { useTimeline } from "./hooks/useTimeline";
// import { useAnimatedValue } from "./hooks/useAnimatedValue";
// import { useSceneProgress } from "./hooks/useSceneProgress";
// import { useBeatSync } from "./hooks/useBeatSync";
// import { useTypewriter } from "./hooks/useTypewriter";

// ── Utils ─────────────────────────────────────────────────────────────────────
import { PALETTES } from "./utils/colors";
import { SCENE_DURATIONS, buildTimeline } from "./utils/timing";

// ════════════════════════════════════════════════════════════════════════════════
// PALETTE — pick one or define your own
// ════════════════════════════════════════════════════════════════════════════════
const palette = PALETTES.darkGold;
// const palette = PALETTES.neonCyber;
// const palette = PALETTES.warmSunset;
// const palette = PALETTES.deepPurple;
// const palette = PALETTES.oceanBlue;
// const palette = PALETTES.emeraldGreen;
// const palette = PALETTES.fireRed;
// const palette = PALETTES.monochrome;

// ════════════════════════════════════════════════════════════════════════════════
// TIMELINE — define your scenes here, then use buildTimeline()
// ════════════════════════════════════════════════════════════════════════════════
//
// Option A: Manual frame numbers (simple)
// const SCENE1_START = 0;
// const SCENE1_DURATION = SCENE_DURATIONS.titleCard;  // 60f
// const SCENE2_START = SCENE1_START + SCENE1_DURATION;
// const SCENE2_DURATION = SCENE_DURATIONS.bodyText;   // 90f
//
// Option B: buildTimeline() (recommended for 3+ scenes)
// const scenes = buildTimeline([
//   SCENE_DURATIONS.titleCard,   // Scene 1: 60f
//   SCENE_DURATIONS.bodyText,    // Scene 2: 90f
//   SCENE_DURATIONS.statReveal,  // Scene 3: 75f
//   SCENE_DURATIONS.callToAction // Scene 4: 75f
// ]);
// const TOTAL = scenes[scenes.length - 1].end;
//
// Option C: useTimeline hook (named scenes, most readable)
// const tl = useTimeline([
//   { name: "hook",  duration: 60 },
//   { name: "body",  duration: 90 },
//   { name: "cta",   duration: 60 },
// ]);
// <Sequence from={tl.start("hook")} durationInFrames={tl.duration("hook")}>

// ════════════════════════════════════════════════════════════════════════════════
// SCENES — define each scene as a component
// ════════════════════════════════════════════════════════════════════════════════

// ─── Scene 1: Hook ────────────────────────────────────────────────────────────
// The first 1-2 seconds. Must grab attention immediately.
// Pattern: Bold hook text + dynamic background + subtle subtitle
const Scene1_Hook = () => (
  <AbsoluteFill>
    {/* Background layer */}
    <GradientBackground
      colorA={palette.bg}
      colorB="#1A0800"
      angle={160}
      animate
      animateSpeed={0.2}
    />
    <ParticleBackground
      color={palette.primary}
      bgColor="transparent"
      count={30}
      speed={0.4}
    />

    {/* Cinematic vignette — always include */}
    <Vignette opacity={0.65} />

    {/* Content */}
    <SceneContainer gap="24px">
      <KineticTitle
        text="YOUR HOOK HERE"
        accentWord="HOOK"
        accentColor={palette.primary}
        color="#FFFFFF"
        fontSize={130}
        animation="wordByWord"
        animDuration={15}
      />
      <SubtitleText
        text="Supporting context that makes them keep watching"
        color="rgba(255,255,255,0.7)"
        fontSize={48}
        delay={35}
        animDuration={20}
      />
    </SceneContainer>

    {/* Brand watermark */}
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 2: Body ────────────────────────────────────────────────────────────
// The main content. Deliver the value promised by the hook.
// Pattern: Clean background + main content component + watermark
const Scene2_Body = () => (
  <AbsoluteFill>
    <SolidBackground color={palette.bg} />
    <Vignette opacity={0.4} />
    <SceneContainer gap="40px">
      <KineticTitle
        text="YOUR MAIN POINT"
        fontSize={90}
        animation="slideUp"
        animDuration={15}
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <SubtitleText
        text="Expand on your main point here. Keep it concise — viewers have short attention spans."
        color="rgba(255,255,255,0.75)"
        fontSize={46}
        delay={20}
        animDuration={20}
        maxWidth={900}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 3: CTA ─────────────────────────────────────────────────────────────
// The last 2-3 seconds. Drive the action you want.
// Pattern: Energy background + CTA title + animated button
const Scene3_CTA = () => (
  <AbsoluteFill>
    <SolidBackground color={palette.bg} />
    <ParticleBackground
      color={palette.primary}
      bgColor="transparent"
      count={20}
      speed={0.3}
    />
    <Vignette opacity={0.6} />
    <SceneContainer gap="40px">
      <KineticTitle
        text="FOLLOW FOR MORE"
        fontSize={100}
        animation="scale"
        animDuration={20}
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <CallToAction
        text="Follow Now"
        subtext="New content daily"
        bgColor={palette.primary}
        textColor="#000000"
        delay={25}
        pulse
      />
    </SceneContainer>
  </AbsoluteFill>
);

// ════════════════════════════════════════════════════════════════════════════════
// MAIN COMPOSITION
// Assemble your scenes on the timeline using <Sequence>
//
// KEY RULES:
// • <Sequence from={X}> — X is the absolute frame number in the composition
// • <Sequence durationInFrames={Y}> — Y is how long this sequence plays
// • Sequences can OVERLAP for cross-dissolve effects
// • Wrap each scene in <FadeTransition> for smooth cuts
// • Global overlays (watermark, audio) go OUTSIDE sequences
// ════════════════════════════════════════════════════════════════════════════════

export const MyNewVideo = () => {
  // ── Timeline ──────────────────────────────────────────────────────────────
  const scenes = buildTimeline([
    SCENE_DURATIONS.titleCard,    // Scene 1: 60f = 2s
    SCENE_DURATIONS.bodyText,     // Scene 2: 90f = 3s
    SCENE_DURATIONS.callToAction, // Scene 3: 75f = 2.5s
  ]);
  // scenes[0].start=0, scenes[1].start=60, scenes[2].start=150
  // Total: 225 frames = 7.5 seconds

  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>

      {/* ── GLOBAL AUDIO ──────────────────────────────────────────────────── */}
      {/* Uncomment and set src to add background music */}
      {/*
      <AudioTrack
        src="./src/assets/sounds/background-music.mp3"
        volume={0.4}
        fadeInDuration={30}
        fadeOutDuration={30}
        loop
      />
      */}

      {/* ── SCENE 1: HOOK ─────────────────────────────────────────────────── */}
      <Sequence from={scenes[0].start} durationInFrames={scenes[0].duration}>
        <FadeTransition fadeInDuration={15} fadeOutDuration={10}>
          <Scene1_Hook />
        </FadeTransition>
      </Sequence>

      {/* ── SCENE 2: BODY ─────────────────────────────────────────────────── */}
      <Sequence from={scenes[1].start} durationInFrames={scenes[1].duration}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <Scene2_Body />
        </FadeTransition>
      </Sequence>

      {/* ── SCENE 3: CTA ──────────────────────────────────────────────────── */}
      <Sequence from={scenes[2].start} durationInFrames={scenes[2].duration}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={15}>
          <Scene3_CTA />
        </FadeTransition>
      </Sequence>

      {/* ── GLOBAL OVERLAYS (span entire video) ───────────────────────────── */}
      {/* These render on top of ALL scenes for the full duration */}
      {/*
      <Sequence from={0} durationInFrames={scenes[scenes.length - 1].end}>
        <WatermarkLogo text="@yourbrand" position="top-right" />
      </Sequence>
      */}

    </AbsoluteFill>
  );
};

// ════════════════════════════════════════════════════════════════════════════════
// REGISTER IN src/Root.jsx
// ════════════════════════════════════════════════════════════════════════════════
//
// import { MyNewVideo } from "./compositions/MyNewVideo";
//
// <Composition
//   id="MyNewVideo"
//   component={MyNewVideo}
//   durationInFrames={225}   // ← must match your total scene duration
//   fps={30}
//   width={1080}
//   height={1920}            // ← 1920 for reel, 1080 for landscape, 1080 for square
// />
//
// RENDER COMMANDS:
// npx remotion render src/index.jsx MyNewVideo out/my-video.mp4
// npx remotion still src/index.jsx MyNewVideo out/frame.jpg --frame=0
