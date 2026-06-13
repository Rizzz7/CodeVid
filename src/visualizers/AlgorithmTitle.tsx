/**
 * AlgorithmTitle: Header component for algorithm visualization
 * Displays title and optional description
 */

import React from "react";
import { Theme, DarkTheme } from "../dsa/Theme";

export interface AlgorithmTitleProps {
	title: string;
	description?: string;
	subtitle?: string;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function AlgorithmTitle({
	title,
	description,
	subtitle,
	theme = DarkTheme,
	style = {},
}: AlgorithmTitleProps) {
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				gap: theme.spacing,
				padding: `${theme.spacing * 2}px`,
				borderBottom: `${theme.borderWidth}px solid ${theme.border}`,
				...style,
			}}
		>
			<div>
				<h1
					style={{
						margin: 0,
						fontSize: "32px",
						fontWeight: "700",
						color: theme.text,
						fontFamily: theme.fontFamily,
						letterSpacing: "-0.5px",
					}}
				>
					{title}
				</h1>
				{subtitle && (
					<p
						style={{
							margin: `${theme.spacing / 2}px 0 0 0`,
							fontSize: "14px",
							color: theme.accent,
							fontFamily: theme.fontFamily,
							fontWeight: "600",
							textTransform: "uppercase",
							letterSpacing: "0.5px",
						}}
					>
						{subtitle}
					</p>
				)}
			</div>
			{description && (
				<p
					style={{
						margin: 0,
						fontSize: "14px",
						color: theme.textSecondary,
						fontFamily: theme.fontFamily,
						lineHeight: "1.5",
						maxWidth: "600px",
					}}
				>
					{description}
				</p>
			)}
		</div>
	);
}
