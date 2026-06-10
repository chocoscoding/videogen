/**
 * SceneContainer
 *
 * DESCRIPTION:
 * The root wrapper for every scene. Sets up the absolute positioning context,
 * clip overflow, and provides a flex layout system for positioning content.
 * Every scene should start with SceneContainer as its outermost element.
 *
 * VISUAL CUE:
 * Invisible structural component — it's the "stage" that all other components
 * perform on. Ensures consistent sizing and overflow clipping across all scenes.
 *
 * USE CASES:
 * - Wrap EVERY scene/composition as the outermost element
 * - Provides the positioning context for absolute-positioned overlays
 * - Ensures content doesn't overflow the frame
 *
 * PROPS:
 * @param {React.ReactNode} children - Scene content
 * @param {string} [justifyContent="center"] - Vertical alignment of content
 * @param {string} [alignItems="center"] - Horizontal alignment of content
 * @param {string} [flexDirection="column"] - Flex direction for content layout
 * @param {number} [padding=80] - Inner padding in px
 * @param {string} [gap="32px"] - Gap between direct children
 */

export const SceneContainer = ({
  children,
  justifyContent = "center",
  alignItems = "center",
  flexDirection = "column",
  padding = 80,
  gap = "32px",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        overflow: "hidden",
        display: "flex",
        flexDirection,
        justifyContent,
        alignItems,
        padding,
        gap,
        boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
};
