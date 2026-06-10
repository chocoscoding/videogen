/**
 * BusinessReel — Business/Finance/Results Reel Composition
 *
 * A professional business reel demonstrating the dark-gold premium aesthetic.
 * Designed for entrepreneurs, coaches, and finance creators. Features stat
 * counters, bullet lists, quote cards, and a strong CTA.
 *
 * STRUCTURE:
 * Scene 1 (0-60f):   Hook — Bold title with mask reveal + particle bg
 * Scene 2 (60-150f): Stats — Three animated stat counters
 * Scene 3 (150-240f): Proof — Quote/testimonial card
 * Scene 4 (240-330f): Steps — Bullet list with action items
 * Scene 5 (330-390f): CTA — Follow prompt with confetti
 *
 * Total: 390 frames @ 30fps = 13 seconds
 *
 * REGISTER IN Root.jsx:
 * import { BusinessReel } from "./compositions/BusinessReel";
 * <Composition id="BusinessReel" component={BusinessReel} durationInFrames={390} fps={30} width={1080} height={1920} />
 */

import { Sequence, AbsoluteFill } from "remotion";
import { SolidBackground } from "../components/backgrounds/SolidBackground";
import { GradientBackground } from "../components/backgrounds/GradientBackground";
import { ParticleBackground } from "../components/backgrounds/ParticleBackground";
import { TextRevealMask } from "../components/text/TextRevealMask";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { StatCounter } from "../components/text/StatCounter";
import { QuoteCard } from "../components/text/QuoteCard";
import { BulletList } from "../components/text/BulletList";
import { CallToAction } from "../components/overlays/CallToAction";
import { LowerThird } from "../components/overlays/LowerThird";
import { Vignette } from "../components/overlays/Vignette";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { ConfettiEffect } from "../components/effects/ConfettiEffect";
import { FadeTransition } from "../components/transitions/FadeTransition";
import { SlideTransition } from "../components/transitions/SlideTransition";
import { SceneContainer } from "../components/layout/SceneContainer";
import { PALETTES } from "../utils/colors";

const palette = PALETTES.darkGold;

// ─── Scene 1: Hook ────────────────────────────────────────────────────────────
const HookScene = () => (
  <AbsoluteFill>
    <GradientBackground colorA="#0A0A0A" colorB="#1A0800" angle={160} animate animateSpeed={0.2} />
    <ParticleBackground color={palette.primary} bgColor="transparent" count={35} speed={0.4} />
    <Vignette opacity={0.65} />
    <SceneContainer gap="24px">
      <TextRevealMask
        text="FROM $0"
        maskColor={palette.primary}
        color="#FFFFFF"
        fontSize={160}
        delay={5}
        revealDuration={18}
        exitDuration={12}
      />
      <TextRevealMask
        text="TO $1M"
        maskColor={palette.primary}
        color={palette.primary}
        fontSize={160}
        delay={20}
        revealDuration={18}
        exitDuration={12}
      />
      <SubtitleText
        text="Here's exactly how I did it"
        color="rgba(255,255,255,0.7)"
        fontSize={48}
        delay={40}
        animDuration={20}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 2: Stats ───────────────────────────────────────────────────────────
const StatsScene = () => (
  <AbsoluteFill>
    <SolidBackground color="#0A0A0A" />
    <Vignette opacity={0.4} />
    <SceneContainer gap="48px">
      <SubtitleText
        text="THE RESULTS SPEAK"
        color={palette.primary}
        fontSize={40}
        fontWeight="700"
        delay={0}
        animDuration={15}
      />
      <div style={{ display: "flex", flexDirection: "column", gap: 40, width: "100%", alignItems: "center" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <StatCounter value={1200000} prefix="$" suffix="" color={palette.primary} fontSize={130} delay={10} animDuration={55} formatNumber />
          <SubtitleText text="Revenue in 12 months" color="rgba(255,255,255,0.6)" fontSize={38} delay={20} animDuration={15} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <StatCounter value={47} suffix="K" color="#FFFFFF" fontSize={130} delay={25} animDuration={45} />
          <SubtitleText text="New customers acquired" color="rgba(255,255,255,0.6)" fontSize={38} delay={35} animDuration={15} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
          <StatCounter value={340} suffix="%" color={palette.primary} fontSize={130} delay={40} animDuration={45} />
          <SubtitleText text="Year-over-year growth" color="rgba(255,255,255,0.6)" fontSize={38} delay={50} animDuration={15} />
        </div>
      </div>
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 3: Quote ───────────────────────────────────────────────────────────
const QuoteScene = () => (
  <AbsoluteFill>
    <GradientBackground colorA="#0A0A0A" colorB="#1A0A00" angle={180} animate={false} />
    <Vignette opacity={0.5} />
    <SceneContainer>
      <QuoteCard
        quote="The secret to success is to start before you're ready."
        author="Marie Forleo"
        accentColor={palette.primary}
        quoteFontSize={60}
        delay={5}
        animDuration={25}
      />
    </SceneContainer>
    <LowerThird
      name="Business Coach"
      title="7-Figure Entrepreneur"
      accentColor={palette.primary}
      inFrame={30}
      outFrame={80}
    />
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 4: Steps ───────────────────────────────────────────────────────────
const StepsScene = () => (
  <AbsoluteFill>
    <SolidBackground color="#0A0A0A" />
    <Vignette opacity={0.3} />
    <SceneContainer alignItems="flex-start" padding={80}>
      <KineticTitle
        text="MY 3-STEP FORMULA"
        fontSize={78}
        animation="slideUp"
        animDuration={15}
        textAlign="left"
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <BulletList
        items={[
          "Find a painful problem to solve",
          "Build the simplest solution first",
          "Sell before you build it",
        ]}
        bulletType="number"
        bulletColor={palette.primary}
        staggerFrames={28}
        delay={20}
        fontSize={50}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" />
  </AbsoluteFill>
);

// ─── Scene 5: CTA ─────────────────────────────────────────────────────────────
const CTAScene = () => (
  <AbsoluteFill>
    <SolidBackground color="#0A0A0A" />
    <ParticleBackground color={palette.primary} count={25} speed={0.3} />
    <ConfettiEffect count={50} startFrame={10} gravity={3} />
    <Vignette opacity={0.5} />
    <SceneContainer>
      <KineticTitle
        text="WANT RESULTS LIKE THIS?"
        fontSize={90}
        animation="wordByWord"
        animDuration={15}
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <CallToAction
        text="Follow for more"
        subtext="Free business tips daily"
        bgColor={palette.primary}
        textColor="#000000"
        delay={30}
        pulse
        showArrow
      />
    </SceneContainer>
  </AbsoluteFill>
);

// ─── Main Composition ─────────────────────────────────────────────────────────
export const BusinessReel = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
      <Sequence from={0} durationInFrames={60}>
        <FadeTransition fadeInDuration={15} fadeOutDuration={10}>
          <HookScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={60} durationInFrames={90}>
        <SlideTransition direction="left" color={palette.primary} inDuration={8} holdDuration={2} outDuration={8}>
          <FadeTransition fadeInDuration={8} fadeOutDuration={8}>
            <StatsScene />
          </FadeTransition>
        </SlideTransition>
      </Sequence>

      <Sequence from={150} durationInFrames={90}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <QuoteScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={240} durationInFrames={90}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <StepsScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={330} durationInFrames={60}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={15}>
          <CTAScene />
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
