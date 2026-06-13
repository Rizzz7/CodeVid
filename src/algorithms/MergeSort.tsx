/**
 * Merge Sort Composition - Premium Visualization
 * Educational animation following DSA_ANIMATION_SPEC.md
 */

import React from "react";
import {
	AlgorithmScene,
	useCurrentStep,
} from "../visualizers";
import { ArrayBar, ArrayContainer, DarkTheme } from "../dsa";
import { generateMergeSortSteps, type MergeSortState } from "./MergeSortSteps";

export interface MergeSortCompositionProps {
	/** Input array to sort */
	array?: number[];

	/** Duration multiplier */
	speed?: number;

	/** Auto-play animation */
	autoPlay?: boolean;
}

/**
 * Merge Sort Visualization Component
 */
export function MergeSortVisualization({
	array = [38, 27, 43, 3, 9, 82, 10],
	speed = 1,
	autoPlay = true,
}: MergeSortCompositionProps) {
	const theme = DarkTheme;
	const steps = generateMergeSortSteps(array);
	const currentStep = useCurrentStep(steps);

	if (!currentStep) return null;

	const state = currentStep.state as unknown as MergeSortState;
	const { array: currentArray, comparing, sorted, placing, phase } = state;

	return (
		<AlgorithmScene
			steps={steps}
			title="Merge Sort"
			subtitle="Divide and Conquer Sorting Algorithm"
			autoPlay={autoPlay}
			speed={speed}
			showStepIndicator
			showProgressBar
			theme={theme}
			style={{ minHeight: "100vh" }}
		>
			{() => (
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						gap: theme.spacing * 3,
						alignItems: "center",
						width: "100%",
						maxWidth: "800px",
					}}
				>
					{/* Main Array Visualization */}
					<div
						style={{
							display: "flex",
							flexDirection: "column",
							gap: theme.spacing,
							width: "100%",
							alignItems: "center",
						}}
					>
						<h2
							style={{
								margin: 0,
								color: theme.text,
								fontSize: "18px",
								fontWeight: "600",
							}}
						>
							Current Array State
						</h2>

						<ArrayContainer
							gap={12}
							padding={24}
							centered
							theme={theme}
							style={{ width: "100%" }}
						>
							{currentArray.map((value, index) => {
								const isComparing = comparing.includes(index);
								const isSorted = sorted.includes(index);
								const isPlacing = placing.includes(index);

								let barColor = theme.primary;
								if (phase === "complete" && isSorted) {
									barColor = theme.success;
								} else if (isComparing) {
									barColor = theme.warning;
								} else if (isPlacing) {
									barColor = theme.accent;
								}

								return (
									<div key={index}>
										<ArrayBar
											value={value}
											color={barColor}
											isHighlighted={isComparing || isPlacing}
											isSorted={isSorted && phase === "complete"}
											width={48}
											height={60}
											label={`${index}`}
											theme={theme}
										/>
									</div>
								);
							})}
						</ArrayContainer>
					</div>

					{/* Phase Info */}
					<div
						style={{
							display: "flex",
							gap: theme.spacing,
							justifyContent: "center",
							width: "100%",
						}}
					>
						<div
							style={{
								padding: `${theme.spacing}px ${theme.spacing * 1.5}px`,
								backgroundColor: theme.surface,
								borderRadius: theme.borderRadius,
								border: `${theme.borderWidth}px solid ${theme.border}`,
								fontSize: "13px",
								fontWeight: "600",
								color: theme.accent,
								textTransform: "uppercase",
								letterSpacing: "0.5px",
							}}
						>
							Phase: {phase.toUpperCase()}
						</div>

						<div
							style={{
								padding: `${theme.spacing}px ${theme.spacing * 1.5}px`,
								backgroundColor: theme.surface,
								borderRadius: theme.borderRadius,
								border: `${theme.borderWidth}px solid ${theme.border}`,
								fontSize: "13px",
								fontWeight: "600",
								color: theme.success,
								textTransform: "uppercase",
								letterSpacing: "0.5px",
							}}
						>
							Sorted: {state.sortedCount}/{array.length}
						</div>
					</div>

					{/* Algorithm Stats */}
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "repeat(3, 1fr)",
							gap: theme.spacing,
							width: "100%",
						}}
					>
						{[
							{
								label: "Time Complexity",
								value: "O(n log n)",
								color: theme.accent,
							},
							{
								label: "Space Complexity",
								value: "O(n)",
								color: theme.secondary,
							},
							{
								label: "Stability",
								value: "Stable",
								color: theme.success,
							},
						].map((stat, i) => (
							<div
								key={i}
								style={{
									padding: `${theme.spacing}px`,
									backgroundColor: theme.surface,
									borderRadius: theme.borderRadius,
									border: `${theme.borderWidth}px solid ${theme.border}`,
									textAlign: "center",
								}}
							>
								<div
									style={{
										fontSize: "11px",
										color: theme.textSecondary,
										fontWeight: "600",
										textTransform: "uppercase",
										letterSpacing: "0.5px",
										marginBottom: theme.spacing / 2,
									}}
								>
									{stat.label}
								</div>
								<div
									style={{
										fontSize: "16px",
										fontWeight: "700",
										color: stat.color,
									}}
								>
									{stat.value}
								</div>
							</div>
						))}
					</div>
				</div>
			)}
		</AlgorithmScene>
	);
}

/**
 * Export as Remotion composition
 */
export const MergeSortComposition: React.FC = () => {
	return (
		<MergeSortVisualization
			array={[38, 27, 43, 3, 9, 82, 10]}
			speed={1}
			autoPlay
		/>
	);
};
