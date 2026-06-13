/**
 * GraphEdge: Connection between graph nodes with optional direction
 * Renders lines, arrows, and weighted edges
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface GraphEdgeProps {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
	color?: string;
	weight?: string | number;
	strokeWidth?: number;
	directed?: boolean;
	isHighlighted?: boolean;
	dashed?: boolean;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function GraphEdge({
	x1,
	y1,
	x2,
	y2,
	color,
	weight,
	strokeWidth = 2,
	directed = true,
	isHighlighted = false,
	dashed = false,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: GraphEdgeProps) {
	const edgeColor =
		color || (isHighlighted ? theme.accent : theme.border);

	const arrowSize = 12;

	// Calculate arrow direction
	const angle = Math.atan2(y2 - y1, x2 - x1);
	const arrowX = x2 - arrowSize * Math.cos(angle);
	const arrowY = y2 - arrowSize * Math.sin(angle);

	return (
		<svg
			style={{
				position: "absolute",
				left: 0,
				top: 0,
				pointerEvents: "none",
				opacity,
				...style,
			}}
		>
			<defs>
				{directed && (
					<marker
						id={`arrowhead-${x1}-${y1}-${x2}-${y2}`}
						markerWidth="10"
						markerHeight="10"
						refX="9"
						refY="3"
						orient="auto"
					>
						<polygon
							points="0 0, 10 3, 0 6"
							fill={edgeColor}
						/>
					</marker>
				)}
			</defs>
			<line
				x1={x1}
				y1={y1}
				x2={arrowX}
				y2={arrowY}
				stroke={edgeColor}
				strokeWidth={strokeWidth}
				strokeDasharray={dashed ? "4 4" : "0"}
				markerEnd={
					directed
						? `url(#arrowhead-${x1}-${y1}-${x2}-${y2})`
						: undefined
				}
			/>
			{weight && (
				<text
					x={(x1 + x2) / 2}
					y={(y1 + y2) / 2 - 8}
					fill={theme.text}
					fontSize="12"
					fontWeight="600"
					textAnchor="middle"
					fontFamily={theme.fontFamily}
				>
					{weight}
				</text>
			)}
		</svg>
	);
}
