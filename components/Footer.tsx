import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site, mailto, cvHref } from "./site.data";

const links = [
  { href: "/#process", label: "How it works" },
  { href: "/#proof", label: "Proof" },
  { href: "/#faq", label: "FAQ" },
  { href: cvHref, label: "CV" },
  { href: "/education", label: "Education" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-bg-elevated print:hidden">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <p className="flex items-center gap-2.5 text-lg font-bold tracking-tight text-ink">
            <span
              aria-hidden="true"
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand text-sm font-extrabold text-on-brand"
            >
              MO
            </span>
            {site.name}
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-muted">
            {site.tagline}. {site.workMode}.
          </p>
          <a
            href={mailto}
            className="mt-4 inline-block text-sm font-semibold text-ink underline decoration-line decoration-2 underline-offset-4 hover:decoration-accent"
          >
            {site.email}
          </a>
        </div>

        <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
          {links.map(({ href, label }) => (
            <li key={label}>
              <Link href={href} className="text-muted transition-colors hover:text-ink">
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-start gap-2">
          {[
            { href: site.github, icon: GithubIcon, label: "GitHub" },
            { href: site.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-line text-muted transition-colors hover:border-ink hover:text-ink"
            >
              <Icon size={17} />
            </a>
          ))}
        </div>
      </div>
      <p className="border-t border-line px-6 py-5 text-center text-xs text-muted-dim">
        © {new Date().getFullYear()} {site.name}
      </p>
    </footer>
  );
}
