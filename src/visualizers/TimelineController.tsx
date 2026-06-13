/**
 * TimelineController: Manages algorithm step progression
 * Calculates frames, transitions, and step timing
 */

import { useCurrentFrame, useVideoConfig } from "remotion";
import { AlgorithmStep, AnimationState, TimelineState } from "./PlaybackState";

export interface TimelineControllerProps {
	steps: AlgorithmStep[];
	autoPlay?: boolean;
	speed?: number;
}

/**
 * Calculate which step and progress we're in
 */
export function useTimelineState(
	steps: AlgorithmStep[],
	autoPlay = true,
	speed = 1,
): TimelineState {
	const frame = useCurrentFrame();
	useVideoConfig();

	// Calculate total frames needed for all steps
	const totalFrames = steps.reduce(
		(sum, step) => sum + (step.durationFrames || 0),
		0,
	);

	// Apply speed multiplier
	const adjustedFrame = frame * speed;
	const adjustedTotal = totalFrames / speed;

	// Find current step
	let currentFrame = 0;
	let currentStep = 0;

	for (let i = 0; i < steps.length; i++) {
		const stepDuration = steps[i].durationFrames || 0;
		if (currentFrame + stepDuration > adjustedFrame) {
			currentStep = i;
			break;
		}
		currentFrame += stepDuration;
	}

	const progress = (adjustedFrame / adjustedTotal) * 100;

	return {
		totalSteps: steps.length,
		currentStep: Math.min(currentStep, steps.length - 1),
		totalFrames: totalFrames,
		currentFrame: Math.floor(adjustedFrame),
		isPaused: !autoPlay,
		speed: speed,
		canGoBack: currentStep > 0,
		canGoForward: currentStep < steps.length - 1,
		progress: Math.min(progress, 100),
	};
}

/**
 * Get animation state for current frame
 */
export function useAnimationState(
	steps: AlgorithmStep[],
	autoPlay = true,
	speed = 1,
): AnimationState {
	const timelineState = useTimelineState(steps, autoPlay, speed);

	const currentStep = steps[timelineState.currentStep];
	const stepDuration = currentStep?.durationFrames || 1;
	let stepProgress = 0;

	// Calculate progress within current step
	let accumulatedFrames = 0;
	for (let i = 0; i < timelineState.currentStep; i++) {
		accumulatedFrames += steps[i].durationFrames || 0;
	}
	stepProgress = Math.min(
		(timelineState.currentFrame - accumulatedFrames) / stepDuration,
		1,
	);

	return {
		currentStepIndex: timelineState.currentStep,
		stepProgress: stepProgress,
		frameCount: timelineState.currentFrame,
		isPlaying: !timelineState.isPaused,
		direction: 1,
	};
}

/**
 * Get current step data
 */
export function useCurrentStep(steps: AlgorithmStep[]): AlgorithmStep | null {
	const { currentStep } = useTimelineState(steps);
	return steps[currentStep] || null;
}

/**
 * Helper to calculate frame position for a specific step
 */
export function getStepFramePosition(
	steps: AlgorithmStep[],
	stepIndex: number,
): number {
	let framePosition = 0;
	for (let i = 0; i < Math.min(stepIndex, steps.length); i++) {
		framePosition += steps[i].durationFrames || 0;
	}
	return framePosition;
}

/**
 * Helper to validate and compute step durations
 */
export function computeStepDurations(steps: AlgorithmStep[]): AlgorithmStep[] {
	return steps.map((step) => ({
		...step,
		durationFrames: step.durationFrames || 60,
	}));
}
