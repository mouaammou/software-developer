import Image from "next/image";
import { ArrowRight, FileText, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { site, mailto, cvHref } from "./site.data";
import { clientCount } from "./projects.data";
import HeroBackdrop from "./HeroBackdrop";

/**
 * Proof, not adjectives. The client count is counted from the data files,
 * so it can't drift out of date when a project is added.
 */
const proof = [
  { value: clientCount, label: "Clients & startups shipped for" },
  { value: "2024", label: "Shipping client work since" },
  { value: "EN · FR · AR", label: "Remote · Paris-based" },
];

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

          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_40%,color-mix(in_oklab,var(--accent)_35%,transparent),transparent_70%)] blur-2xl"
          />
          <Image
            src="/portrait.webp"
            alt={`Portrait of ${site.name}`}
            width={864}
            height={1080}
            preload
            // the slot is ~420px in the lg two-column layout, ≤300px below it
            sizes="(min-width: 1024px) 420px, 300px"
            className="aspect-[4/5] w-full rounded-[24px] border border-line object-cover shadow-card"
          />

          <p className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-line bg-bg/90 px-3 py-1.5 text-xs font-semibold text-ink backdrop-blur-sm">
            <span aria-hidden="true" className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            Available for new projects
          </p>
        </div>

        <div>
          <p className="text-base font-semibold uppercase tracking-[0.24em] text-accent sm:text-lg">
            {site.name}
          </p>

          <h1
            id="hero-title"
            className="mt-3 text-[clamp(2.75rem,7vw,5.25rem)] font-bold uppercase leading-[0.92] tracking-normal"
          >
            <span className="block text-ink">Full-stack</span>
            <span className="block bg-linear-to-r from-accent to-[color-mix(in_oklab,var(--accent)_55%,var(--accent-2))] bg-clip-text text-transparent">
              &amp; AI
            </span>
            <span className="block text-transparent [-webkit-text-stroke:1.5px_var(--outline)]">
              Engineer
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-xl leading-relaxed text-muted sm:text-2xl">
            I design and ship{" "}
            <span className="font-medium text-ink">
              AI agents and full-stack products
            </span>{" "}
            for startups, from the first spec to production, and I own what I
            build.
          </p>

          <p className="mt-5 inline-flex max-w-xl items-start gap-3 rounded-2xl border border-line bg-bg-elevated/80 px-4 py-3 text-base leading-snug text-muted backdrop-blur-sm">
            <span className="mt-0.5 shrink-0 rounded-full bg-accent-2 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-on-accent-2">
              Now
            </span>
            <span>
              Building AI agents and an MCP server for a{" "}
              <span className="font-medium text-ink">
                Roblox game-generation startup
              </span>
              .
            </span>
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="cta-glow group inline-flex items-center gap-2 rounded-full px-7 py-4 text-base font-semibold"
            >
              See case studies
              <ArrowRight
                size={18}
                strokeWidth={2.25}
                className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </a>
            <a
              href={site.meetingUrl ?? mailto}
              {...(site.meetingUrl ? { target: "_blank", rel: "noreferrer" } : {})}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-7 py-4 text-base font-semibold text-ink transition-colors duration-200 hover:border-ink"
            >
              <Mail size={18} strokeWidth={2} />
              {site.meetingUrl ? "Book a call" : "Start a project"}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3">
            {[
              { href: site.github, label: "GitHub", icon: GithubIcon },
              { href: site.linkedin, label: "LinkedIn", icon: LinkedinIcon },
              { href: cvHref, label: "CV", icon: FileText },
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

      {/* proof strip — numbers counted from the data files */}
      <dl className="surface relative z-10 mx-auto mt-16 grid max-w-6xl grid-cols-3 divide-x divide-line rounded-[1.5rem] border border-line sm:mt-20">
        {proof.map(({ value, label }) => (
          <div key={label} className="flex flex-col-reverse gap-1 px-4 py-5 sm:px-8 sm:py-7">
            <dt className="text-xs font-medium leading-snug text-muted sm:text-sm">
              {label}
            </dt>
            <dd className="font-display text-2xl font-semibold text-ink tabular-nums sm:text-4xl">
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
