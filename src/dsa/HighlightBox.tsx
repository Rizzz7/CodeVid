/**
 * HighlightBox: Highlight area for emphasizing regions or comparisons
 * Semi-transparent overlay to draw attention
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface HighlightBoxProps {
	width?: number;
	height?: number;
	color?: string;
	opacity?: number;
	strokeWidth?: number;
	offsetX?: number;
	offsetY?: number;
	label?: string;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function HighlightBox({
	width = 120,
	height = 80,
	color,
	opacity = 0.15,
	strokeWidth = 2,
	offsetX = 0,
	offsetY = 0,
	label,
	theme = DarkTheme,
	style = {},
}: HighlightBoxProps) {
	const boxColor = color || theme.accent;

	return (
		<div
			style={{
				position: "absolute",
				width: `${width}px`,
				height: `${height}px`,
				left: `${offsetX}px`,
				top: `${offsetY}px`,
				backgroundColor: boxColor,
				opacity,
				border: `${strokeWidth}px solid ${boxColor}`,
				borderRadius: theme.borderRadius,
				...style,
			}}
		>
			{label && (
				<div
					style={{
						position: "absolute",
						bottom: "-24px",
						left: "50%",
						transform: "translateX(-50%)",
						fontSize: "12px",
						fontWeight: "600",
						color: boxColor,
						fontFamily: theme.fontFamily,
						whiteSpace: "nowrap",
					}}
				>
					{label}
				</div>
			)}
		</div>
	);
}
