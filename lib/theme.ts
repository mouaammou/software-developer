"use client";

import { useEffect, useSyncExternalStore } from "react";
import { STORAGE_KEY } from "./theme-script";

export type Theme = "light" | "dark";

/** Browser toolbar colours, matching --bg in globals.css. */
const barColor: Record<Theme, string> = { light: "#f7f7f5", dark: "#121211" };

const darkQuery = "(prefers-color-scheme: dark)";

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

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value === "dark" || value === "light" ? value : null;
  } catch {
    return null;
  }
}

/** Point every theme-color meta at the page's actual theme, not the OS's. */
function syncBarColor(theme: Theme) {
  document
    .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
    .forEach((meta) => {
      meta.content = barColor[theme];
    });
}

function apply(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  syncBarColor(theme);
}

export function setTheme(theme: Theme) {
  apply(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // private mode / storage disabled: the choice just won't persist
  }
}

export function toggleTheme() {
  setTheme(getSnapshot() === "dark" ? "light" : "dark");
}

/**
 * Mount once: aligns the toolbar colour with the theme the inline script
 * chose, and keeps following the OS while the visitor hasn't picked one.
 */
export function useThemeSync() {
  useEffect(() => {
    syncBarColor(getSnapshot());
    const media = window.matchMedia(darkQuery);
    const onChange = () => {
      if (!storedTheme()) apply(media.matches ? "dark" : "light");
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);
}
