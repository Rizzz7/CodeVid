/**
 * TreeEdge: Connection line between tree nodes
 * Renders a line or bezier curve between two points
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface TreeEdgeProps {
	x1: number;
	y1: number;
	x2: number;
	y2: number;
	color?: string;
	strokeWidth?: number;
	curved?: boolean;
	dashed?: boolean;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function TreeEdge({
	x1,
	y1,
	x2,
	y2,
	color,
	strokeWidth = 2,
	curved = true,
	dashed = false,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: TreeEdgeProps) {
	const edgeColor = color || theme.border;

	const createPath = () => {
		if (curved) {
			const midY = (y1 + y2) / 2;
			return `M ${x1} ${y1} Q ${(x1 + x2) / 2} ${midY} ${x2} ${y2}`;
		}
		return `M ${x1} ${y1} L ${x2} ${y2}`;
	};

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
				{dashed && (
					<style>{`
						.tree-edge-dashed {
							stroke-dasharray: 4, 4;
						}
					`}</style>
				)}
			</defs>
			<path
				d={createPath()}
				fill="none"
				stroke={edgeColor}
				strokeWidth={strokeWidth}
				className={dashed ? "tree-edge-dashed" : ""}
			/>
		</svg>
	);
}
