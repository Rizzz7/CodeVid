/**
 * Animation presets for consistent timing across animations.
 * Define spring stiffness, damping, and mass for different motion qualities.
 */

export interface SpringConfig {
	stiffness: number;
	damping: number;
	mass: number;
}

export const AnimationPresets = {
	/**
	 * FAST: Quick, snappy, responsive
	 * Use for UI feedback and micro-interactions
	 */
	FAST: {
		stiffness: 200,
		damping: 25,
		mass: 1,
		durationFrames: 8,
	} as const,

	/**
	 * SMOOTH: Balanced, natural feeling
	 * Use for primary animations and transitions
	 */
	SMOOTH: {
		stiffness: 120,
		damping: 20,
		mass: 1,
		durationFrames: 12,
	} as const,

	/**
	 * PREMIUM: Slow, luxurious, premium feel
	 * Use for hero animations and emphasis
	 */
	PREMIUM: {
		stiffness: 80,
		damping: 18,
		mass: 1.2,
		durationFrames: 18,
	} as const,

	/**
	 * EMPHASIS: Extended, dramatic motion
	 * Use for important state changes and focus animations
	 */
	EMPHASIS: {
		stiffness: 60,
		damping: 15,
		mass: 1.5,
		durationFrames: 24,
	} as const,
} as const;

export type PresetName = keyof typeof AnimationPresets;
