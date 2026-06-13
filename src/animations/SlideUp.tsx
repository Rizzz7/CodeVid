/**
 * SlideUp: Vertical entrance animation from bottom to final position
 * Combines opacity and position for smooth upward motion.
 */

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationPresets, type PresetName } from "./AnimationPresets";

export interface SlideUpConfig {
	distance?: number;
	preset?: PresetName;
	delay?: number;
}

/**
 * Hook to animate vertical translation with spring physics
 * @param config Configuration for slide up animation
 * @returns Object with translateY and opacity values
 */
export function useSlideUp(config: SlideUpConfig = {}) {
	const {
		distance = 40,
		preset = "SMOOTH",
		delay = 0,
	} = config;

	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const presetConfig = AnimationPresets[preset];

	const adjustedFrame = Math.max(0, frame - Math.round(delay * fps));

	const springValue = spring({
		frame: adjustedFrame,
		fps,
		config: {
			damping: presetConfig.damping,
			mass: presetConfig.mass,
			stiffness: presetConfig.stiffness,
		},
	});

	const translateY = interpolate(springValue, [0, 1], [distance, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	const opacity = interpolate(springValue, [0, 1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	return { translateY, opacity };
}

/**
 * Component wrapper for slide up animation
 */
export function SlideUp({
	children,
	config,
}: {
	children: React.ReactNode;
	config?: SlideUpConfig;
}) {
	const { translateY, opacity } = useSlideUp(config);
	return (
		<div
			style={{
				opacity,
				transform: `translateY(${translateY}px)`,
			}}
		>
			{children}
		</div>
	);
}
