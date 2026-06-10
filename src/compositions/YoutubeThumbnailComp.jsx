/**
 * YoutubeThumbnailComp — YouTube Thumbnail Composition
 *
 * A standalone composition for generating YouTube video thumbnails (16:9).
 * Render as a still image using:
 *
 *   npx remotion still src/index.jsx YoutubeThumbnailComp out/yt-thumb.jpg
 *
 * Customize the defaultProps in Root.jsx to change the thumbnail content.
 */

import { AbsoluteFill } from "remotion";
import { YoutubeThumbnail } from "../components/thumbnails/YoutubeThumbnail";

export const YoutubeThumbnailComp = ({
  title = "WATCH THIS",
  subtitle,
  bgColor = "#0A0A0A",
  bgImageSrc,
  subjectImageSrc,
  accentColor = "#FF0000",
  titleColor = "#FFFFFF",
  titleFontSize = 100,
  showBadge = false,
  badgeText = "NEW",
  textSide = "left",
}) => {
  return (
    <AbsoluteFill>
      <YoutubeThumbnail
        title={title}
        subtitle={subtitle}
        bgColor={bgColor}
        bgImageSrc={bgImageSrc}
        subjectImageSrc={subjectImageSrc}
        accentColor={accentColor}
        titleColor={titleColor}
        titleFontSize={titleFontSize}
        showBadge={showBadge}
        badgeText={badgeText}
        textSide={textSide}
      />
    </AbsoluteFill>
  );
};
