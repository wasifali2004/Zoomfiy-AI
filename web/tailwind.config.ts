import type { Config } from "tailwindcss";

const config: Config = {
	darkMode: "class",
	content: [
		"./app/**/*.{js,ts,jsx,tsx,mdx}",
		"./components/**/*.{js,ts,jsx,tsx,mdx}",
		"./lib/**/*.{js,ts,jsx,tsx,mdx}",
	],
	theme: {
		extend: {
			fontFamily: {
				sans: [
					"Inter",
					"ui-sans-serif",
					"system-ui",
					"-apple-system",
					"BlinkMacSystemFont",
					"Segoe UI",
					"sans-serif",
				],
			},
			colors: {
				ink: "rgb(var(--ink) / <alpha-value>)",
				muted: "rgb(var(--muted) / <alpha-value>)",
				line: "rgb(var(--line) / <alpha-value>)",
				paper: "rgb(var(--paper) / <alpha-value>)",
				soft: "rgb(var(--soft) / <alpha-value>)",
				success: "rgb(var(--success) / <alpha-value>)",
				warn: "rgb(var(--warn) / <alpha-value>)",
			},
			boxShadow: {
				soft: "0 16px 50px rgb(var(--shadow) / 0.1)",
			},
		},
	},
	plugins: [],
};

export default config;
