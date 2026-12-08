import Link from "next/link";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site, mailto, cvHref } from "./site.data";

export default function Footer() {
  return (
    <footer className="border-t border-line print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {new Date().getFullYear()} {site.name} · {site.role}
        </p>
        <ul className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <li>
            <Link href={cvHref} className="transition-colors hover:text-ink">CV</Link>
          </li>
          <li>
            <Link href="/education" className="transition-colors hover:text-ink">Education</Link>
          </li>
          <li>
            <a href={mailto} className="transition-colors hover:text-ink">Email</a>
          </li>
          <li>
            <a href={site.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-ink">
              <LinkedinIcon size={16} />
            </a>
          </li>
          <li>
            <a href={site.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="transition-colors hover:text-ink">
              <GithubIcon size={16} />
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
