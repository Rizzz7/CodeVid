/**
 * StepIndicator: Shows current step number and total steps
 * Visual indicator of progress through algorithm steps
 */

import React from "react";
import { Theme, DarkTheme } from "../dsa/Theme";

export interface StepIndicatorProps {
	currentStep: number;
	totalSteps: number;
	label?: string;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function StepIndicator({
	currentStep,
	totalSteps,
	label,
	theme = DarkTheme,
	style = {},
}: StepIndicatorProps) {
	const displayStep = currentStep + 1;

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: theme.spacing / 2,
				padding: `${theme.spacing}px`,
				backgroundColor: theme.surface,
				borderRadius: theme.borderRadius,
				border: `${theme.borderWidth}px solid ${theme.border}`,
				...style,
			}}
		>
			{label && (
				<div
					style={{
						fontSize: "12px",
						color: theme.textSecondary,
						fontFamily: theme.fontFamily,
						textTransform: "uppercase",
						letterSpacing: "0.5px",
						fontWeight: "600",
					}}
				>
					{label}
				</div>
			)}
			<div
				style={{
					display: "flex",
					alignItems: "baseline",
					gap: theme.spacing / 2,
				}}
			>
				<span
					style={{
						fontSize: "28px",
						fontWeight: "700",
						color: theme.accent,
						fontFamily: theme.fontFamily,
					}}
				>
					{displayStep}
				</span>
				<span
					style={{
						fontSize: "16px",
						color: theme.textSecondary,
						fontFamily: theme.fontFamily,
						fontWeight: "500",
					}}
				>
					/ {totalSteps}
				</span>
			</div>
		</div>
	);
}
