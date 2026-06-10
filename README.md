# 🎬 VideoGen — Social Media Video Component System

A **React-based component system** for generating social media videos (Reels, Shorts, TikToks) and thumbnails using [Remotion](https://remotion.dev). Build videos like you build UIs — compose components onto a timeline.

---

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Open Remotion Studio (visual editor)
npm run studio

# Render a specific composition
npm run render:reel

# Generate a reel thumbnail
npm run render:thumb:reel

# Generate a YouTube thumbnail
npm run render:thumb:youtube
```

---

## 📁 Project Structure

```
src/
├── index.jsx                    # Remotion entry point
├── Root.jsx                     # Composition registry
├── template.jsx                 # ⭐ COPY THIS to start a new video
│
├── components/
│   ├── backgrounds/
│   │   ├── SolidBackground.jsx      # Flat color, animated color transition
│   │   ├── GradientBackground.jsx   # Animated rotating gradient
│   │   ├── VideoBackground.jsx      # Full-bleed video with overlay
│   │   ├── ParticleBackground.jsx   # Floating particles/stars
│   │   └── GridBackground.jsx       # Tech grid, perspective option
│   │
│   ├── text/
│   │   ├── KineticTitle.jsx         # Hero title — slam/slide/word-by-word
│   │   ├── SubtitleText.jsx         # Supporting copy — fade/slide/typewriter
│   │   ├── StatCounter.jsx          # Animated number counter
│   │   ├── QuoteCard.jsx            # Styled quote with attribution
│   │   ├── BulletList.jsx           # Staggered bullet/check list
│   │   └── GlitchText.jsx           # Digital glitch/scramble effect
│   │
│   ├── transitions/
│   │   ├── FadeTransition.jsx       # Fade in/out wrapper
│   │   ├── SlideTransition.jsx      # Directional panel wipe
│   │   ├── ZoomTransition.jsx       # Punch in/pull out zoom
│   │   └── FlashTransition.jsx      # Camera flash / strobe
│   │
│   ├── overlays/
│   │   ├── LowerThird.jsx           # Broadcast name/title bar
│   │   ├── ProgressBar.jsx          # Animated fill bar
│   │   ├── Vignette.jsx             # Cinematic edge darkening
│   │   ├── WatermarkLogo.jsx        # Corner brand watermark
│   │   └── CallToAction.jsx         # Animated CTA button
│   │
│   ├── effects/
│   │   ├── ConfettiEffect.jsx       # Celebration confetti rain
│   │   ├── ShakeEffect.jsx          # Camera shake wrapper
│   │   ├── GlowPulse.jsx            # Pulsing glow halo
│   │   └── ScanLines.jsx            # CRT/VHS scan line overlay
│   │
│   ├── layout/
│   │   ├── SceneContainer.jsx       # Root scene wrapper with flex layout
│   │   ├── AbsolutePosition.jsx     # Precise pixel/percent positioning
│   │   └── SplitScreen.jsx          # Two-panel before/after layout
│   │
│   ├── audio/
│   │   ├── AudioTrack.jsx           # Background music with fade in/out
│   │   └── SoundEffect.jsx          # One-shot SFX at specific frame
│   │
│   └── thumbnails/
│       ├── ReelThumbnail.jsx        # 9:16 reel cover image
│       └── YoutubeThumbnail.jsx     # 16:9 YouTube thumbnail
│
├── compositions/
│   ├── MotivationalReel.jsx         # Example: full motivational reel
│   ├── ReelThumbnailComp.jsx        # Reel thumbnail composition
│   └── YoutubeThumbnailComp.jsx     # YouTube thumbnail composition
│
├── hooks/
│   ├── useAnimatedValue.js          # Animated value with easing
│   └── useSceneProgress.js          # Scene progress 0→1 + helpers
│
└── utils/
    ├── easings.js                   # Custom easing functions
    ├── timing.js                    # Frame/second conversion, durations
    └── colors.js                    # Brand palettes & gradient presets
```

---

## 🎨 Creating a New Video

1. **Copy the template:**
   ```bash
   cp src/template.jsx src/compositions/MyVideo.jsx
   ```

2. **Rename the export** in `MyVideo.jsx`:
   ```jsx
   export const MyVideo = () => { ... }
   ```

3. **Register in `src/Root.jsx`:**
   ```jsx
   import { MyVideo } from "./compositions/MyVideo";

   <Composition
     id="MyVideo"
     component={MyVideo}
     durationInFrames={300}  // 10 seconds @ 30fps
     fps={30}
     width={1080}
     height={1920}  // 9:16 for reels
   />
   ```

4. **Build your scenes** by composing components:
   ```jsx
   const MyScene = () => (
     <AbsoluteFill>
       <ParticleBackground color="#FFD700" />
       <Vignette />
       <SceneContainer>
         <KineticTitle text="MY TITLE" animation="wordByWord" />
         <SubtitleText text="Supporting text" delay={30} />
       </SceneContainer>
       <WatermarkLogo text="@yourbrand" />
     </AbsoluteFill>
   );
   ```

5. **Assemble on the timeline:**
   ```jsx
   export const MyVideo = () => (
     <AbsoluteFill>
       <Sequence from={0} durationInFrames={60}>
         <FadeTransition>
           <MyScene />
         </FadeTransition>
       </Sequence>
     </AbsoluteFill>
   );
   ```

6. **Render:**
   ```bash
   npx remotion render src/index.jsx MyVideo out/my-video.mp4
   ```

---

## 🎬 Video Formats

| Format | Width | Height | Aspect | Use Case |
|--------|-------|--------|--------|----------|
| Reel/Short | 1080 | 1920 | 9:16 | Instagram, TikTok, YouTube Shorts |
| Square | 1080 | 1080 | 1:1 | Instagram Feed |
| Landscape | 1920 | 1080 | 16:9 | YouTube, LinkedIn |
| Reel Thumbnail | 1080 | 1920 | 9:16 | Instagram Reel Cover |
| YT Thumbnail | 1280 | 720 | 16:9 | YouTube Thumbnail |

---

## 🎨 Color Palettes

```js
import { PALETTES } from "./utils/colors";

// Available palettes:
PALETTES.darkGold      // Black + Gold — premium, luxury
PALETTES.neonCyber     // Dark + Cyan/Magenta — tech, gaming
PALETTES.cleanWhite    // White + Black — minimal, editorial
PALETTES.warmSunset    // Dark + Orange/Red — energy, passion
PALETTES.deepPurple    // Dark + Purple — mystery, authority
PALETTES.oceanBlue     // Dark + Blue — trust, professional
```

---

## ⏱️ Timing Reference

```js
import { SCENE_DURATIONS, secToFrames } from "./utils/timing";

SCENE_DURATIONS.flashCard   // 45f  = 1.5s
SCENE_DURATIONS.titleCard   // 60f  = 2s
SCENE_DURATIONS.bodyText    // 90f  = 3s
SCENE_DURATIONS.longBody    // 120f = 4s
SCENE_DURATIONS.transition  // 20f  = 0.67s
SCENE_DURATIONS.callToAction // 75f = 2.5s
SCENE_DURATIONS.outro       // 60f  = 2s

secToFrames(5)  // → 150 frames
```

---

## 🔊 Adding Audio

```jsx
// Background music (entire video)
<AudioTrack
  src="./src/assets/sounds/music.mp3"
  volume={0.4}
  fadeInDuration={30}
  fadeOutDuration={30}
  loop
/>

// Sound effect at frame 60
<SoundEffect src="./src/assets/sounds/whoosh.mp3" triggerFrame={60} />
```

---

## 📸 Generating Thumbnails

```bash
# Reel thumbnail (9:16)
npx remotion still src/index.jsx ReelThumbnailComp out/thumb.jpg --frame=0

# YouTube thumbnail (16:9)
npx remotion still src/index.jsx YoutubeThumbnailComp out/yt-thumb.jpg --frame=0
```

Customize thumbnail content in `src/Root.jsx` via `defaultProps`.

---

## 🛠️ Render Commands

```bash
# Open visual studio
npx remotion studio src/index.jsx

# Render specific composition
npx remotion render src/index.jsx [CompositionId] out/output.mp4

# Render with custom settings
npx remotion render src/index.jsx MyVideo out/video.mp4 --codec=h264 --crf=18

# Generate still/thumbnail
npx remotion still src/index.jsx [CompositionId] out/thumb.jpg --frame=0
```

---

## 📦 Stack

- **[Remotion](https://remotion.dev)** — React-based video rendering
- **[Motion (Framer Motion)](https://motion.dev)** — Advanced animations
- **[React](https://react.dev)** — Component system
- **[Tailwind CSS](https://tailwindcss.com)** — Utility styling
- **[react-sound](https://github.com/leoasis/react-sound)** — Audio playback
