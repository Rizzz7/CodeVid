/**
 * ScaleIn: Size and opacity animation from small to full size
 * Perfect for emphasizing importance and creating visual impact.
 */

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationPresets, type PresetName } from "./AnimationPresets";

export interface ScaleInConfig {
	from?: number;
	to?: number;
	preset?: PresetName;
	delay?: number;
}

/**
 * Hook to animate scale with spring physics
 * @param config Configuration for scale animation
 * @returns Object with scale and opacity values
 */
export function useScaleIn(config: ScaleInConfig = {}) {
	const {
		from = 0.8,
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

	const scale = interpolate(springValue, [0, 1], [from, to], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	const opacity = interpolate(springValue, [0, 1], [0, 1], {
		extrapolateLeft: "clamp",
		extrapolateRight: "clamp",
	});

	return { scale, opacity };
}

/**
 * Component wrapper for scale in animation
 */
export function ScaleIn({
	children,
	config,
}: {
	children: React.ReactNode;
	config?: ScaleInConfig;
}) {
	const { scale, opacity } = useScaleIn(config);
	return (
		<div
			style={{
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			{children}
		</div>
	);
}
