"use client";

import { Moon, Sun } from "lucide-react";

const THEME_STORAGE_KEY = "study-os-theme";

export function ThemeToggle() {
  const handleToggle = () => {
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains("dark");
    if (isCurrentlyDark) {
      root.classList.remove("dark");
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, "light");
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    } else {
      root.classList.add("dark");
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, "dark");
      } catch {
        // Ignore storage errors in restricted browsing modes
      }
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      aria-label="Toggle light and dark theme"
      title="Toggle theme"
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E7E5E4] bg-white text-[#57534E] transition-colors hover:border-[#0F766E]/40 hover:text-[#0F766E] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:border-teal-400/40 dark:hover:text-teal-300"
    >
      <Moon className="h-4 w-4 dark:hidden" aria-hidden="true" />
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden="true" />
    </button>
  );
}
