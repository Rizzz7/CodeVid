/**
 * CodeBlock: Source code display component
 * Renders code with syntax highlighting (basic)
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface CodeBlockProps {
	code: string;
	language?: string;
	fontSize?: number;
	lineNumbers?: boolean;
	highlightLines?: number[];
	theme?: Theme;
	style?: React.CSSProperties;
}

export function CodeBlock({
	code,
	fontSize = 12,
	lineNumbers = true,
	highlightLines = [],
	theme = DarkTheme,
	style = {},
}: CodeBlockProps) {
	const lines = code.split("\n");

	return (
		<div
			style={{
				backgroundColor: theme.background,
				border: `${theme.borderWidth}px solid ${theme.border}`,
				borderRadius: theme.borderRadius,
				overflow: "hidden",
				fontFamily: "'Fira Code', monospace",
				fontSize: `${fontSize}px`,
				...style,
			}}
		>
			<div
				style={{
					display: "flex",
					maxHeight: "300px",
					overflow: "auto",
				}}
			>
				{lineNumbers && (
					<div
						style={{
							backgroundColor: theme.surface,
							padding: "12px 8px",
							color: theme.textSecondary,
							textAlign: "right",
							userSelect: "none",
							borderRight: `1px solid ${theme.border}`,
							minWidth: "40px",
						}}
					>
						{lines.map((_, i) => (
							<div key={i}>{i + 1}</div>
						))}
					</div>
				)}
				<div
					style={{
						flex: 1,
						padding: "12px 16px",
						color: theme.text,
						whiteSpace: "pre",
						overflow: "auto",
					}}
				>
					{lines.map((line, i) => (
						<div
							key={i}
							style={{
								backgroundColor: highlightLines.includes(i)
									? `${theme.accent}20`
									: "transparent",
								paddingLeft: "8px",
								color: highlightLines.includes(i)
									? theme.accent
									: theme.text,
							}}
						>
							{line}
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
