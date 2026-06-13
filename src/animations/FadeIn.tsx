/**
 * FadeIn: Opacity animation from 0 to 1
 * Perfect for content reveal and entrance animations.
 */

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationPresets, type PresetName } from "./AnimationPresets";

export interface FadeInConfig {
	from?: number;
	to?: number;
	preset?: PresetName;
	delay?: number;
}

/**
 * Hook to animate opacity with spring physics
 * @param config Configuration for fade animation
 * @returns Current opacity value (0-1)
 */
export function useFadeIn(config: FadeInConfig = {}) {
	const {
		from = 0,
		to = 1,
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

	return interpolate(springValue, [0, 1], [from, to], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});
}

/**
 * Component wrapper for opacity animation
 */
export function FadeIn({
	children,
	config,
}: {
	children: React.ReactNode;
	config?: FadeInConfig;
}) {
	const opacity = useFadeIn(config);
	return <div style={{ opacity }}>{children}</div>;
}
