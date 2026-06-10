/**
 * TechReel — Tech/AI/Crypto Reel Composition
 *
 * A complete tech-aesthetic reel demonstrating the cyberpunk/neon component set.
 * Inspired by high-performing tech reels: dark backgrounds, neon accents,
 * glitch effects, grid backgrounds, and stat reveals.
 *
 * STRUCTURE:
 * Scene 1 (0-50f):   Hook — Glitch text reveal on grid background
 * Scene 2 (50-140f): Stats — Circular progress rings with key metrics
 * Scene 3 (140-230f): List — Card stack with tech features/facts
 * Scene 4 (230-300f): CTA — Ripple effect with follow prompt
 *
 * Total: 300 frames @ 30fps = 10 seconds
 *
 * REGISTER IN Root.jsx:
 * import { TechReel } from "./compositions/TechReel";
 * <Composition id="TechReel" component={TechReel} durationInFrames={300} fps={30} width={1080} height={1920} />
 */

import { Sequence, AbsoluteFill } from "remotion";
import { GridBackground } from "../components/backgrounds/GridBackground";
import { SolidBackground } from "../components/backgrounds/SolidBackground";
import { GlitchText } from "../components/text/GlitchText";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { CircularProgress } from "../components/overlays/CircularProgress";
import { CardStack } from "../components/layout/CardStack";
import { CallToAction } from "../components/overlays/CallToAction";
import { Vignette } from "../components/overlays/Vignette";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { RippleEffect } from "../components/effects/RippleEffect";
import { FadeTransition } from "../components/transitions/FadeTransition";
import { FlashTransition } from "../components/transitions/FlashTransition";
import { SceneContainer } from "../components/layout/SceneContainer";
import { PALETTES } from "../utils/colors";

const palette = PALETTES.neonCyber;

// ─── Scene 1: Hook ────────────────────────────────────────────────────────────
const HookScene = () => (
  <AbsoluteFill>
    <GridBackground
      lineColor="rgba(0,245,255,0.15)"
      bgColor={palette.bg}
      cellSize={80}
      scrollSpeed={1.5}
      glow
    />
    <Vignette opacity={0.6} />
    <SceneContainer gap="32px">
      <SubtitleText
        text="THE FUTURE IS NOW"
        color={palette.primary}
        fontSize={36}
        fontWeight="700"
        letterSpacing={8}
        delay={0}
        animDuration={15}
      />
      <GlitchText
        text="AI CHANGED EVERYTHING"
        color={palette.primary}
        fontSize={100}
        glitchIntensity={0.4}
        rgbSplit
        delay={10}
        revealDuration={35}
      />
      <SubtitleText
        text="Here's what you need to know"
        color="rgba(255,255,255,0.6)"
        fontSize={44}
        delay={30}
        animDuration={20}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" color={palette.primary} />
  </AbsoluteFill>
);

// ─── Scene 2: Stats ───────────────────────────────────────────────────────────
const StatsScene = () => (
  <AbsoluteFill>
    <SolidBackground color={palette.bg} />
    <Vignette opacity={0.4} />
    <SceneContainer gap="60px">
      <KineticTitle
        text="THE NUMBERS"
        fontSize={80}
        animation="slideUp"
        animDuration={15}
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <div style={{ display: "flex", gap: 80, justifyContent: "center", flexWrap: "wrap" }}>
        <CircularProgress
          percentage={94}
          size={280}
          strokeColor={palette.primary}
          label="Accuracy"
          delay={15}
          animDuration={50}
        />
        <CircularProgress
          percentage={78}
          size={280}
          strokeColor={palette.secondary}
          label="Adoption"
          delay={30}
          animDuration={50}
        />
      </div>
      <SubtitleText
        text="AI tools used by top companies"
        color="rgba(255,255,255,0.5)"
        fontSize={40}
        delay={40}
        animDuration={20}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" color={palette.primary} />
  </AbsoluteFill>
);

// ─── Scene 3: Cards ───────────────────────────────────────────────────────────
const CardsScene = () => (
  <AbsoluteFill>
    <SolidBackground color={palette.bg} />
    <Vignette opacity={0.3} />
    <SceneContainer alignItems="flex-start" padding={80}>
      <KineticTitle
        text="TOP 3 AI TOOLS"
        fontSize={80}
        animation="slideUp"
        animDuration={15}
        textAlign="left"
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <CardStack
        cards={[
          { title: "ChatGPT", body: "Content & copywriting at scale", icon: "01", accentColor: palette.primary },
          { title: "Midjourney", body: "AI image generation", icon: "02", accentColor: palette.secondary },
          { title: "Runway ML", body: "AI video editing & generation", icon: "03", accentColor: palette.accent },
        ]}
        staggerFrames={22}
        delay={20}
        titleFontSize={46}
        bodyFontSize={34}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" color={palette.primary} />
  </AbsoluteFill>
);

// ─── Scene 4: CTA ─────────────────────────────────────────────────────────────
const CTAScene = () => (
  <AbsoluteFill>
    <SolidBackground color={palette.bg} />
    <RippleEffect color={palette.primary} maxRadius={500} ringCount={5} speed={3} opacity={0.4} />
    <Vignette opacity={0.5} />
    <SceneContainer>
      <KineticTitle
        text="STAY AHEAD"
        fontSize={120}
        animation="scale"
        animDuration={20}
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <CallToAction
        text="Follow for more"
        subtext="Daily tech insights"
        bgColor={palette.primary}
        textColor="#000000"
        delay={25}
        pulse
      />
    </SceneContainer>
  </AbsoluteFill>
);

// ─── Main Composition ─────────────────────────────────────────────────────────
export const TechReel = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: palette.bg }}>
      <Sequence from={0} durationInFrames={50}>
        <FadeTransition fadeInDuration={12} fadeOutDuration={8}>
          <HookScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={50} durationInFrames={90}>
        <FlashTransition flashFrame={0} duration={6} color={palette.primary} maxOpacity={0.5}>
          <FadeTransition fadeInDuration={8} fadeOutDuration={8}>
            <StatsScene />
          </FadeTransition>
        </FlashTransition>
      </Sequence>

      <Sequence from={140} durationInFrames={90}>
        <FadeTransition fadeInDuration={8} fadeOutDuration={8}>
          <CardsScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={230} durationInFrames={70}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={15}>
          <CTAScene />
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
