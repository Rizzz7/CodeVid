/**
 * AlgorithmScene: Main container for algorithm visualization
 * Orchestrates timeline, steps, and explanations
 */

import React from "react";
import { Theme, DarkTheme } from "../dsa/Theme";
import { AlgorithmStep } from "./PlaybackState";
import { useTimelineState, useCurrentStep } from "./TimelineController";

export interface AlgorithmSceneProps {
	/** Steps defining algorithm execution */
	steps: AlgorithmStep[];

	/** Main visualization content (rendered based on current step state) */
	children: (step: AlgorithmStep | null) => React.ReactNode;

	/** Display title */
	title?: string;

	/** Display subtitle */
	subtitle?: string;

	/** Autoplay animation */
	autoPlay?: boolean;

	/** Playback speed multiplier */
	speed?: number;

	/** Show step indicator */
	showStepIndicator?: boolean;

	/** Show progress bar */
	showProgressBar?: boolean;

	/** Theme */
	theme?: Theme;

	/** Container style */
	style?: React.CSSProperties;
}

export function AlgorithmScene({
	steps,
	children,
	title,
	subtitle,
	autoPlay = true,
	speed = 1,
	showStepIndicator = true,
	showProgressBar = true,
	theme = DarkTheme,
	style = {},
}: AlgorithmSceneProps) {
	const timelineState = useTimelineState(steps, autoPlay, speed);
	const currentStep = useCurrentStep(steps);

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: theme.spacing * 2,
				padding: `${theme.spacing * 2}px`,
				backgroundColor: theme.background,
				minHeight: "100vh",
				fontFamily: theme.fontFamily,
				...style,
			}}
		>
			{/* Title */}
			{title && (
				<div>
					<h1
						style={{
							margin: 0,
							fontSize: "28px",
							fontWeight: "700",
							color: theme.text,
							marginBottom: theme.spacing / 2,
						}}
					>
						{title}
					</h1>
					{subtitle && (
						<p
							style={{
								margin: 0,
								fontSize: "14px",
								color: theme.accent,
								fontWeight: "600",
								textTransform: "uppercase",
								letterSpacing: "0.5px",
							}}
						>
							{subtitle}
						</p>
					)}
				</div>
			)}

			{/* Main visualization */}
			<div
				style={{
					flex: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					backgroundColor: theme.surface,
					borderRadius: theme.borderRadius,
					border: `${theme.borderWidth}px solid ${theme.border}`,
					minHeight: "400px",
					padding: `${theme.spacing * 2}px`,
				}}
			>
				{children(currentStep)}
			</div>

			{/* Step information */}
			<div
				style={{
					display: "flex",
					gap: theme.spacing * 2,
					flexWrap: "wrap",
					alignItems: "flex-start",
				}}
			>
				{showStepIndicator && (
					<div
						style={{
							padding: `${theme.spacing}px`,
							backgroundColor: theme.surface,
							borderRadius: theme.borderRadius,
							border: `${theme.borderWidth}px solid ${theme.border}`,
							minWidth: "120px",
						}}
					>
						<div
							style={{
								fontSize: "12px",
								color: theme.textSecondary,
								fontWeight: "600",
								textTransform: "uppercase",
								letterSpacing: "0.5px",
								marginBottom: theme.spacing / 2,
							}}
						>
							Step
						</div>
						<div
							style={{
								fontSize: "24px",
								fontWeight: "700",
								color: theme.accent,
							}}
						>
							{timelineState.currentStep + 1}
							<span
								style={{
									fontSize: "14px",
									color: theme.textSecondary,
									fontWeight: "500",
									marginLeft: theme.spacing / 2,
								}}
							>
								/ {timelineState.totalSteps}
							</span>
						</div>
					</div>
				)}

				{currentStep && (
					<div
						style={{
							flex: 1,
							padding: `${theme.spacing}px`,
							backgroundColor: theme.surface,
							borderRadius: theme.borderRadius,
							border: `${theme.borderWidth}px solid ${theme.border}`,
							minHeight: "80px",
						}}
					>
						<div
							style={{
								fontSize: "12px",
								color: theme.accent,
								fontWeight: "600",
								textTransform: "uppercase",
								letterSpacing: "0.5px",
								marginBottom: theme.spacing / 2,
							}}
						>
							Explanation
						</div>
						<p
							style={{
								margin: 0,
								fontSize: "14px",
								color: theme.text,
								lineHeight: "1.6",
							}}
						>
							{currentStep.explanation}
						</p>
					</div>
				)}
			</div>

			{/* Progress bar */}
			{showProgressBar && (
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						gap: theme.spacing,
					}}
				>
					<div
						style={{
							width: "100%",
							height: "6px",
							backgroundColor: theme.border,
							borderRadius: "3px",
							overflow: "hidden",
						}}
					>
						<div
							style={{
								width: `${timelineState.progress}%`,
								height: "100%",
								backgroundColor: theme.accent,
							}}
						/>
					</div>
					<div
						style={{
							display: "flex",
							justifyContent: "space-between",
							fontSize: "12px",
							color: theme.textSecondary,
						}}
					>
						<span>Frame {timelineState.currentFrame}</span>
						<span>{Math.round(timelineState.progress)}%</span>
					</div>
				</div>
			)}
		</div>
	);
}
