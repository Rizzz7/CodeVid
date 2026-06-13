/**
 * MatrixCell: Single cell in a matrix/grid visualization
 * 2D array and grid structure representation
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface MatrixCellProps {
	value: string | number;
	row?: number;
	col?: number;
	isHighlighted?: boolean;
	isVisited?: boolean;
	isPath?: boolean;
	color?: string;
	width?: number;
	height?: number;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function MatrixCell({
	value,
	row,
	col,
	isHighlighted = false,
	isVisited = false,
	isPath = false,
	color,
	width = 48,
	height = 48,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: MatrixCellProps) {
	let backgroundColor = color || theme.surface;

	if (isHighlighted) {
		backgroundColor = theme.accent;
	} else if (isPath) {
		backgroundColor = theme.warning;
	} else if (isVisited) {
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
					borderRadius: theme.borderRadius / 2,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: "13px",
					fontWeight: "600",
					color: theme.text,
					opacity,
					fontFamily: theme.fontFamily,
					boxShadow: isHighlighted
						? `0 0 12px ${backgroundColor}50`
						: "none",
				}}
			>
				{value}
			</div>
			{(typeof row !== "undefined" || typeof col !== "undefined") && (
				<div
					style={{
						fontSize: "10px",
						color: theme.textSecondary,
						fontFamily: theme.fontFamily,
					}}
				>
					{typeof row !== "undefined" && typeof col !== "undefined"
						? `[${row},${col}]`
						: typeof row !== "undefined"
							? `R${row}`
							: `C${col}`}
				</div>
			)}
		</div>
	);
}
