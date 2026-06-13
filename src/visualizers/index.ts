/**
 * Reusable Algorithm Animation Framework
 * Generic framework for DSA algorithm visualization
 */

// Types
export {
	AlgorithmStep,
	AnimationState,
	TimelineState,
	PlaybackState,
	type PlaybackState as PlaybackStateType,
} from "./PlaybackState";

// Components
export { AlgorithmScene, type AlgorithmSceneProps } from "./AlgorithmScene";
export { AlgorithmTitle, type AlgorithmTitleProps } from "./AlgorithmTitle";
export { StepIndicator, type StepIndicatorProps } from "./StepIndicator";
export { ExplanationPanel, type ExplanationPanelProps } from "./ExplanationPanel";
export { ProgressBar, type ProgressBarProps } from "./ProgressBar";

// Timeline controller
export {
	useTimelineState,
	useAnimationState,
	useCurrentStep,
	getStepFramePosition,
	computeStepDurations,
	type TimelineControllerProps,
} from "./TimelineController";
