/**
 * AbsolutePosition
 *
 * DESCRIPTION:
 * Places its children at an exact position within the frame using absolute
 * positioning. Supports percentage-based or pixel-based positioning from
 * any edge. The utility component for precise element placement.
 *
 * VISUAL CUE:
 * Invisible structural component — positions any element exactly where you
 * want it in the frame. Essential for overlays, watermarks, and elements
 * that need to be at a specific location regardless of other content.
 *
 * USE CASES:
 * - Placing a watermark in a specific corner
 * - Positioning a lower-third at the bottom of the frame
 * - Placing a CTA at a specific vertical position
 * - Overlaying elements at precise coordinates
 * - Creating split-screen layouts
 *
 * PROPS:
 * @param {React.ReactNode} children - Content to position
 * @param {number|string} [top] - Distance from top (px or "50%")
 * @param {number|string} [bottom] - Distance from bottom
 * @param {number|string} [left] - Distance from left
 * @param {number|string} [right] - Distance from right
 * @param {string} [transform] - CSS transform for centering ("translate(-50%,-50%)")
 * @param {string} [display="flex"] - Display type
 * @param {string} [alignItems="center"] - Flex align
 * @param {string} [justifyContent="center"] - Flex justify
 */

export const AbsolutePosition = ({
  children,
  top,
  bottom,
  left,
  right,
  transform,
  display = "flex",
  alignItems = "center",
  justifyContent = "center",
}) => {
  return (
    <div
      style={{
        position: "absolute",
        top,
        bottom,
        left,
        right,
        transform,
        display,
        alignItems,
        justifyContent,
      }}
    >
      {children}
    </div>
  );
};
