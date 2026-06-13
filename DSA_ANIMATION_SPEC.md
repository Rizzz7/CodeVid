# DSA Animation Specification

This document defines how algorithms are visualized.

## Global Principles

* Motion should teach.
* Motion should reveal state changes.
* Motion should never be decorative.
* Every color change must communicate meaning.
* Every movement must communicate meaning.

## Binary Search

Visual:

* Horizontal array
* Left pointer
* Right pointer
* Mid pointer

Animation:

* Mid calculation animates
* Search range shrinks
* Eliminated elements fade and desaturate
* Current comparison pulses

Color Language:

* Blue = active search range
* Yellow = current mid
* Red = eliminated
* Green = answer

## Linear Search

Visual:

* Horizontal array

Animation:

* Scan left to right
* Current element scales slightly
* Previous elements dim

Color Language:

* Yellow = current
* Green = found
* Gray = checked

## Bubble Sort

Visual:

* Vertical bars

Animation:

* Compare pair
* Pulse compared bars
* Swap animation
* Sorted bars lock in place

Color Language:

* Yellow = comparing
* Red = swapping
* Green = sorted

## Selection Sort

Visual:

* Vertical bars

Animation:

* Current minimum highlighted
* Scan range animated
* Swap highlighted

## Merge Sort

Visual:

* Recursive splitting
* Merge reconstruction

Animation:

* Split arrays apart
* Merge arrays together

## BFS

Visual:

* Graph

Animation:

* Queue visible
* Visited nodes glow
* Traversal path animated

## DFS

Visual:

* Graph

Animation:

* Stack visible
* Traversal path animated
* Backtracking animated

## Dijkstra

Visual:

* Weighted graph

Animation:

* Priority queue visible
* Distance updates animate
* Best path highlighted

## Trees

Animation:

* Node creation
* Traversal highlights
* Edge emphasis

## Dynamic Programming

Animation:

* Table fill
* Dependency arrows
* Cell updates

## Visual Style

* Dark theme
* Modern SaaS appearance
* Premium motion
* Fast pacing
* Minimal clutter

## Typography

* Large headings
* Short explanations
* Explanation synchronized with state changes

## Motion

Use:

* spring()
* interpolate()
* Sequence()

Avoid:

* CSS keyframes
* abrupt jumps
* decorative animations
