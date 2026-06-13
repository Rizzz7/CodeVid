/**
 * StackCell: Single cell in a stack visualization
 * LIFO data structure representation
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface StackCellProps {
	value: string | number;
	index?: number;
	isTop?: boolean;
	isEmpty?: boolean;
	color?: string;
	width?: number;
	height?: number;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function StackCell({
	value,
	index,
	isTop = false,
	isEmpty = false,
	color,
	width = 56,
	height = 56,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: StackCellProps) {
	let backgroundColor = color || theme.surface;
	let borderColor = theme.border;

	if (isTop) {
		backgroundColor = theme.accent;
		borderColor = theme.accent;
	} else if (!isEmpty) {
		backgroundColor = theme.primary;
		borderColor = theme.primary;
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
					border: `${theme.borderWidth}px solid ${borderColor}`,
					borderRadius: theme.borderRadius / 2,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: "14px",
					fontWeight: "600",
					color: isEmpty ? theme.textSecondary : theme.text,
					opacity,
					fontFamily: theme.fontFamily,
					boxShadow: isTop
						? `0 0 12px ${backgroundColor}50`
						: "none",
				}}
			>
				{isEmpty ? "-" : value}
			</div>
			{isTop && (
				<div
					style={{
						fontSize: "11px",
						fontWeight: "600",
						color: theme.accent,
						fontFamily: theme.fontFamily,
						textTransform: "uppercase",
						letterSpacing: "0.5px",
					}}
				>
					TOP
				</div>
			)}
			{typeof index !== "undefined" && (
				<div
					style={{
						fontSize: "11px",
						color: theme.textSecondary,
						fontFamily: theme.fontFamily,
					}}
				>
					[{index}]
				</div>
			)}
		</div>
	);
}
