/**
 * GraphNode: Single graph node visualization
 * Represents a node in a graph structure
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface GraphNodeProps {
	value: string | number;
	color?: string;
	radius?: number;
	isHighlighted?: boolean;
	isVisited?: boolean;
	isDirect?: boolean;
	opacity?: number;
	offsetX?: number;
	offsetY?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function GraphNode({
	value,
	color,
	radius = 28,
	isHighlighted = false,
	isVisited = false,
	isDirect = false,
	opacity = 1,
	offsetX = 0,
	offsetY = 0,
	theme = DarkTheme,
	style = {},
}: GraphNodeProps) {
	let backgroundColor = color || theme.primary;

	if (isHighlighted) {
		backgroundColor = theme.accent;
	} else if (isDirect) {
		backgroundColor = theme.warning;
	} else if (isVisited) {
		backgroundColor = theme.success;
	}

	return (
		<div
			style={{
				position: "absolute",
				left: `${offsetX}px`,
				top: `${offsetY}px`,
				opacity,
				...style,
			}}
		>
			<div
				style={{
					width: `${radius * 2}px`,
					height: `${radius * 2}px`,
					borderRadius: "50%",
					backgroundColor,
					border: `${theme.borderWidth}px solid ${
						isHighlighted ? theme.accent : theme.border
					}`,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					fontSize: "14px",
					fontWeight: "700",
					color: theme.text,
					fontFamily: theme.fontFamily,
					boxShadow: isHighlighted
						? `0 0 20px ${backgroundColor}80`
						: "none",
					cursor: "pointer",
				}}
			>
				{value}
			</div>
		</div>
	);
}
