/**
 * LifestyleReel — Lifestyle/Wellness/Motivational Reel Composition
 *
 * A warm, energetic lifestyle reel using morph backgrounds, word highlights,
 * emoji rain, and scrolling tickers. Designed for wellness, fitness, and
 * personal development creators.
 *
 * STRUCTURE:
 * Scene 1 (0-55f):   Hook — Word highlight text on morph background
 * Scene 2 (55-145f): Quote — Inspirational quote with warm gradient
 * Scene 3 (145-235f): Tips — Info cards with emoji icons
 * Scene 4 (235-300f): CTA — Emoji rain + follow prompt
 *
 * Total: 300 frames @ 30fps = 10 seconds
 *
 * REGISTER IN Root.jsx:
 * import { LifestyleReel } from "./compositions/LifestyleReel";
 * <Composition id="LifestyleReel" component={LifestyleReel} durationInFrames={300} fps={30} width={1080} height={1920} />
 */

import { Sequence, AbsoluteFill } from "remotion";
import { MorphBackground } from "../components/backgrounds/MorphBackground";
import { GradientBackground } from "../components/backgrounds/GradientBackground";
import { SolidBackground } from "../components/backgrounds/SolidBackground";
import { WordHighlight } from "../components/text/WordHighlight";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { QuoteCard } from "../components/text/QuoteCard";
import { ScrollingTicker } from "../components/text/ScrollingTicker";
import { InfoCard } from "../components/layout/InfoCard";
import { CallToAction } from "../components/overlays/CallToAction";
import { Vignette } from "../components/overlays/Vignette";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { EmojiRain } from "../components/effects/EmojiRain";
import { FadeTransition } from "../components/transitions/FadeTransition";
import { SceneContainer } from "../components/layout/SceneContainer";
import { AbsolutePosition } from "../components/layout/AbsolutePosition";
import { PALETTES } from "../utils/colors";

const palette = PALETTES.warmSunset;

// ─── Scene 1: Hook ────────────────────────────────────────────────────────────
const HookScene = () => (
  <AbsoluteFill>
    <MorphBackground
      bgColor="#0D0500"
      blobColors={[palette.primary, palette.secondary, "#FF1744"]}
      blobCount={3}
      blobSize={700}
      blur={100}
      opacity={0.5}
    />
    <Vignette opacity={0.6} />
    <SceneContainer gap="32px">
      <SubtitleText
        text="REMINDER FOR TODAY"
        color={palette.primary}
        fontSize={36}
        fontWeight="700"
        letterSpacing={6}
        delay={0}
        animDuration={15}
      />
      <WordHighlight
        text="You are STRONGER than you think"
        highlightWords={["STRONGER"]}
        highlightColor={palette.primary}
        highlightTextColor="#000000"
        textColor="#FFFFFF"
        fontSize={80}
        delay={10}
        staggerFrames={8}
        animDuration={12}
        highlightStyle="pill"
      />
      <SubtitleText
        text="Don't give up on yourself"
        color="rgba(255,255,255,0.65)"
        fontSize={46}
        delay={35}
        animDuration={20}
      />
    </SceneContainer>
    <WatermarkLogo text="@yourbrand" position="top-right" color={palette.primary} />
  </AbsoluteFill>
);

// ─── Scene 2: Quote ───────────────────────────────────────────────────────────
const QuoteScene = () => (
  <AbsoluteFill>
    <GradientBackground
      colorA="#1A0A00"
      colorB="#2A0800"
      colorC="#0A0A0A"
      angle={160}
      animate
      animateSpeed={0.15}
    />
    <Vignette opacity={0.5} />
    <SceneContainer>
      <QuoteCard
        quote="Small daily improvements are the key to staggering long-term results."
        author="Robin Sharma"
        authorTitle="Author & Leadership Expert"
        accentColor={palette.primary}
        quoteFontSize={58}
        delay={5}
        animDuration={28}
      />
    </SceneContainer>
    {/* Scrolling ticker at bottom */}
    <AbsolutePosition bottom={0} left={0} right={0} justifyContent="flex-start" alignItems="flex-end">
      <ScrollingTicker
        items={["BELIEVE IN YOURSELF", "TAKE ACTION TODAY", "PROGRESS NOT PERFECTION", "YOU GOT THIS"]}
        bgColor={palette.primary}
        textColor="#000000"
        dividerColor="#000000"
        fontSize={32}
        speed={3}
        height={64}
      />
    </AbsolutePosition>
    <WatermarkLogo text="@yourbrand" position="top-right" color={palette.primary} />
  </AbsoluteFill>
);

// ─── Scene 3: Tips ────────────────────────────────────────────────────────────
const TipsScene = () => (
  <AbsoluteFill>
    <SolidBackground color="#0A0A0A" />
    <Vignette opacity={0.3} />
    <SceneContainer alignItems="flex-start" padding={80} gap="32px">
      <KineticTitle
        text="3 HABITS THAT CHANGED MY LIFE"
        fontSize={72}
        animation="slideUp"
        animDuration={15}
        textAlign="left"
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <InfoCard
        icon="🌅"
        tag="HABIT 1"
        title="Wake up at 5AM"
        body="2 hours of deep work before the world wakes up"
        accentColor={palette.primary}
        delay={20}
        animDuration={18}
        titleFontSize={46}
        bodyFontSize={34}
      />
      <InfoCard
        icon="📵"
        tag="HABIT 2"
        title="No phone for 1 hour"
        body="Protect your morning mindset from noise"
        accentColor={palette.secondary}
        delay={45}
        animDuration={18}
        titleFontSize={46}
        bodyFontSize={34}
      />
      <InfoCard
        icon="📓"
        tag="HABIT 3"
        title="Journal every night"
        body="Review your wins and set tomorrow's #1 goal"
        accentColor="#FF1744"
        delay={70}
        animDuration={18}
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
    <GradientBackground colorA="#1A0A00" colorB="#0A0A0A" angle={180} animate={false} />
    <EmojiRain
      emojis={["🔥", "💪", "⭐", "✨", "🏆"]}
      count={25}
      startFrame={5}
      gravity={2.5}
      minSize={50}
      maxSize={90}
    />
    <Vignette opacity={0.6} />
    <SceneContainer>
      <KineticTitle
        text="LEVEL UP YOUR LIFE"
        fontSize={100}
        animation="wordByWord"
        animDuration={15}
        accentColor={palette.primary}
        color="#FFFFFF"
      />
      <CallToAction
        text="Follow for more"
        subtext="Daily motivation & habits"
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
export const LifestyleReel = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: "#0A0A0A" }}>
      <Sequence from={0} durationInFrames={55}>
        <FadeTransition fadeInDuration={15} fadeOutDuration={10}>
          <HookScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={55} durationInFrames={90}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <QuoteScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={145} durationInFrames={90}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <TipsScene />
        </FadeTransition>
      </Sequence>

      <Sequence from={235} durationInFrames={65}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={15}>
          <CTAScene />
        </FadeTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
