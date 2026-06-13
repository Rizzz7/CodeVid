/**
 * Theme configuration for DSA visualizations
 * Provides consistent styling across all components
 */

export interface Theme {
	// Colors
	background: string;
	surface: string;
	primary: string;
	secondary: string;
	accent: string;
	text: string;
	textSecondary: string;
	border: string;
	success: string;
	warning: string;
	error: string;

	// Spacing
	spacing: number;

	// Typography
	fontSize: number;
	fontFamily: string;

	// Border
	borderWidth: number;
	borderRadius: number;
}

export const DarkTheme: Theme = {
	background: "#0a0e27",
	surface: "#1a1f3a",
	primary: "#6366f1",
	secondary: "#8b5cf6",
	accent: "#ec4899",
	text: "#f1f5f9",
	textSecondary: "#94a3b8",
	border: "#334155",
	success: "#10b981",
	warning: "#f59e0b",
	error: "#ef4444",
	spacing: 8,
	fontSize: 16,
	fontFamily: "'Inter', sans-serif",
	borderWidth: 2,
	borderRadius: 8,
};

export const LightTheme: Theme = {
	background: "#f8fafc",
	surface: "#e2e8f0",
	primary: "#4f46e5",
	secondary: "#7c3aed",
	accent: "#db2777",
	text: "#1e293b",
	textSecondary: "#64748b",
	border: "#cbd5e1",
	success: "#059669",
	warning: "#d97706",
	error: "#dc2626",
	spacing: 8,
	fontSize: 16,
	fontFamily: "'Inter', sans-serif",
	borderWidth: 2,
	borderRadius: 8,
};
