import Link from "next/link";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import OrbitMark from "./OrbitMark";
import { site, mailto } from "./site.data";

const socials = [
  { href: site.github, icon: GithubIcon, label: "GitHub" },
  { href: site.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
  { href: mailto, icon: Mail, label: "Email" },
];

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-10 print:hidden">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <OrbitMark className="h-8 w-8 text-accent" />
          <div>
            <p className="text-base font-bold tracking-tight text-ink">
              {site.name}
            </p>
            <p className="mt-1 text-sm text-muted-dim">
              © {new Date().getFullYear()} · {site.location}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {socials.map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              {...(href.startsWith("http")
                ? { target: "_blank", rel: "noreferrer" }
                : {})}
              aria-label={label}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-muted transition-colors duration-200 hover:border-accent hover:bg-accent hover:text-on-accent"
            >
              <Icon size={15} />
            </a>
          ))}
        </div>

        <Link
          href="/#top"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors duration-200 hover:text-accent"
        >
          Back to top
          <ArrowUp size={13} strokeWidth={2} />
        </Link>
      </div>
    </footer>
  );
}
