/**
 * SlideLeft: Horizontal entrance animation from right to final position
 * Combines opacity and position for smooth leftward motion.
 */

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationPresets, type PresetName } from "./AnimationPresets";

export interface SlideLeftConfig {
	distance?: number;
	preset?: PresetName;
	delay?: number;
}

/**
 * Hook to animate horizontal translation with spring physics
 * @param config Configuration for slide left animation
 * @returns Object with translateX and opacity values
 */
export function useSlideLeft(config: SlideLeftConfig = {}) {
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

	const translateX = interpolate(springValue, [0, 1], [distance, 0], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	const opacity = interpolate(springValue, [0, 1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	return { translateX, opacity };
}

/**
 * Component wrapper for slide left animation
 */
export function SlideLeft({
	children,
	config,
}: {
	children: React.ReactNode;
	config?: SlideLeftConfig;
}) {
	const { translateX, opacity } = useSlideLeft(config);
	return (
		<div
			style={{
				opacity,
				transform: `translateX(${translateX}px)`,
			}}
		>
			{children}
		</div>
	);
}
