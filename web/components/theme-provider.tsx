"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
	theme: Theme;
	toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function getInitialTheme(): Theme {
	if (typeof window === "undefined") {
		return "light";
	}

	const saved = window.localStorage.getItem("zoomify-theme");
	if (saved === "light" || saved === "dark") {
		return saved;
	}

	return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

export function ThemeProvider({ children }: { children: ReactNode }) {
	const [theme, setTheme] = useState<Theme>("light");
	const [mounted, setMounted] = useState(false);

	useEffect(() => {
		const initialTheme = getInitialTheme();
		setTheme(initialTheme);
		setMounted(true);
	}, []);

	useEffect(() => {
		if (!mounted) {
			return;
		}

		document.documentElement.classList.toggle("dark", theme === "dark");
		document.documentElement.dataset.theme = theme;
		window.localStorage.setItem("zoomify-theme", theme);
	}, [mounted, theme]);

	const value = useMemo<ThemeContextValue>(
		() => ({
			theme,
			toggleTheme: () => setTheme((current) => (current === "dark" ? "light" : "dark")),
		}),
		[theme],
	);

	return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
	const context = useContext(ThemeContext);

	if (!context) {
		throw new Error("useTheme must be used within ThemeProvider");
	}

	return context;
}
