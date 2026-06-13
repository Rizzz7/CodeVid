/**
 * Stagger: Orchestrate sequential animations for multiple items
 * Automatically calculates delays for smooth cascading motion.
 */

import React from "react";

export interface StaggerConfig {
	itemIndex: number;
	baseDelay?: number;
	staggerDelay?: number;
}

/**
 * Calculate delay for a staggered item
 * @param config Configuration for stagger calculation
 * @returns Delay in seconds
 */
export function calculateStaggerDelay(config: StaggerConfig): number {
	const {
		itemIndex,
		baseDelay = 0,
		staggerDelay = 0.1,
	} = config;

	return baseDelay + itemIndex * staggerDelay;
}

/**
 * Component wrapper for staggered children animations
 * Automatically applies calculated delays to each child
 */
export function Stagger({
	children,
	baseDelay = 0,
	staggerDelay = 0.1,
}: {
	children: React.ReactNode;
	baseDelay?: number;
	staggerDelay?: number;
}) {
	return React.Children.map(children, (child, index) => {
		if (!React.isValidElement(child)) return child;

		const delay = calculateStaggerDelay({
			itemIndex: index,
			baseDelay,
			staggerDelay,
		});

		return React.cloneElement(child, {
			// Pass delay to child's animation config
			// Expected child structure: has a config prop with animation
			"data-stagger-delay": delay,
		} as React.Attributes);
	});
}

/**
 * Hook helper for extracting stagger delay from element props
 * @param element HTML element with data-stagger-delay attribute
 * @returns Delay in seconds or 0
 */
export function useStaggerDelay(element: HTMLElement | null): number {
	if (!element) return 0;
	const delay = element.getAttribute("data-stagger-delay");
	return delay ? parseFloat(delay) : 0;
}
