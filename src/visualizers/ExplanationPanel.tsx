/**
 * ExplanationPanel: Displays explanation text for current step
 * Renders algorithm step explanations and insights
 */

import React from "react";
import { Theme, DarkTheme } from "../dsa/Theme";

export interface ExplanationPanelProps {
	explanation: string;
	title?: string;
	expanded?: boolean;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function ExplanationPanel({
	explanation,
	title,
	expanded = true,
	theme = DarkTheme,
	style = {},
}: ExplanationPanelProps) {
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: theme.spacing,
				padding: `${theme.spacing * 1.5}px`,
				backgroundColor: theme.surface,
				borderRadius: theme.borderRadius,
				border: `${theme.borderWidth}px solid ${theme.border}`,
				minHeight: expanded ? "120px" : "auto",
				maxHeight: expanded ? "200px" : "auto",
				overflow: "hidden",
				...style,
			}}
		>
			{title && (
				<div
					style={{
						fontSize: "13px",
						fontWeight: "600",
						color: theme.accent,
						fontFamily: theme.fontFamily,
						textTransform: "uppercase",
						letterSpacing: "0.5px",
					}}
				>
					{title}
				</div>
			)}
			<p
				style={{
					margin: 0,
					fontSize: "14px",
					color: theme.text,
					fontFamily: theme.fontFamily,
					lineHeight: "1.6",
					letterSpacing: "0.3px",
				}}
			>
				{explanation}
			</p>
		</div>
	);
}
