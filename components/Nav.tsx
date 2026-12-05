"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import OrbitMark from "./OrbitMark";
import ThemeToggle from "./ThemeToggle";
import { OPEN_PALETTE_EVENT } from "./CommandPalette";

/* `short` is shown below `sm`: four full labels plus the controls don't fit
   a phone-width bar without wrapping onto two lines. */
const links = [
  { id: "work", label: "Work", short: "Work" },
  { id: "experience", label: "Experience", short: "Exp." },
  { id: "services", label: "Services", short: "Services" },
  { id: "contact", label: "Contact", short: "Contact" },
];

const chip =
  "flex h-11 shrink-0 items-center justify-center rounded-full border border-line bg-bg-elevated/85 text-ink shadow-float backdrop-blur-md transition-colors duration-200 hover:text-accent";

export default function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [active, setActive] = useState("top");

  /* Scroll-spy: highlight whichever section owns the upper third of the
     viewport. One observer for every section, no scroll listener. Only the
     home page has these sections. */
  useEffect(() => {
    if (!onHome) return;
    const ids = ["top", ...links.map((l) => l.id)];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [onHome]);

  // On other pages the links lead home; a case study counts as "Work",
  // the education page as "Experience".
  const current = onHome
    ? active
    : pathname.startsWith("/work/")
      ? "work"
      : pathname === "/education"
        ? "experience"
        : null;

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex items-center justify-center gap-2 px-3 sm:top-6 sm:gap-3 sm:px-4 print:hidden">
      <Link
        href="/#top"
        aria-label={onHome ? "Back to top" : "Home"}
        aria-current={current === "top" ? "true" : undefined}
        className={`${chip} hidden w-11 sm:flex`}
      >
        <OrbitMark className="h-6 w-6" />
      </Link>

      <nav aria-label="Primary">
        <ul className="flex items-center gap-0.5 rounded-full border border-line bg-bg-elevated/85 p-1 shadow-float backdrop-blur-md">
          {links.map(({ id, label, short }) => {
            const isActive = current === id;
            return (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200 sm:px-4 sm:text-sm ${
                    isActive ? "bg-ink text-on-ink" : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event(OPEN_PALETTE_EVENT))}
        aria-label="Open command palette"
        aria-keyshortcuts="Control+K Meta+K"
        className={`${chip} hidden cursor-pointer gap-1.5 px-4 text-sm font-semibold text-muted md:flex`}
      >
        <Command size={14} strokeWidth={2.25} />K
      </button>

      <ThemeToggle />
    </header>
  );
}
