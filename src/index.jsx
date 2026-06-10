/**
 * index.jsx — Remotion Entry Point
 *
 * This file registers the root composition with Remotion.
 * Do not modify this file unless you're changing the root component.
 */

import { registerRoot } from "remotion";
import { RemotionRoot } from "./Root";

registerRoot(RemotionRoot);
