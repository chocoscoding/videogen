/**
 * ReelThumbnailComp — Reel Thumbnail Composition
 *
 * A standalone composition for generating Instagram/TikTok/YouTube Shorts
 * thumbnails. Render as a still image (frame 0) using:
 *
 *   npx remotion still src/index.jsx ReelThumbnailComp out/thumb.jpg
 *
 * Customize the defaultProps in Root.jsx to change the thumbnail content.
 */

import { AbsoluteFill } from "remotion";
import { ReelThumbnail } from "../components/thumbnails/ReelThumbnail";

export const ReelThumbnailComp = ({
  title = "YOUR TITLE",
  subtitle,
  bgColor = "#0A0A0A",
  bgImageSrc,
  accentColor = "#FFD700",
  titleColor = "#FFFFFF",
  titleFontSize = 140,
  brandText = "@yourbrand",
  topLabel,
  titlePosition = "center",
}) => {
  return (
    <AbsoluteFill>
      <ReelThumbnail
        title={title}
        subtitle={subtitle}
        bgColor={bgColor}
        bgImageSrc={bgImageSrc}
        accentColor={accentColor}
        titleColor={titleColor}
        titleFontSize={titleFontSize}
        brandText={brandText}
        topLabel={topLabel}
        titlePosition={titlePosition}
        showGradientOverlay={!!bgImageSrc}
      />
    </AbsoluteFill>
  );
};
