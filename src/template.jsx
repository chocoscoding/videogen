/**
 * ╔══════════════════════════════════════════════════════════════════════════╗
 * ║                    VIDEO COMPOSITION TEMPLATE                           ║
 * ║                                                                          ║
 * ║  HOW TO USE:                                                             ║
 * ║  1. Copy this file to src/compositions/MyNewVideo.jsx                   ║
 * ║  2. Rename the export (MyNewVideo)                                       ║
 * ║  3. Register it in src/Root.jsx with a <Composition> entry              ║
 * ║  4. Build your scenes by composing components from src/components/       ║
 * ║  5. Render: npx remotion render src/index.jsx MyNewVideo out/video.mp4  ║
 * ║                                                                          ║
 * ║  COMPONENT LIBRARY QUICK REFERENCE:                                      ║
 * ║                                                                          ║
 * ║  BACKGROUNDS:                                                            ║
 * ║  • SolidBackground      — Flat color, optional color transition          ║
 * ║  • GradientBackground   — Animated rotating gradient                     ║
 * ║  • VideoBackground      — Full-bleed video with overlay                  ║
 * ║  • ParticleBackground   — Floating particles/stars                       ║
 * ║  • GridBackground       — Tech grid, optional perspective                ║
 * ║                                                                          ║
 * ║  TEXT:                                                                   ║
 * ║  • KineticTitle         — Hero title with slam/slide/word-by-word anim  ║
 * ║  • SubtitleText         — Supporting copy, fade/slide/typewriter         ║
 * ║  • StatCounter          — Animated number counter (0 → 1,000,000)       ║
 * ║  • QuoteCard            — Styled quote with author attribution           ║
 * ║  • BulletList           — Staggered bullet/check list                   ║
 * ║  • GlitchText           — Digital glitch/scramble effect                ║
 * ║                                                                          ║
 * ║  TRANSITIONS:                                                            ║
 * ║  • FadeTransition       — Fade in/out wrapper                           ║
 * ║  • SlideTransition      — Directional panel wipe                        ║
 * ║  • ZoomTransition       — Punch in/pull out zoom                        ║
 * ║  • FlashTransition      — Camera flash / strobe                         ║
 * ║                                                                          ║
 * ║  OVERLAYS:                                                               ║
 * ║  • LowerThird           — Broadcast name/title bar                      ║
 * ║  • ProgressBar          — Animated fill bar                             ║
 * ║  • Vignette             — Cinematic edge darkening                      ║
 * ║  • WatermarkLogo        — Corner brand watermark                        ║
 * ║  • CallToAction         — Animated CTA button                           ║
 * ║                                                                          ║
 * ║  EFFECTS:                                                                ║
 * ║  • ConfettiEffect       — Celebration confetti rain                     ║
 * ║  • ShakeEffect          — Camera shake wrapper                          ║
 * ║  • GlowPulse            — Pulsing glow halo                             ║
 * ║  • ScanLines            — CRT/VHS scan line overlay                     ║
 * ║                                                                          ║
 * ║  LAYOUT:                                                                 ║
 * ║  • SceneContainer       — Root scene wrapper with flex layout           ║
 * ║  • AbsolutePosition     — Precise pixel/percent positioning             ║
 * ║  • SplitScreen          — Two-panel before/after layout                 ║
 * ║                                                                          ║
 * ║  AUDIO:                                                                  ║
 * ║  • AudioTrack           — Background music with fade in/out             ║
 * ║  • SoundEffect          — One-shot SFX at specific frame                ║
 * ║                                                                          ║
 * ║  THUMBNAILS:                                                             ║
 * ║  • ReelThumbnail        — 9:16 reel cover image                        ║
 * ║  • YoutubeThumbnail     — 16:9 YouTube thumbnail                       ║
 * ║                                                                          ║
 * ║  UTILS:                                                                  ║
 * ║  • PALETTES             — Brand color palettes (darkGold, neonCyber...) ║
 * ║  • GRADIENTS            — CSS gradient presets                          ║
 * ║  • SCENE_DURATIONS      — Standard frame durations                      ║
 * ║  • secToFrames(s)       — Convert seconds to frames                     ║
 * ║  • stagger(i, frames)   — Stagger offset for sequential animations      ║
 * ║                                                                          ║
 * ║  HOOKS:                                                                  ║
 * ║  • useAnimatedValue     — Animated value with easing                    ║
 * ║  • useSceneProgress     — Scene progress 0→1 + helpers                  ║
 * ╚══════════════════════════════════════════════════════════════════════════╝
 */

import { AbsoluteFill, Sequence } from "remotion";

// ─── Backgrounds ──────────────────────────────────────────────────────────────
import { SolidBackground } from "./components/backgrounds/SolidBackground";
import { GradientBackground } from "./components/backgrounds/GradientBackground";
import { VideoBackground } from "./components/backgrounds/VideoBackground";
import { ParticleBackground } from "./components/backgrounds/ParticleBackground";
import { GridBackground } from "./components/backgrounds/GridBackground";

// ─── Text ─────────────────────────────────────────────────────────────────────
import { KineticTitle } from "./components/text/KineticTitle";
import { SubtitleText } from "./components/text/SubtitleText";
import { StatCounter } from "./components/text/StatCounter";
import { QuoteCard } from "./components/text/QuoteCard";
import { BulletList } from "./components/text/BulletList";
import { GlitchText } from "./components/text/GlitchText";

// ─── Transitions ──────────────────────────────────────────────────────────────
import { FadeTransition } from "./components/transitions/FadeTransition";
import { SlideTransition } from "./components/transitions/SlideTransition";
import { ZoomTransition } from "./components/transitions/ZoomTransition";
import { FlashTransition } from "./components/transitions/FlashTransition";

// ─── Overlays ─────────────────────────────────────────────────────────────────
import { LowerThird } from "./components/overlays/LowerThird";
import { ProgressBar } from "./components/overlays/ProgressBar";
import { Vignette } from "./components/overlays/Vignette";
import { WatermarkLogo } from "./components/overlays/WatermarkLogo";
import { CallToAction } from "./components/overlays/CallToAction";

// ─── Effects ──────────────────────────────────────────────────────────────────
import { ConfettiEffect } from "./components/effects/ConfettiEffect";
import { ShakeEffect } from "./components/effects/ShakeEffect";
import { GlowPulse } from "./components/effects/GlowPulse";
import { ScanLines } from "./components/effects/ScanLines";

// ─── Layout ───────────────────────────────────────────────────────────────────
import { SceneContainer } from "./components/layout/SceneContainer";
import { AbsolutePosition } from "./components/layout/AbsolutePosition";
import { SplitScreen } from "./components/layout/SplitScreen";

// ─── Audio ────────────────────────────────────────────────────────────────────
import { AudioTrack } from "./components/audio/AudioTrack";
import { SoundEffect } from "./components/audio/SoundEffect";

// ─── Thumbnails ───────────────────────────────────────────────────────────────
import { ReelThumbnail } from "./components/thumbnails/ReelThumbnail";
import { YoutubeThumbnail } from "./components/thumbnails/YoutubeThumbnail";

// ─── Utils & Hooks ────────────────────────────────────────────────────────────
import { PALETTES, GRADIENTS } from "./utils/colors";
import { SCENE_DURATIONS, secToFrames, stagger } from "./utils/timing";
import { useAnimatedValue } from "./hooks/useAnimatedValue";
import { useSceneProgress } from "./hooks/useSceneProgress";

// ═════════════════════════════════════════════════════════════════════════════
// CHOOSE YOUR PALETTE
// Available: darkGold | neonCyber | cleanWhite | warmSunset | deepPurple | oceanBlue
// ═════════════════════════════════════════════════════════════════════════════
const palette = PALETTES.darkGold;

// ═════════════════════════════════════════════════════════════════════════════
// SCENE DEFINITIONS
// Each scene is a self-contained component. Build as many as you need.
// ═════════════════════════════════════════════════════════════════════════════

/**
 * Scene 1 — HOOK / INTRO
 * Duration: SCENE_DURATIONS.titleCard = 60 frames (2s)
 * Purpose: Grab attention in the first 2 seconds
 */
const Scene1_Hook = () => (
  <AbsoluteFill>
    {/* 1. Background layer */}
    <SolidBackground color={palette.bg} />
    {/* <GradientBackground colorA={palette.bg} colorB={palette.primary} /> */}
    {/* <ParticleBackground color={palette.primary} bgColor={palette.bg} /> */}

    {/* 2. Cinematic vignette */}
    <Vignette opacity={0.6} />

    {/* 3. Main content */}
    <SceneContainer>
      <KineticTitle
        text="YOUR HOOK TITLE"
        accentWord="HOOK"
        accentColor={palette.primary}
        color={palette.secondary}
        animation="wordByWord"
        fontSize={130}
      />
      <SubtitleText
        text="Your supporting subtitle"
        color="rgba(255,255,255,0.7)"
        delay={30}
        animation="fade"
      />
    </SceneContainer>

    {/* 4. Persistent overlays */}
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

/**
 * Scene 2 — BODY / CONTENT
 * Duration: SCENE_DURATIONS.bodyText = 90 frames (3s)
 * Purpose: Deliver the main value/message
 */
const Scene2_Body = () => (
  <AbsoluteFill>
    {/* Background */}
    <GradientBackground colorA={palette.bg} colorB="#1A1A2E" angle={160} />
    <Vignette opacity={0.5} />

    {/* Content */}
    <SceneContainer>
      {/* Option A: Quote */}
      <QuoteCard
        quote="Your quote or key message goes here. Make it memorable."
        author="Source Name"
        accentColor={palette.primary}
      />

      {/* Option B: Stat Counter — uncomment to use */}
      {/*
      <StatCounter
        value={1000000}
        prefix="$"
        color={palette.primary}
        fontSize={180}
        animDuration={60}
      />
      <SubtitleText text="in revenue generated" delay={40} />
      */}

      {/* Option C: Bullet List — uncomment to use */}
      {/*
      <BulletList
        items={["First key point", "Second key point", "Third key point"]}
        bulletColor={palette.primary}
        staggerFrames={20}
      />
      */}
    </SceneContainer>

    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

/**
 * Scene 3 — CTA / OUTRO
 * Duration: SCENE_DURATIONS.callToAction = 75 frames (2.5s)
 * Purpose: Drive the viewer to take action
 */
const Scene3_CTA = () => (
  <AbsoluteFill>
    {/* Background */}
    <SolidBackground color={palette.bg} />
    <ParticleBackground color={palette.primary} count={25} speed={0.3} />
    <Vignette opacity={0.7} />

    {/* Content */}
    <SceneContainer>
      <KineticTitle
        text="FOLLOW FOR MORE"
        fontSize={100}
        animation="scale"
        animDuration={20}
        color={palette.secondary}
        accentColor={palette.primary}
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

// ═════════════════════════════════════════════════════════════════════════════
// MAIN COMPOSITION
// Assemble your scenes on the timeline using <Sequence>
//
// <Sequence from={startFrame} durationInFrames={length}>
//   <YourScene />
// </Sequence>
//
// Scenes can OVERLAP for cross-dissolve effects.
// ═════════════════════════════════════════════════════════════════════════════

export const MyNewVideo = () => {
  // ── Timeline ──────────────────────────────────────────────────────────────
  // Adjust these frame numbers to control scene timing
  const SCENE1_START = 0;
  const SCENE1_DURATION = SCENE_DURATIONS.titleCard;       // 60f = 2s

  const SCENE2_START = SCENE1_START + SCENE1_DURATION;
  const SCENE2_DURATION = SCENE_DURATIONS.bodyText;        // 90f = 3s

  const SCENE3_START = SCENE2_START + SCENE2_DURATION;
  const SCENE3_DURATION = SCENE_DURATIONS.callToAction;    // 75f = 2.5s

  const TOTAL_DURATION = SCENE3_START + SCENE3_DURATION;  // 225f = 7.5s

  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>

      {/* ── GLOBAL AUDIO ──────────────────────────────────────────────── */}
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

      {/* ── SCENE 1: HOOK ─────────────────────────────────────────────── */}
      <Sequence from={SCENE1_START} durationInFrames={SCENE1_DURATION}>
        <FadeTransition fadeInDuration={15} fadeOutDuration={10}>
          <Scene1_Hook />
        </FadeTransition>
      </Sequence>

      {/* ── SCENE 2: BODY ─────────────────────────────────────────────── */}
      <Sequence from={SCENE2_START} durationInFrames={SCENE2_DURATION}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <Scene2_Body />
        </FadeTransition>
      </Sequence>

      {/* ── SCENE 3: CTA ──────────────────────────────────────────────── */}
      <Sequence from={SCENE3_START} durationInFrames={SCENE3_DURATION}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={15}>
          <Scene3_CTA />
        </FadeTransition>
      </Sequence>

      {/* ── GLOBAL OVERLAYS (span entire video) ───────────────────────── */}
      {/* These render on top of ALL scenes */}
      {/*
      <Sequence from={0} durationInFrames={TOTAL_DURATION}>
        <WatermarkLogo text="@yourbrand" position="top-right" />
      </Sequence>
      */}

    </AbsoluteFill>
  );
};

// ─── REMEMBER: Register this in src/Root.jsx ─────────────────────────────────
// import { MyNewVideo } from "./compositions/MyNewVideo";
//
// <Composition
//   id="MyNewVideo"
//   component={MyNewVideo}
//   durationInFrames={225}
//   fps={30}
//   width={1080}
//   height={1920}
// />
