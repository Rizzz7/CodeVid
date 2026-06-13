/**
 * TreeNode: Single tree node visualization
 * Represents a node in a tree structure
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface TreeNodeProps {
	value: string | number;
	color?: string;
	radius?: number;
	isHighlighted?: boolean;
	isVisited?: boolean;
	opacity?: number;
	offsetX?: number;
	offsetY?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function TreeNode({
	value,
	color,
	radius = 24,
	isHighlighted = false,
	isVisited = false,
	opacity = 1,
	offsetX = 0,
	offsetY = 0,
	theme = DarkTheme,
	style = {},
}: TreeNodeProps) {
	let backgroundColor = color || theme.primary;

	if (isHighlighted) {
		backgroundColor = theme.accent;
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
						? `0 0 16px ${backgroundColor}60`
						: "none",
				}}
			>
				{value}
			</div>
		</div>
	);
}
