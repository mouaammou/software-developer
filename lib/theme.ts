"use client";

import { useSyncExternalStore } from "react";
import { STORAGE_KEY } from "./theme-script";

export type Theme = "light" | "dark";

/** The <html> class is the source of truth; subscribe to its changes. */
function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });
  return () => observer.disconnect();
}

function getSnapshot(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

/** null on the server: the theme is only known once the script has run. */
function getServerSnapshot(): Theme | null {
  return null;
}

export function useTheme() {
  return useSyncExternalStore<Theme | null>(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
}

export function setTheme(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // private mode / storage disabled: the choice just won't persist
  }
}

export function toggleTheme() {
  setTheme(getSnapshot() === "dark" ? "light" : "dark");
}
