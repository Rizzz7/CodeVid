/**
 * ArrayBar: Individual array element visualization
 * Displays a single value with optional highlighting
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface ArrayBarProps {
	value: string | number;
	label?: string;
	isHighlighted?: boolean;
	isComparing?: boolean;
	isSorted?: boolean;
	color?: string;
	width?: number;
	height?: number;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function ArrayBar({
	value,
	label,
	isHighlighted = false,
	isComparing = false,
	isSorted = false,
	color,
	width = 48,
	height = 60,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: ArrayBarProps) {
	let backgroundColor = color || theme.primary;

	if (isHighlighted) {
		backgroundColor = theme.accent;
	} else if (isComparing) {
		backgroundColor = theme.warning;
	} else if (isSorted) {
		backgroundColor = theme.success;
	}

	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				gap: theme.spacing / 2,
				...style,
			}}
		>
			<div
				style={{
					width: `${width}px`,
					height: `${height}px`,
					backgroundColor,
					border: `${theme.borderWidth}px solid ${
						isHighlighted ? theme.accent : theme.border
					}`,
					borderRadius: theme.borderRadius,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: "14px",
					fontWeight: "600",
					color: theme.text,
					opacity,
					fontFamily: theme.fontFamily,
					boxShadow: isHighlighted
						? `0 0 16px ${backgroundColor}40`
						: "none",
				}}
			>
				{value}
			</div>
			{label && (
				<div
					style={{
						fontSize: "12px",
						color: theme.textSecondary,
						fontFamily: theme.fontFamily,
					}}
				>
					{label}
				</div>
			)}
		</div>
	);
}
