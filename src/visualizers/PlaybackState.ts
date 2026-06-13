/**
 * Core types for algorithm animation framework
 * Generic types for step-based DSA algorithm visualization
 */

/**
 * Single step in an algorithm execution
 * Defines state, visualization, and explanation for each step
 */
export interface AlgorithmStep {
	/** Unique identifier for this step */
	id: string | number;

	/** Display label for the step (e.g., "Compare arr[0] and arr[1]") */
	label: string;

	/** Detailed explanation of what happens in this step */
	explanation: string;

	/** Duration in frames for this step */
	durationFrames: number;

	/** Algorithm-specific state (visualization data) */
	state: Record<string, unknown>;

	/** Animation delay before this step starts (optional) */
	delayFrames?: number;

	/** Optional visual metadata (colors, highlights, etc.) */
	metadata?: Record<string, unknown>;
}

/**
 * Animation state for rendering transitions between steps
 */
export interface AnimationState {
	/** Current step being displayed */
	currentStepIndex: number;

	/** Progress within current step (0-1) */
	stepProgress: number;

	/** Global animation frame count */
	frameCount: number;

	/** Whether animation is playing or paused */
	isPlaying: boolean;

	/** Direction: 1 for forward, -1 for backward */
	direction: 1 | -1;
}

/**
 * Timeline state for controlling algorithm progression
 */
export interface TimelineState {
	/** Total number of steps in algorithm */
	totalSteps: number;

	/** Current step index */
	currentStep: number;

	/** Total frames in entire timeline */
	totalFrames: number;

	/** Current frame in entire timeline */
	currentFrame: number;

	/** Is timeline paused */
	isPaused: boolean;

	/** Playback speed multiplier (1 = normal, 2 = double speed) */
	speed: number;

	/** Can go to previous step */
	canGoBack: boolean;

	/** Can go to next step */
	canGoForward: boolean;

	/** Progress percentage (0-100) */
	progress: number;
}

/**
 * Playback control state
 */
export interface PlaybackState {
	/** Is currently playing */
	isPlaying: boolean;

	/** Current playback speed (1 = normal) */
	speed: number;

	/** Can rewind to previous step */
	canRewind: boolean;

	/** Can fast forward to next step */
	canFastForward: boolean;

	/** Current step being displayed */
	currentStep: AlgorithmStep | null;

	/** Steps from current step index onwards */
	remainingSteps: number;
}
