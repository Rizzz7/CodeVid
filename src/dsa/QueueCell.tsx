/**
 * QueueCell: Single cell in a queue visualization
 * FIFO data structure representation
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface QueueCellProps {
	value: string | number;
	index?: number;
	isHead?: boolean;
	isTail?: boolean;
	isEmpty?: boolean;
	color?: string;
	width?: number;
	height?: number;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function QueueCell({
	value,
	index,
	isHead = false,
	isTail = false,
	isEmpty = false,
	color,
	width = 56,
	height = 56,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: QueueCellProps) {
	let backgroundColor = color || theme.surface;
	let borderColor = theme.border;

	if (isHead) {
		backgroundColor = theme.accent;
		borderColor = theme.accent;
	} else if (isTail) {
		backgroundColor = theme.secondary;
		borderColor = theme.secondary;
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
					boxShadow:
						isHead || isTail
							? `0 0 12px ${backgroundColor}50`
							: "none",
				}}
			>
				{isEmpty ? "-" : value}
			</div>
			{(isHead || isTail) && (
				<div
					style={{
						fontSize: "11px",
						fontWeight: "600",
						color: isHead ? theme.accent : theme.secondary,
						fontFamily: theme.fontFamily,
						textTransform: "uppercase",
						letterSpacing: "0.5px",
					}}
				>
					{isHead ? "HEAD" : "TAIL"}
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
