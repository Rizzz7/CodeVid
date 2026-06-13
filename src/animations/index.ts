/**
 * Reusable animation system for Remotion
 * Production-grade animations built on spring physics and interpolation
 */

// Presets
export { AnimationPresets, type PresetName, type SpringConfig } from "./AnimationPresets";

// FadeIn animations
export { FadeIn, useFadeIn, type FadeInConfig } from "./FadeIn";

// SlideUp animations
export { SlideUp, useSlideUp, type SlideUpConfig } from "./SlideUp";

// SlideLeft animations
export { SlideLeft, useSlideLeft, type SlideLeftConfig } from "./SlideLeft";

// ScaleIn animations
export { ScaleIn, useScaleIn, type ScaleInConfig } from "./ScaleIn";

// PopIn animations
export { PopIn, usePopIn, type PopInConfig } from "./PopIn";

// Stagger utilities
export {
	Stagger,
	calculateStaggerDelay,
	useStaggerDelay,
	type StaggerConfig,
} from "./Stagger";
