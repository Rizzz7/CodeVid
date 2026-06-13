/**
 * PopIn: Exuberant scale animation with elasticity
 * Creates a playful, energetic entrance with slight overshoot.
 */

import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { AnimationPresets, type PresetName } from "./AnimationPresets";

export interface PopInConfig {
	from?: number;
	to?: number;
	preset?: PresetName;
	delay?: number;
	elasticity?: number;
}

/**
 * Hook to animate pop in with elastic spring
 * @param config Configuration for pop in animation
 * @returns Object with scale and opacity values
 */
export function usePopIn(config: PopInConfig = {}) {
	const {
		from = 0.5,
		to = 1,
		preset = "FAST",
		delay = 0,
		elasticity = true,
	} = config;

	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	const presetConfig = AnimationPresets[preset];

	const adjustedFrame = Math.max(0, frame - Math.round(delay * fps));

	const springValue = spring({
		frame: adjustedFrame,
		fps,
		config: {
			damping: elasticity ? presetConfig.damping * 0.7 : presetConfig.damping,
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
 * Component wrapper for pop in animation
 */
export function PopIn({
	children,
	config,
}: {
	children: React.ReactNode;
	config?: PopInConfig;
}) {
	const { scale, opacity } = usePopIn(config);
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
