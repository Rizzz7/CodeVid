/**
 * ArrayContainer: Layout container for array visualization
 * Manages spacing and alignment of array bars
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface ArrayContainerProps {
	children: React.ReactNode;
	gap?: number;
	direction?: "row" | "column";
	centered?: boolean;
	padding?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function ArrayContainer({
	children,
	gap = 16,
	direction = "row",
	centered = true,
	padding = 24,
	theme = DarkTheme,
	style = {},
}: ArrayContainerProps) {
	return (
		<div
			style={{
				display: "flex",
				flexDirection: direction,
				gap: `${gap}px`,
				alignItems: centered ? "center" : "flex-start",
				justifyContent: centered ? "center" : "flex-start",
				padding: `${padding}px`,
				backgroundColor: theme.surface,
				borderRadius: theme.borderRadius,
				border: `${theme.borderWidth}px solid ${theme.border}`,
				...style,
			}}
		>
			{children}
		</div>
	);
}
