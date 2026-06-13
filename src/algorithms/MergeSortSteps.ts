/**
 * Merge Sort Algorithm - Premium Animation
 * Visualizes recursive splitting and efficient merging
 *
 * Follows DSA_ANIMATION_SPEC.md:
 * - Split arrays apart with animation
 * - Merge arrays together with comparisons
 * - Color: Yellow = comparing, Green = sorted, Blue = merging
 */

import { AlgorithmStep } from "../visualizers/PlaybackState";

/**
 * Merge Sort state at each step
 */
export interface MergeSortState extends Record<string, unknown> {
	/** Current array elements */
	array: number[];

	/** Current level of recursion (0 = original, higher = more split) */
	recursionLevel: number;

	/** Indices being compared during merge */
	comparing: number[];

	/** Indices that are sorted in current phase */
	sorted: number[];

	/** Current subarrays being merged */
	subarrays: number[][];

	/** Indices of elements being placed */
	placing: number[];

	/** Phase of algorithm */
	phase: "splitting" | "merging" | "complete";

	/** How many elements are in final sorted position */
	sortedCount: number;
}

/**
 * Generate Merge Sort animation steps
 *
 * @param array Input array to sort
 * @param options Animation options
 * @returns Array of AlgorithmStep for visualization
 */
export function generateMergeSortSteps(
	array: number[],
	options = {
		splitDuration: 40,
		mergeDuration: 50,
		introDuration: 30,
	},
): AlgorithmStep[] {
	const steps: AlgorithmStep[] = [];
	let stepId = 0;

	// Track all comparisons and merges
	const sorted = new Set<number>();
	const comparisons: Array<{
		indices: number[];
		explanation: string;
	}> = [];

	// Simulate merge sort to capture all steps
	const simulateMergeSort = (arr: number[], left: number, right: number) => {
		if (left >= right) return;

		const mid = Math.floor((left + right) / 2);

		// Split phase
		simulateMergeSort(arr, left, mid);
		simulateMergeSort(arr, mid + 1, right);

		// Merge phase
		const leftArr = arr.slice(left, mid + 1);
		const rightArr = arr.slice(mid + 1, right + 1);
		let i = 0,
			j = 0,
			k = left;

		while (i < leftArr.length && j < rightArr.length) {
			comparisons.push({
				indices: [left + i, mid + 1 + j],
				explanation: `Compare ${leftArr[i]} and ${rightArr[j]}`,
			});

			if (leftArr[i] <= rightArr[j]) {
				arr[k] = leftArr[i];
				sorted.add(k);
				i++;
			} else {
				arr[k] = rightArr[j];
				sorted.add(k);
				j++;
			}
			k++;
		}

		while (i < leftArr.length) {
			arr[k] = leftArr[i];
			sorted.add(k);
			i++;
			k++;
		}

		while (j < rightArr.length) {
			arr[k] = rightArr[j];
			sorted.add(k);
			j++;
			k++;
		}
	};

	const arrCopy = [...array];
	simulateMergeSort(arrCopy, 0, array.length - 1);

	// Intro step
	steps.push({
		id: stepId++,
		label: "Initialize",
		explanation:
			"Merge Sort uses divide-and-conquer: recursively split array in half, then merge sorted subarrays.",
		durationFrames: options.introDuration,
		state: {
			array: array,
			recursionLevel: 0,
			comparing: [],
			sorted: [],
			subarrays: [],
			placing: [],
			phase: "splitting",
			sortedCount: 0,
		} as MergeSortState,
	});

	// Split phase visualization
	let level = 1;
	for (let levelStep = 0; levelStep < Math.ceil(Math.log2(array.length)); levelStep++) {
		steps.push({
			id: stepId++,
			label: `Split Level ${level}`,
			explanation: `Recursively divide array in half. Level ${level} of splitting.`,
			durationFrames: options.splitDuration,
			state: {
				array: array,
				recursionLevel: level,
				comparing: [],
				sorted: [],
				subarrays: generateSubarrays(array, level),
				placing: [],
				phase: "splitting",
				sortedCount: 0,
			} as MergeSortState,
		});
		level++;
	}

	// Merge phase visualization - add comparison and merge steps
	let currentSorted = 0;
	for (let i = 0; i < comparisons.length; i++) {
		const comp = comparisons[i];

		steps.push({
			id: stepId++,
			label: `Merge Compare ${i + 1}/${comparisons.length}`,
			explanation: comp.explanation,
			durationFrames: options.mergeDuration,
			state: {
				array: arrCopy,
				recursionLevel: array.length,
				comparing: comp.indices,
				sorted: Array.from(sorted).slice(0, currentSorted),
				subarrays: [],
				placing: comp.indices,
				phase: "merging",
				sortedCount: currentSorted,
			} as MergeSortState,
		});

		currentSorted++;
	}

	// Final sorted step
	steps.push({
		id: stepId++,
		label: "Complete",
		explanation:
			"Array is fully sorted! Merge Sort merged all subarrays efficiently with O(n log n) comparisons.",
		durationFrames: 40,
		state: {
			array: arrCopy,
			recursionLevel: 0,
			comparing: [],
			sorted: Array.from({ length: array.length }, (_, i) => i),
			subarrays: [],
			placing: [],
			phase: "complete",
			sortedCount: array.length,
		} as MergeSortState,
	});

	return steps;
}

/**
 * Generate visual subarrays for recursion level
 */
function generateSubarrays(array: number[], level: number): number[][] {
	const subarrays: number[][] = [];
	const size = Math.pow(2, level);

	for (let i = 0; i < array.length; i += size) {
		subarrays.push(array.slice(i, Math.min(i + size, array.length)));
	}

	return subarrays;
}
