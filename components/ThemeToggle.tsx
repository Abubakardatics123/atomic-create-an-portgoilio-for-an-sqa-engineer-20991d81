"use client";

import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
    );
  }

  return (
    <button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative w-10 h-10 rounded-full flex items-center justify-center bg-muted hover:bg-muted/80 transition-all duration-300 border border-border hover:border-indigo-500 group"
      aria-label="Toggle theme"
    >
      <span className="text-lg transition-transform duration-300 group-hover:scale-110">
        {theme === "dark" ? "☀️" : "🌙"}
      </span>
    </button>
  );
}
