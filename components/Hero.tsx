import Image from "next/image";
import { ArrowRight, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site, mailto } from "./site.data";
import HeroBackdrop from "./HeroBackdrop";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden px-6 pt-28 pb-20 sm:pt-36 sm:pb-24"
    >
      <HeroBackdrop />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        {/* portrait — left on every breakpoint */}
        <div className="relative mx-auto w-full max-w-[300px] lg:max-w-none">
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -top-6 -left-6 hidden h-16 w-20 text-accent lg:block"
            viewBox="0 0 100 60"
            fill="none"
          >
            <path
              d="M5 45 C 20 45, 20 8, 55 8 S 90 25, 95 30"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeDasharray="4 5"
              strokeLinecap="round"
            />
          </svg>

          <Image
            src="/portrait.webp"
            alt={`Portrait of ${site.name}`}
            width={864}
            height={1080}
            preload
            // the slot is ~420px in the lg two-column layout, ≤300px below it
            sizes="(min-width: 1024px) 420px, 300px"
            className="aspect-[4/5] w-full rounded-[24px] border border-line object-cover shadow-[0_20px_60px_rgba(26,26,26,0.10)]"
          />

          <p className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur-sm">
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-accent"
            />
            Available for work
          </p>
        </div>

        <div>
          <p className="text-base font-semibold uppercase tracking-[0.24em] text-accent sm:text-lg">
            {site.name}
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-[clamp(3rem,9vw,6.5rem)] font-black uppercase leading-[0.88] tracking-tight"
          >
            <span className="block text-ink">Software</span>
            <span className="block text-transparent [-webkit-text-stroke:1.5px_var(--outline)]">
              Engineer
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-xl leading-relaxed text-muted sm:text-2xl">
            I build full-stack web platforms end to end — from client
            requirements and architecture through to production.
          </p>

          <p className="mt-4 max-w-xl text-xl leading-relaxed text-muted sm:text-2xl">
            Final-year at 1337 Coding School, now looking for a{" "}
            <span className="font-medium text-ink">
              software engineering internship or a full-stack role
            </span>
            .
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-semibold text-white transition-colors duration-200 hover:bg-accent"
            >
              View recent work
              <ArrowRight
                size={18}
                strokeWidth={2.25}
                className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-7 py-4 text-base font-semibold text-ink transition-colors duration-200 hover:border-ink"
            >
              Contact me
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            {[
              { href: site.github, label: "GitHub", icon: GithubIcon },
              { href: site.linkedin, label: "LinkedIn", icon: LinkedinIcon },
              { href: mailto, label: "Email", icon: Mail },
            ].map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer" }
                    : {})}
                  className="inline-flex items-center gap-2 text-base font-medium text-muted transition-colors duration-200 hover:text-accent"
                >
                  <Icon size={18} />
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
