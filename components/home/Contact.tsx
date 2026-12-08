import Image from "next/image";
import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import CopyEmailButton from "../CopyEmailButton";
import { site, mailto } from "../site.data";

/** What happens after someone writes, so writing feels low-risk. */
const nextSteps = ["You write a few lines", "I reply within a day", "We talk it through"];

/**
 * The closing invitation. Left: the ask and the one primary action.
 * Right: a person, not a form — who answers, whether they're available,
 * and every other way to reach them.
 */
export default function Contact() {
  const channels = [
    { href: mailto, label: "Email", value: site.email, icon: Mail, external: false },
    ...(site.meetingUrl
      ? [{ href: site.meetingUrl, label: "Book a call", value: "Pick a time", icon: CalendarDays, external: true }]
      : []),
    { href: site.linkedin, label: "LinkedIn", value: "Mouad Ouaammou", icon: LinkedinIcon, external: true },
    { href: site.github, label: "GitHub", value: "@mouaammou", icon: GithubIcon, external: true },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="on-dark relative mx-auto max-w-6xl overflow-hidden rounded-[2rem]">
        {/* soft rings behind the card: depth without a picture */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="pointer-events-none absolute -right-40 -bottom-48 h-[38rem] w-[38rem] text-white opacity-[0.06]"
          fill="none"
          stroke="currentColor"
        >
          {[90, 150, 210, 270].map((r) => (
            <circle key={r} cx="300" cy="300" r={r} strokeWidth="1.2" />
          ))}
        </svg>

        <div className="relative grid gap-12 px-5 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-16">
          {/* ——— the ask ——— */}
          <div className="min-w-0">
            <p className="font-hand text-2xl text-accent sm:text-3xl">Let&apos;s build it</p>
            <h2
              id="contact-title"
              className="headline mt-2 text-[clamp(2.1rem,4.6vw,3.4rem)] text-ink"
            >
              Have a product to build, or one to{" "}
              <span className="highlight">fix?</span>
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
              Tell me what you&apos;re working on. Freelance projects and
              full-time roles are both welcome.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a href={mailto} className="cta group px-6 py-3.5 text-base">
                <Mail size={18} strokeWidth={2.3} aria-hidden="true" />
                Write to me
              </a>
              <CopyEmailButton className="rounded-[0.85rem] border-white/15 bg-white/5 px-5 py-3.5 text-ink hover:border-white/35" />
            </div>

            <ol className="mt-10 flex flex-col gap-2.5 text-sm text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-3">
              {nextSteps.map((step, i) => (
                <li key={step} className="flex items-center gap-3">
                  <span className="flex items-center gap-2">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[0.7rem] font-bold text-ink">
                      {i + 1}
                    </span>
                    {step}
                  </span>
                  {i < nextSteps.length - 1 && (
                    <span aria-hidden="true" className="hidden h-px w-6 bg-white/20 sm:block" />
                  )}
                </li>
              ))}
            </ol>
          </div>

          {/* ——— the person ——— */}
          <div className="min-w-0 rounded-3xl bg-white/[0.04] p-4 ring-1 ring-white/10 backdrop-blur-sm sm:p-7">
            <div className="flex items-center gap-4">
              <Image
                src="/portrait.webp"
                alt=""
                width={864}
                height={1080}
                sizes="56px"
                className="h-14 w-14 rounded-2xl object-cover object-top ring-1 ring-white/15"
              />
              <div>
                <p className="font-semibold text-ink">{site.name}</p>
                <p className="text-sm text-muted">{site.role}</p>
              </div>
            </div>

            <p className="mt-5 flex items-start gap-2.5 text-sm text-ink">
              <span aria-hidden="true" className="relative mt-1.5 flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
              </span>
              Available for new projects · {site.workMode}
            </p>

            <ul className="mt-6 divide-y divide-white/10 border-t border-white/10">
              {channels.map(({ href, label, value, icon: Icon, external }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    className="group flex items-center gap-3 py-3.5 sm:gap-4"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/6 text-muted transition-colors group-hover:bg-brand group-hover:text-on-brand">
                      <Icon size={17} aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-xs text-muted-dim">{label}</span>
                      <span className="block truncate text-sm font-medium text-ink sm:text-[0.95rem]">
                        {value}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={17}
                      strokeWidth={2.2}
                      aria-hidden="true"
                      className="shrink-0 text-muted-dim transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink"
                    />
                    {external && <span className="sr-only">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
