/*
 * Plain module (not "use client"): the root layout is a Server Component and
 * needs this string's value, whereas anything exported from a client module
 * reaches a Server Component only as a client reference.
 */
export const STORAGE_KEY = "theme";

/**
 * Runs inline in <head> before first paint (see app/layout.tsx). Dark is
 * the default; only a visitor who picked light gets the light theme, and
 * never sees a flash of dark first.
 * Kept as a string: it executes before React or any bundle has loaded.
 */
export const themeScript = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");var d=t!=="light";document.documentElement.classList.toggle("dark",d)}catch(e){}})();`;
