/**
 * Pointer: Arrow/pointer indicator for positions
 * Used to highlight specific indices or positions
 */

import React from "react";
import { Theme, DarkTheme } from "./Theme";

export interface PointerProps {
	label?: string;
	color?: string;
	direction?: "up" | "down" | "left" | "right";
	length?: number;
	thickness?: number;
	offsetX?: number;
	offsetY?: number;
	opacity?: number;
	theme?: Theme;
	style?: React.CSSProperties;
}

export function Pointer({
	label,
	color,
	direction = "down",
	length = 32,
	thickness = 3,
	offsetX = 0,
	offsetY = 0,
	opacity = 1,
	theme = DarkTheme,
	style = {},
}: PointerProps) {
	const pointerColor = color || theme.accent;

	const getArrowPath = () => {
		const arrowSize = 8;
		switch (direction) {
			case "up":
				return `M 0,${length} L -${arrowSize},${length - arrowSize} L ${arrowSize},${
					length - arrowSize
				}`;
			case "down":
				return `M 0,0 L -${arrowSize},-${arrowSize} L ${arrowSize},-${arrowSize}`;
			case "left":
				return `M ${length},0 L ${length - arrowSize},-${arrowSize} L ${
					length - arrowSize
				},${arrowSize}`;
			case "right":
				return `M 0,0 L ${arrowSize - arrowSize},-${arrowSize} L ${arrowSize - arrowSize},${arrowSize}`;
			default:
				return "";
		}
	};

	return (
		<div
			style={{
				display: "flex",
				flexDirection: direction === "up" || direction === "down" ? "column" : "row",
				alignItems: "center",
				gap: theme.spacing / 2,
				transform: `translate(${offsetX}px, ${offsetY}px)`,
				opacity,
				...style,
			}}
		>
			<svg
				width={direction === "left" || direction === "right" ? length : 16}
				height={direction === "up" || direction === "down" ? length : 16}
				viewBox={`0 0 ${length} ${length}`}
				style={{ color: pointerColor }}
			>
				<line
					x1={direction === "left" || direction === "right" ? 0 : 8}
					y1={direction === "up" || direction === "down" ? 0 : 8}
					x2={
						direction === "left"
							? length
							: direction === "right"
								? 0
								: 8
					}
					y2={
						direction === "up"
							? length
							: direction === "down"
								? 0
								: 8
					}
					stroke={pointerColor}
					strokeWidth={thickness}
				/>
				<path
					d={getArrowPath()}
					fill={pointerColor}
					stroke="none"
				/>
			</svg>
			{label && (
				<div
					style={{
						fontSize: "13px",
						fontWeight: "600",
						color: pointerColor,
						fontFamily: theme.fontFamily,
					}}
				>
					{label}
				</div>
			)}
		</div>
	);
}
