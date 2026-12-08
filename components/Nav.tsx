"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site, auditHref } from "./site.data";
import { cn } from "@/lib/utils";

const links = [
  { id: "problems", label: "Problems" },
  { id: "process", label: "How it works" },
  { id: "proof", label: "Proof" },
  { id: "faq", label: "FAQ" },
];

/**
 * Sticky header. Transparent over the navy hero, then a frosted light bar
 * once the page scrolls, so it always reads against what's behind it.
 */
export default function Nav() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // over the dark hero only on the home page, before scrolling
  const overDark = onHome && !scrolled;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300 print:hidden",
        overDark
          ? "border-b border-transparent"
          : "border-b border-line bg-bg/85 shadow-[0_8px_30px_-20px_rgb(12_19_41/0.35)] backdrop-blur-lg",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-6 sm:h-[4.5rem]">
        <Link
          href="/#top"
          className={cn(
            "flex items-center gap-2.5 text-base font-bold tracking-tight",
            overDark ? "text-white" : "text-ink",
          )}
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-extrabold text-on-brand"
          >
            MO
          </span>
          {site.name}
        </Link>

        <nav aria-label="Primary" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map(({ id, label }) => (
              <li key={id}>
                <Link
                  href={`/#${id}`}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    overDark
                      ? "text-white/75 hover:text-white"
                      : "text-muted hover:text-ink",
                  )}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <a
          href={auditHref}
          {...(auditHref.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}
          className="cta shrink-0 px-4 py-2.5 text-sm"
        >
          Book an audit
        </a>
      </div>
    </header>
  );
}
