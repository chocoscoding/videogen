/**
 * CodingTutorialVideo — Developer / Coding Tutorial Composition
 *
 * A full YouTube-style coding tutorial video (16:9, 1920×1080).
 * Automatically has a REEL VARIANT — pass `reelMode={true}` or register
 * the CodingTutorialReel composition (9:16, 1080×1920) which uses the same
 * component with reelMode forced on.
 *
 * ─── SCENE STRUCTURE ────────────────────────────────────────────────────────
 *
 *  Scene 1 — INTRO (0–120f / 0–4s)
 *    Full-screen title card. Channel name, video title, hook subtitle.
 *    Gradient background, kinetic title animation.
 *
 *  Scene 2 — OVERVIEW (120–270f / 4–9s)
 *    VS Code window slides in. Side panel shows "What you'll build" bullet list.
 *    Chapter label appears at top.
 *
 *  Scene 3 — CODE WALKTHROUGH (270–510f / 9–17s)
 *    VS Code window is the hero. Animated code lines appear.
 *    Side panel shows key concept callout + stat.
 *
 *  Scene 4 — KEY INSIGHT (510–630f / 17–21s)
 *    Full-screen quote/insight card. Bold text, accent color.
 *
 *  Scene 5 — OUTRO / CTA (630–750f / 21–25s)
 *    Subscribe CTA, social handles, next video teaser.
 *
 *  Total: 750 frames @ 30fps = 25 seconds
 *
 * ─── REEL MODE ──────────────────────────────────────────────────────────────
 *  When reelMode=true (or height > width), the layout switches to 9:16:
 *  - VS Code window stacks above text content
 *  - Side panel moves below the editor
 *  - Font sizes scale down for the narrower format
 *  - All scenes still play in the same order
 *
 * ─── CUSTOMIZATION ──────────────────────────────────────────────────────────
 *  All content is driven by defaultProps in Root.jsx. Edit those to change
 *  the video title, code content, colors, brand name, etc.
 *
 * PROPS:
 * @param {boolean} [reelMode=false] - Force 9:16 reel layout
 * @param {string} [accentColor="#007ACC"] - Brand accent color
 * @param {string} [bgColor="#0F0F0F"] - Background color
 * @param {string} [brandName="@devbrand"] - Channel/brand handle
 * @param {string} [videoTitle="Build a Full-Stack App in 10 Minutes"] - Main title
 * @param {string} [videoSubtitle="React + Node.js + TypeScript"] - Subtitle/tech stack
 * @param {string} [fileName="App.tsx"] - File shown in VS Code tab
 * @param {string} [vsCodeTheme="dark"] - VS Code theme
 * @param {string[]} [whatYoullBuild] - Bullet list for overview scene
 * @param {string} [keyInsightQuote] - Quote for the insight scene
 * @param {string} [keyInsightAuthor] - Author for the insight quote
 * @param {string} [ctaText] - CTA button text
 * @param {string} [ctaSubtext] - CTA subtext
 */

import { AbsoluteFill, Sequence, useVideoConfig } from "remotion";
import { GradientBackground } from "../components/backgrounds/GradientBackground";
import { SolidBackground } from "../components/backgrounds/SolidBackground";
import { ParticleBackground } from "../components/backgrounds/ParticleBackground";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { BulletList } from "../components/text/BulletList";
import { QuoteCard } from "../components/text/QuoteCard";
import { StatCounter } from "../components/text/StatCounter";
import { CodeHighlight, SYNTAX_COLORS } from "../components/text/CodeHighlight";
import { CallToAction } from "../components/overlays/CallToAction";
import { Vignette } from "../components/overlays/Vignette";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { LowerThird } from "../components/overlays/LowerThird";
import { ChapterLabel } from "../components/overlays/ChapterLabel";
import { FadeTransition } from "../components/transitions/FadeTransition";
import { DevVideoLayout } from "../components/layout/DevVideoLayout";
import { SceneContainer } from "../components/layout/SceneContainer";

// ─── Timeline constants ───────────────────────────────────────────────────────
const S1_START = 0;
const S1_DUR = 120;   // 4s  — Intro title card

const S2_START = 120;
const S2_DUR = 150;   // 5s  — Overview / what you'll build

const S3_START = 270;
const S3_DUR = 240;   // 8s  — Code walkthrough

const S4_START = 510;
const S4_DUR = 120;   // 4s  — Key insight

const S5_START = 630;
const S5_DUR = 120;   // 4s  — Outro / CTA

export const TOTAL_FRAMES = S5_START + S5_DUR; // 750

// ─── Default code lines for the walkthrough scene ────────────────────────────
const DEFAULT_CODE_LINES = [
  { code: "import { useState, useEffect } from 'react';", color: SYNTAX_COLORS.keyword },
  { code: "import { api } from './lib/api';", color: SYNTAX_COLORS.keyword },
  { code: "" },
  { code: "interface User {", color: SYNTAX_COLORS.type },
  { code: "  id: string;", color: SYNTAX_COLORS.variable },
  { code: "  name: string;", color: SYNTAX_COLORS.variable },
  { code: "  email: string;", color: SYNTAX_COLORS.variable },
  { code: "}", color: SYNTAX_COLORS.type },
  { code: "" },
  { code: "export const UserDashboard = () => {", color: SYNTAX_COLORS.function },
  { code: "  const [users, setUsers] = useState<User[]>([]);", color: SYNTAX_COLORS.variable },
  { code: "  const [loading, setLoading] = useState(true);", color: SYNTAX_COLORS.variable },
  { code: "" },
  { code: "  useEffect(() => {", color: SYNTAX_COLORS.keyword },
  { code: "    api.getUsers().then(setUsers);", color: SYNTAX_COLORS.function },
  { code: "    setLoading(false);", color: SYNTAX_COLORS.function },
  { code: "  }, []);", color: SYNTAX_COLORS.default },
  { code: "" },
  { code: "  // Render the dashboard", color: SYNTAX_COLORS.comment },
  { code: "  return (", color: SYNTAX_COLORS.default },
  { code: "    <div className=\"dashboard\">", color: SYNTAX_COLORS.string },
  { code: "      {users.map(u => <UserCard key={u.id} {...u} />)}", color: SYNTAX_COLORS.variable },
  { code: "    </div>", color: SYNTAX_COLORS.string },
  { code: "  );", color: SYNTAX_COLORS.default },
  { code: "};", color: SYNTAX_COLORS.default },
];

// ─── Scene 1: Intro Title Card ────────────────────────────────────────────────
const IntroScene = ({ accentColor, bgColor, brandName, videoTitle, videoSubtitle, reelMode }) => {
  const titleSize = reelMode ? 88 : 96;
  const subtitleSize = reelMode ? 36 : 42;

  return (
    <AbsoluteFill>
      <GradientBackground
        colorA={bgColor}
        colorB={accentColor + "22"}
        colorC="#1A1A2E"
        angle={145}
        animate
        animateSpeed={0.15}
      />
      <ParticleBackground
        color={accentColor}
        bgColor="transparent"
        count={reelMode ? 25 : 40}
        speed={0.3}
        minSize={1}
        maxSize={3}
        glow
      />
      <Vignette opacity={0.6} />

      <SceneContainer gap={reelMode ? "24px" : "28px"} padding={reelMode ? 60 : 100}>
        {/* Brand label */}
        <SubtitleText
          text={brandName}
          color={accentColor}
          fontSize={reelMode ? 28 : 32}
          fontWeight="700"
          delay={0}
          animDuration={20}
          animation="fade"
        />

        {/* Main title */}
        <KineticTitle
          text={videoTitle}
          fontSize={titleSize}
          animation="wordByWord"
          animDuration={18}
          delay={10}
          accentColor={accentColor}
          accentWord={videoTitle.split(" ")[0]}
          letterSpacing={-1}
          textShadow={`0 0 40px ${accentColor}40, 0 4px 20px rgba(0,0,0,0.8)`}
        />

        {/* Accent line */}
        <div
          style={{
            width: 80,
            height: 3,
            backgroundColor: accentColor,
            borderRadius: 2,
            boxShadow: `0 0 12px ${accentColor}`,
          }}
        />

        {/* Subtitle / tech stack */}
        <SubtitleText
          text={videoSubtitle}
          color="rgba(255,255,255,0.65)"
          fontSize={subtitleSize}
          delay={40}
          animDuration={20}
          animation="slideUp"
          fontWeight="400"
        />
      </SceneContainer>

      <WatermarkLogo text={brandName} position="top-right" opacity={0.5} fontSize={28} />
    </AbsoluteFill>
  );
};

// ─── Scene 2: Overview — What You'll Build ────────────────────────────────────
const OverviewScene = ({
  accentColor, bgColor, brandName, fileName, vsCodeTheme,
  whatYoullBuild, reelMode,
}) => {
  const titleSize = reelMode ? 52 : 44;
  const bulletSize = reelMode ? 34 : 38;

  const topBar = (
    <ChapterLabel
      chapterNumber="01"
      chapterTitle="What You'll Build"
      brandName={brandName}
      accentColor={accentColor}
      delay={5}
      showProgress
      progressStartFrame={0}
      progressFillDuration={S2_DUR}
    />
  );

  const sidePanel = (
    <div style={{ display: "flex", flexDirection: "column", gap: reelMode ? 16 : 24 }}>
      <KineticTitle
        text="What You'll Build"
        fontSize={titleSize}
        animation="slideUp"
        animDuration={18}
        delay={15}
        accentColor={accentColor}
        accentWord="Build"
        textAlign="left"
        letterSpacing={-0.5}
      />
      <BulletList
        items={whatYoullBuild}
        bulletType="arrow"
        bulletColor={accentColor}
        fontSize={bulletSize}
        staggerFrames={22}
        delay={30}
        animDuration={14}
        gap={reelMode ? 16 : 20}
      />
    </div>
  );

  return (
    <AbsoluteFill>
      <SolidBackground color={bgColor} />
      <Vignette opacity={0.3} />
      <DevVideoLayout
        reelMode={reelMode}
        topContent={topBar}
        sideContent={!reelMode ? sidePanel : null}
        bottomContent={reelMode ? sidePanel : null}
        bgColor={bgColor}
        accentColor={accentColor}
        fileName={fileName}
        vsCodeTheme={vsCodeTheme}
        vsCodeAnimateIn={8}
        editorWidthRatio={0.60}
        placeholderLabel="[ VS Code Recording — Scene 2 ]"
      />
      <WatermarkLogo text={brandName} position="top-right" opacity={0.4} fontSize={26} />
    </AbsoluteFill>
  );
};

// ─── Scene 3: Code Walkthrough ────────────────────────────────────────────────
const WalkthroughScene = ({
  accentColor, bgColor, brandName, fileName, vsCodeTheme,
  codeLines, reelMode,
}) => {
  const topBar = (
    <ChapterLabel
      chapterNumber="02"
      chapterTitle="Code Walkthrough"
      brandName={brandName}
      accentColor={accentColor}
      delay={5}
      showProgress
      progressStartFrame={0}
      progressFillDuration={S3_DUR}
    />
  );

  const sidePanel = (
    <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
      <SubtitleText
        text="KEY CONCEPT"
        color={accentColor}
        fontSize={22}
        fontWeight="700"
        delay={20}
        animDuration={15}
        animation="fade"
      />
      <KineticTitle
        text="Type-Safe API Calls"
        fontSize={reelMode ? 44 : 52}
        animation="slideUp"
        animDuration={18}
        delay={30}
        accentColor={accentColor}
        accentWord="Type-Safe"
        textAlign="left"
        letterSpacing={-0.5}
      />
      <SubtitleText
        text="Using TypeScript interfaces to ensure your API responses are always correctly typed — no more runtime surprises."
        color="rgba(255,255,255,0.6)"
        fontSize={reelMode ? 26 : 30}
        delay={50}
        animDuration={20}
        animation="slideUp"
        fontWeight="400"
        textAlign="left"
      />

      {/* Stat */}
      <div
        style={{
          display: "flex",
          alignItems: "baseline",
          gap: 8,
          marginTop: 8,
        }}
      >
        <StatCounter
          value={73}
          suffix="%"
          color={accentColor}
          fontSize={reelMode ? 64 : 80}
          delay={80}
          animDuration={40}
        />
        <SubtitleText
          text="fewer runtime errors"
          color="rgba(255,255,255,0.5)"
          fontSize={reelMode ? 22 : 26}
          delay={100}
          animDuration={15}
          animation="fade"
          fontWeight="400"
        />
      </div>
    </div>
  );

  return (
    <AbsoluteFill>
      <SolidBackground color={bgColor} />
      <Vignette opacity={0.25} />
      <DevVideoLayout
        reelMode={reelMode}
        topContent={topBar}
        sideContent={!reelMode ? sidePanel : null}
        bottomContent={reelMode ? (
          <SubtitleText
            text="Type-Safe API Calls — 73% fewer runtime errors"
            color="rgba(255,255,255,0.7)"
            fontSize={30}
            delay={20}
            animDuration={15}
            animation="fade"
            fontWeight="500"
          />
        ) : null}
        bgColor={bgColor}
        accentColor={accentColor}
        fileName={fileName}
        vsCodeTheme={vsCodeTheme}
        vsCodeAnimateIn={0}
        editorWidthRatio={0.62}
        placeholderLabel="[ VS Code Recording — Scene 3 ]"
        editorContent={
          <CodeHighlight
            lines={codeLines}
            staggerFrames={9}
            delay={15}
            showCursor
            fontSize={reelMode ? 11 : 13}
            lineHeight={reelMode ? 18 : 21}
          />
        }
      />
      <WatermarkLogo text={brandName} position="top-right" opacity={0.4} fontSize={26} />
    </AbsoluteFill>
  );
};

// ─── Scene 4: Key Insight ─────────────────────────────────────────────────────
const InsightScene = ({ accentColor, bgColor, brandName, keyInsightQuote, keyInsightAuthor, reelMode }) => (
  <AbsoluteFill>
    <GradientBackground
      colorA={bgColor}
      colorB={accentColor + "18"}
      angle={160}
      animate
      animateSpeed={0.1}
    />
    <Vignette opacity={0.5} />
    <SceneContainer padding={reelMode ? 60 : 120}>
      <QuoteCard
        quote={keyInsightQuote}
        author={keyInsightAuthor}
        accentColor={accentColor}
        quoteFontSize={reelMode ? 52 : 62}
        authorFontSize={reelMode ? 28 : 34}
      />
    </SceneContainer>
    <WatermarkLogo text={brandName} position="top-right" opacity={0.4} fontSize={26} />
  </AbsoluteFill>
);

// ─── Scene 5: Outro / CTA ─────────────────────────────────────────────────────
const OutroScene = ({ accentColor, bgColor, brandName, ctaText, ctaSubtext, reelMode }) => (
  <AbsoluteFill>
    <SolidBackground color={bgColor} />
    <ParticleBackground
      color={accentColor}
      bgColor="transparent"
      count={reelMode ? 20 : 35}
      speed={0.25}
      minSize={1}
      maxSize={3}
      glow
    />
    <Vignette opacity={0.5} />
    <SceneContainer gap={reelMode ? "28px" : "36px"} padding={reelMode ? 60 : 100}>
      <KineticTitle
        text={ctaText}
        fontSize={reelMode ? 80 : 100}
        animation="scale"
        animDuration={22}
        delay={0}
        accentColor={accentColor}
        accentWord={ctaText.split(" ").pop()}
        letterSpacing={-1}
        textShadow={`0 0 40px ${accentColor}30`}
      />
      <SubtitleText
        text={ctaSubtext}
        color="rgba(255,255,255,0.55)"
        fontSize={reelMode ? 30 : 36}
        delay={20}
        animDuration={18}
        animation="fade"
        fontWeight="400"
      />
      <CallToAction
        text="Subscribe"
        subtext="New videos every week"
        bgColor={accentColor}
        textColor="#FFFFFF"
        fontSize={reelMode ? 36 : 42}
        delay={35}
        animDuration={20}
        pulse
        showArrow={false}
      />

      {/* Social handle */}
      <LowerThird
        name={brandName}
        title="Subscribe for more dev content"
        accentColor={accentColor}
        bgColor="rgba(0,0,0,0.7)"
        nameFontSize={reelMode ? 36 : 44}
        titleFontSize={reelMode ? 22 : 28}
        inFrame={50}
        slideFrom="bottom"
        animDuration={18}
      />
    </SceneContainer>
  </AbsoluteFill>
);

// ─── Main Composition ─────────────────────────────────────────────────────────
export const CodingTutorialVideo = ({
  reelMode = false,
  accentColor = "#007ACC",
  bgColor = "#0F0F0F",
  brandName = "@devbrand",
  videoTitle = "Build a Full-Stack App in 10 Minutes",
  videoSubtitle = "React + Node.js + TypeScript",
  fileName = "App.tsx",
  vsCodeTheme = "dark",
  whatYoullBuild = [
    "REST API with Express + TypeScript",
    "React frontend with hooks",
    "Type-safe data fetching",
    "Deploy to Vercel in 60 seconds",
  ],
  keyInsightQuote = "The best code is the code you don't have to debug at 2am.",
  keyInsightAuthor = "Every Senior Developer",
  ctaText = "Found This Helpful?",
  ctaSubtext = "Drop a like and subscribe — it helps more than you know.",
  codeLines = DEFAULT_CODE_LINES,
}) => {
  const { width, height } = useVideoConfig();
  const isReel = reelMode || height > width;

  const sceneProps = {
    accentColor,
    bgColor,
    brandName,
    fileName,
    vsCodeTheme,
    reelMode: isReel,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: bgColor }}>

      {/* ── Scene 1: Intro ──────────────────────────────────────────────── */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <FadeTransition fadeInDuration={20} fadeOutDuration={12}>
          <IntroScene
            {...sceneProps}
            videoTitle={videoTitle}
            videoSubtitle={videoSubtitle}
          />
        </FadeTransition>
      </Sequence>

      {/* ── Scene 2: Overview ───────────────────────────────────────────── */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <FadeTransition fadeInDuration={12} fadeOutDuration={10}>
          <OverviewScene
            {...sceneProps}
            whatYoullBuild={whatYoullBuild}
          />
        </FadeTransition>
      </Sequence>

      {/* ── Scene 3: Code Walkthrough ───────────────────────────────────── */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <FadeTransition fadeInDuration={10} fadeOutDuration={10}>
          <WalkthroughScene
            {...sceneProps}
            codeLines={codeLines}
          />
        </FadeTransition>
      </Sequence>

      {/* ── Scene 4: Key Insight ────────────────────────────────────────── */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <FadeTransition fadeInDuration={12} fadeOutDuration={12}>
          <InsightScene
            {...sceneProps}
            keyInsightQuote={keyInsightQuote}
            keyInsightAuthor={keyInsightAuthor}
          />
        </FadeTransition>
      </Sequence>

      {/* ── Scene 5: Outro / CTA ────────────────────────────────────────── */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <FadeTransition fadeInDuration={12} fadeOutDuration={18}>
          <OutroScene
            {...sceneProps}
            ctaText={ctaText}
            ctaSubtext={ctaSubtext}
          />
        </FadeTransition>
      </Sequence>

    </AbsoluteFill>
  );
};
