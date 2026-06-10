/**
 * MotivationalReel — Example Composition
 *
 * A complete motivational reel built from the component system.
 * Demonstrates how to compose multiple scenes using Remotion's
 * <Sequence> component to build a full 30-second reel.
 *
 * STRUCTURE:
 * Scene 1 (0-60f):   Hook — Bold title slam with particle background
 * Scene 2 (60-150f): Quote — Inspirational quote with video background
 * Scene 3 (150-240f): Stats — Animated counter reveal
 * Scene 4 (240-300f): Bullet list — Key takeaways
 * Scene 5 (300-360f): CTA — Follow/subscribe prompt
 *
 * Total: 360 frames @ 30fps = 12 seconds
 */

import { Composition, Sequence, AbsoluteFill } from "remotion";
import { SolidBackground } from "../components/backgrounds/SolidBackground";
import { ParticleBackground } from "../components/backgrounds/ParticleBackground";
import { GradientBackground } from "../components/backgrounds/GradientBackground";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { QuoteCard } from "../components/text/QuoteCard";
import { StatCounter } from "../components/text/StatCounter";
import { BulletList } from "../components/text/BulletList";
import { CallToAction } from "../components/overlays/CallToAction";
import { Vignette } from "../components/overlays/Vignette";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { LowerThird } from "../components/overlays/LowerThird";
import { FadeTransition } from "../components/transitions/FadeTransition";
import { FlashTransition } from "../components/transitions/FlashTransition";
import { SceneContainer } from "../components/layout/SceneContainer";
import { AudioTrack } from "../components/audio/AudioTrack";
import { PALETTES } from "../utils/colors";

const palette = PALETTES.darkGold;

// ─── Scene 1: Hook ───────────────────────────────────────────────────────────
const HookScene = () => (
  <AbsoluteFill>
    <ParticleBackground color={palette.primary} bgColor={palette.bg} count={50} />
    <Vignette opacity={0.7} />
    <SceneContainer>
      <KineticTitle
        text="STOP PLAYING SMALL"
        accentWord="SMALL"
        accentColor={palette.primary}
        animation="wordByWord"
        fontSize={130}
      />
      <SubtitleText
        text="Your potential is limitless"
        delay={40}
        animation="fade"
        fontSize={52}
        color="rgba(255,255,255,0.7)"
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 2: Quote ───────────────────────────────────────────────────────────
const QuoteScene = () => (
  <AbsoluteFill>
    <GradientBackground colorA="#0A0A0A" colorB="#1A0A00" colorC="#2A1500" angle={160} />
    <Vignette opacity={0.5} />
    <SceneContainer>
      <QuoteCard
        quote="The only limit to our realization of tomorrow is our doubts of today."
        author="Franklin D. Roosevelt"
        accentColor={palette.primary}
        quoteFontSize={58}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 3: Stats ───────────────────────────────────────────────────────────
const StatsScene = () => (
  <AbsoluteFill>
    <SolidBackground color="#0A0A0A" />
    <Vignette opacity={0.4} />
    <SceneContainer gap="48px">
      <SubtitleText
        text="PEOPLE WHO TAKE ACTION"
        color={palette.primary}
        fontSize={44}
        fontWeight="700"
        letterSpacing={4}
        delay={0}
        animDuration={15}
      />
      <StatCounter
        value={97}
        suffix="%"
        color={palette.primary}
        fontSize={200}
        delay={10}
        animDuration={50}
      />
      <SubtitleText
        text="achieve their goals within 90 days"
        color="rgba(255,255,255,0.7)"
        fontSize={48}
        delay={30}
        animDuration={20}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 4: Bullet List ─────────────────────────────────────────────────────
const BulletScene = () => (
  <AbsoluteFill>
    <GradientBackground colorA="#0A0A0A" colorB="#0D0020" angle={180} animate={false} />
    <Vignette opacity={0.4} />
    <SceneContainer alignItems="flex-start" padding={100}>
      <KineticTitle
        text="3 THINGS TO DO TODAY"
        fontSize={80}
        animation="slideUp"
        animDuration={15}
        textAlign="left"
        accentColor={palette.primary}
      />
      <BulletList
        items={[
          "Write down your #1 goal",
          "Take one action toward it",
          "Review your progress tonight",
        ]}
        bulletColor={palette.primary}
        staggerFrames={25}
        delay={20}
        fontSize={52}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 5: CTA ─────────────────────────────────────────────────────────────
const CTAScene = () => (
  <AbsoluteFill>
    <SolidBackground color="#0A0A0A" />
    <ParticleBackground color={palette.primary} count={30} speed={0.3} />
    <Vignette opacity={0.6} />
    <SceneContainer>
      <KineticTitle
        text="FOLLOW FOR MORE"
        fontSize={100}
        animation="scale"
        animDuration={20}
        accentColor={palette.primary}
      />
      <CallToAction
        text="Follow Now"
        subtext="Daily motivation drops"
        bgColor={palette.primary}
        textColor="#000000"
        delay={25}
        pulse
      />
    </SceneContainer>
  </AbsoluteFill>
);

// ─── Main Composition ─────────────────────────────────────────────────────────
export const MotivationalReel = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
      {/* Optional: Background music */}
      {/* <AudioTrack src="./src/assets/sounds/background.mp3" volume={0.4} fadeInDuration={30} fadeOutDuration={30} /> */}

      {/* Scene 1: Hook (0-70f) */}
      <Sequence from={0} durationInFrames={70}>
        <FadeTransition fadeInDuration={15} fadeOutDuration={10}>
          <HookScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 2: Quote (70-170f) */}
      <Sequence from={70} durationInFrames={100}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <QuoteScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 3: Stats (170-260f) */}
      <Sequence from={170} durationInFrames={90}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <StatsScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 4: Bullets (260-360f) */}
      <Sequence from={260} durationInFrames={100}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <BulletScene />
        </FadeTransition>
      </Sequence>

      {/* Scene 5: CTA (360-420f) */}
      <Sequence from={360} durationInFrames={60}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={15}>
          <CTAScene />
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
