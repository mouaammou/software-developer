"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import { toggleTheme, useTheme, useThemeSync } from "@/lib/theme";

export default function ThemeToggle({ className }: { className?: string }) {
  const theme = useTheme();
  useThemeSync();
  // unknown until hydration: a neutral name rather than a possibly wrong one
  const label =
    theme === null
      ? "Toggle theme"
      : `Switch to ${theme === "dark" ? "light" : "dark"} theme`;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      className={cn(
        "flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border border-line bg-bg-elevated/85 text-ink shadow-float backdrop-blur-md transition-colors duration-200 hover:text-accent",
        className,
      )}
    >
      {/* both icons render on the server; CSS picks one from the <html>
          class, so the button never flashes the wrong icon */}
      <Sun size={18} strokeWidth={2} className="hidden dark:block" />
      <Moon size={18} strokeWidth={2} className="block dark:hidden" />
    </button>
  );
}
