"use client";

import { useEffect, useState } from "react";
import OrbitMark from "./OrbitMark";

/* `short` is shown below `sm`: four full labels plus the logo don't fit a
   phone-width pill without wrapping onto two lines. */
const links = [
  { id: "work", label: "Work", short: "Work" },
  { id: "curriculum", label: "Curriculum", short: "Journey" },
  { id: "holy-graph", label: "Holy Graph", short: "Graph" },
  { id: "contact", label: "Contact", short: "Contact" },
];

export default function Nav() {
  const [active, setActive] = useState("top");

  /* Scroll-spy: highlight whichever section owns the upper third of the
     viewport. One observer for every section, no scroll listener. */
  useEffect(() => {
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
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex items-center justify-center gap-3 px-4 sm:top-6">
      <a
        href="#top"
        aria-label="Back to top"
        aria-current={active === "top" ? "true" : undefined}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line bg-bg-elevated/85 text-ink backdrop-blur-md shadow-[0_8px_30px_rgba(26,26,26,0.10)] transition-colors duration-200 hover:text-accent"
      >
        <OrbitMark className="h-6 w-6" />
      </a>

      <nav aria-label="Primary">
        <ul className="flex items-center gap-0.5 rounded-full border border-line bg-bg-elevated/85 p-1 backdrop-blur-md shadow-[0_8px_30px_rgba(26,26,26,0.10)]">
          {links.map(({ id, label, short }) => {
            const isActive = active === id;
            return (
              <li key={id}>
                <a
                  href={`#${id}`}
                  aria-current={isActive ? "true" : undefined}
                  className={`block whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors duration-200 sm:px-4 sm:text-sm ${
                    isActive
                      ? "bg-ink text-white"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  <span className="sm:hidden">{short}</span>
                  <span className="hidden sm:inline">{label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
