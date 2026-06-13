/**
 * ProgressBar: Visual progress indicator through algorithm
 * Shows current position in total timeline
 */

import React from "react";
import { Theme, DarkTheme } from "../dsa/Theme";

export interface ProgressBarProps {
	current: number;
	total: number;
	showPercentage?: boolean;
	height?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function ProgressBar({
	current,
	total,
	showPercentage = true,
	height = 8,
	theme = DarkTheme,
	style = {},
}: ProgressBarProps) {
	const progress = Math.min(Math.max(current / total, 0), 1) * 100;

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: theme.spacing,
				...style,
			}}
		>
			<div
				style={{
					width: "100%",
					height: `${height}px`,
					backgroundColor: theme.border,
					borderRadius: height / 2,
					overflow: "hidden",
					position: "relative",
				}}
			>
				<div
					style={{
						width: `${progress}%`,
						height: "100%",
						backgroundColor: theme.accent,
						borderRadius: height / 2,
					}}
				/>
			</div>
			{showPercentage && (
				<div
					style={{
						display: "flex",
						justifyContent: "space-between",
						alignItems: "center",
					}}
				>
					<span
						style={{
							fontSize: "12px",
							color: theme.textSecondary,
							fontFamily: theme.fontFamily,
						}}
					>
						Step {current + 1} of {total}
					</span>
					<span
						style={{
							fontSize: "12px",
							fontWeight: "600",
							color: theme.accent,
							fontFamily: theme.fontFamily,
						}}
					>
						{Math.round(progress)}%
					</span>
				</div>
			)}
		</div>
	);
}
