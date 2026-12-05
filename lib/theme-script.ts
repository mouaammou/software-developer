/*
 * Plain module (not "use client"): the root layout is a Server Component and
 * needs this string's value, whereas anything exported from a client module
 * reaches a Server Component only as a client reference.
 */
export const STORAGE_KEY = "theme";

/**
 * Runs inline in <head> before first paint (see app/layout.tsx), so a
 * returning dark-mode visitor never sees a flash of the light theme.
 * Kept as a string: it executes before React or any bundle has loaded.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");var d=t?t==="dark":window.matchMedia("(prefers-color-scheme: dark)").matches;document.documentElement.classList.toggle("dark",d)}catch(e){}})();`;
