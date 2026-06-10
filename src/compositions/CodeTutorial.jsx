import { AbsoluteFill, useVideoConfig, Sequence } from "remotion";
import { SolidBackground } from "../components/backgrounds/SolidBackground";
import { ParticleBackground } from "../components/backgrounds/ParticleBackground";
import { KineticTitle } from "../components/text/KineticTitle";
import { SubtitleText } from "../components/text/SubtitleText";
import { SceneContainer } from "../components/layout/SceneContainer";
import { Vignette } from "../components/overlays/Vignette";
import { WatermarkLogo } from "../components/overlays/WatermarkLogo";
import { PALETTES } from "../utils/colors";
import { FadeTransition } from "../components/transitions/FadeTransition";

const palette = PALETTES.neonCyber;

export const CodeTutorial = ({
  title = "BUILD A REACT APP",
  subtitle = "In under 60 seconds",
  accentWord = "REACT",
}) => {
  const { width, height } = useVideoConfig();
  const isReel = height > width;

  // Layout calculations based on aspect ratio
  const containerWidth = isReel ? width * 0.9 : width * 0.65;
  const containerHeight = isReel ? height * 0.45 : height * 0.7;
  
  return (
    <AbsoluteFill>
      <SolidBackground color={palette.bg} />
      <ParticleBackground color={palette.primary} count={isReel ? 40 : 80} speed={0.2} />
      <Vignette opacity={0.7} />
      
      <SceneContainer 
        flexDirection={isReel ? "column" : "row"} 
        justifyContent={isReel ? "center" : "space-between"}
        padding={isReel ? 40 : 100}
        gap={isReel ? "40px" : "60px"}
      >
        {/* Text Section */}
        <div style={{ 
          display: "flex", 
          flexDirection: "column", 
          gap: 20,
          width: isReel ? "100%" : "30%",
          alignItems: isReel ? "center" : "flex-start",
          textAlign: isReel ? "center" : "left"
        }}>
          <KineticTitle
            text={title}
            accentWord={accentWord}
            accentColor={palette.primary}
            animation="slideUp"
            fontSize={isReel ? 90 : 100}
            textAlign={isReel ? "center" : "left"}
          />
          <SubtitleText
            text={subtitle}
            delay={20}
            animation="fade"
            fontSize={isReel ? 40 : 48}
            color="rgba(255,255,255,0.8)"
            textAlign={isReel ? "center" : "left"}
          />
        </div>

        {/* VS Code Placeholder Container */}
        <div style={{
          width: containerWidth,
          height: containerHeight,
          backgroundColor: "rgba(10, 10, 15, 0.8)",
          borderRadius: 16,
          border: `2px solid ${palette.muted}`,
          boxShadow: `0 20px 50px rgba(0,0,0,0.5), 0 0 30px ${palette.primary}33`,
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
          position: "relative",
          transform: "translateY(0px)", // Can be animated
          animation: "float 6s ease-in-out infinite"
        }}>
          {/* Fake VS Code Header */}
          <div style={{
            height: 40,
            backgroundColor: "rgba(20, 20, 25, 0.9)",
            borderBottom: `1px solid ${palette.muted}`,
            display: "flex",
            alignItems: "center",
            padding: "0 16px",
            gap: 8
          }}>
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F" }} />
            <div style={{ 
              marginLeft: "auto", 
              marginRight: "auto", 
              color: palette.muted, 
              fontSize: 14, 
              fontFamily: "sans-serif" 
            }}>
              index.js - VS Code
            </div>
          </div>
          
          {/* Placeholder Text */}
          <div style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: palette.muted,
            fontFamily: "monospace",
            fontSize: isReel ? 24 : 32,
            opacity: 0.5,
            textAlign: "center",
            padding: 20
          }}>
            [ Place VS Code Screen Recording Here ]
          </div>
        </div>
      </SceneContainer>

      <WatermarkLogo text="@yourbrand" position={isReel ? "bottom-right" : "top-right"} />
    </AbsoluteFill>
  );
};