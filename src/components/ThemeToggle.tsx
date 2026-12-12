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
      aria-label="Toggle Obsidian Dark and Gallery White theme"
      title="Toggle theme"
      className="inline-flex h-8 w-8 items-center justify-center rounded-sm border border-[var(--hairline)] bg-[var(--surface)] text-[var(--ink-muted)] transition-colors duration-100 ease-out hover:border-[var(--hairline-strong)] hover:bg-[var(--surface-hover)] hover:text-[var(--ink)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-[var(--ink)] focus-visible:outline-offset-2"
    >
      <Sun className="hidden h-3.5 w-3.5 dark:block" aria-hidden="true" />
      <Moon className="block h-3.5 w-3.5 dark:hidden" aria-hidden="true" />
    </button>
  );
}
