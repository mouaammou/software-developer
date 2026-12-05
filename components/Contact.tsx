import { ArrowUpRight, FileText, Mail, MapPin, Video } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import SectionHeading from "./SectionHeading";
import OrbitMark from "./OrbitMark";
import { site, mailto, cvHref } from "./site.data";
import CopyEmailButton from "./CopyEmailButton";

const channels = [
  { icon: Mail, label: "Email", value: site.email, href: mailto },
  {
    icon: LinkedinIcon,
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: site.linkedin,
  },
  {
    icon: GithubIcon,
    label: "GitHub",
    value: "See the code",
    href: site.github,
  },
  { icon: MapPin, label: "Location", value: site.location, href: undefined },
];

export default function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="relative mx-auto max-w-6xl overflow-hidden px-6 py-20 sm:py-24"
    >
      <OrbitMark className="pointer-events-none absolute -top-6 right-2 h-40 w-40 text-line opacity-60 sm:h-52 sm:w-52" />

      <SectionHeading
        eyebrow="Contact"
        lines={["Contact", "Me"]}
        id="contact-title"
      />

      <div className="relative mt-12 grid gap-14 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
        <div>
          <p className="max-w-lg text-xl leading-relaxed text-muted sm:text-2xl">
            Hiring, or want to talk through a project?{" "}
            {site.meetingUrl
              ? "Book a call, or send an email and I'll reply within a day."
              : "Send an email and I'll reply within a day."}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            {site.meetingUrl && (
              <a
                href={site.meetingUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-semibold text-on-ink transition-colors duration-200 hover:bg-accent hover:text-on-accent"
              >
                <Video size={18} strokeWidth={2} />
                Book a call
                <ArrowUpRight
                  size={16}
                  strokeWidth={2.25}
                  className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none"
                />
              </a>
            )}
            <a
              href={mailto}
              className={
                site.meetingUrl
                  ? "inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-7 py-4 text-base font-semibold text-ink transition-colors duration-200 hover:border-ink"
                  : "inline-flex items-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-semibold text-on-ink transition-colors duration-200 hover:bg-accent hover:text-on-accent"
              }
            >
              <Mail size={18} strokeWidth={2} />
              Send me an email
            </a>
          </div>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {channels.map(({ icon: Icon, label, value, href }) => {
              const body = (
                <>
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-accent transition-colors duration-200 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    <Icon size={18} />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-muted-dim">
                      {label}
                    </span>
                    <span className="mt-0.5 block truncate text-lg font-medium text-ink">
                      {value}
                    </span>
                  </span>
                </>
              );

              return (
                <li key={label}>
                  {href ? (
                    <a
                      href={href}
                      {...(href.startsWith("http")
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className="group flex items-center gap-4 py-5"
                    >
                      {body}
                    </a>
                  ) : (
                    <div className="group flex items-center gap-4 py-5">
                      {body}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* status card — keeps the column from feeling empty without
            reintroducing a form or an embed */}
        <div className="flex flex-col self-start rounded-[1.5rem] border border-line bg-bg-elevated p-8">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-accent"
              />
              Currently
            </p>
            <p className="mt-4 text-2xl font-bold leading-snug tracking-tight text-ink">
              Open to internships &amp; full-stack roles
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Final-year at 1337 Coding School, based in{" "}
              {site.location}. Comfortable working remote or on-site.
            </p>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <div className="flex flex-wrap gap-2">
              <a
                href={cvHref}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-on-ink transition-colors duration-200 hover:bg-accent hover:text-on-accent"
              >
                <FileText size={15} strokeWidth={2} />
                View CV
              </a>
              <CopyEmailButton />
            </div>
            <p className="mt-4 text-sm text-muted-dim">
              Usually replies within a day.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
