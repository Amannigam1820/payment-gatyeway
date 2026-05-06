"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

const STORAGE_KEY = "pg_theme";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const storedTheme = localStorage.getItem(STORAGE_KEY);
    const nextTheme: Theme = storedTheme === "dark" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  }, []);

  const handleToggle = () => {
    const nextTheme: Theme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    localStorage.setItem(STORAGE_KEY, nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle light and dark theme"
      className="group fixed right-4 top-4 z-50 inline-flex items-center gap-2 rounded-full border border-slate-300/70 bg-white/80 px-3 py-2 text-sm font-medium text-slate-700 shadow-lg backdrop-blur-md transition-all duration-300 hover:scale-105 hover:shadow-xl dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
    >
      <span className="text-base transition-transform duration-300 group-hover:rotate-12">
        {theme === "light" ? "🌙" : "☀️"}
      </span>
      <span>{theme === "light" ? "Dark" : "Light"}</span>
    </button>
  );
}
