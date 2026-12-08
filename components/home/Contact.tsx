import { ArrowUpRight, CalendarDays, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "../BrandIcons";
import CopyEmailButton from "../CopyEmailButton";
import { site, mailto } from "../site.data";

/** One line, then every way to reach me, with email as the primary path. */
export default function Contact() {
  const others = [
    ...(site.meetingUrl
      ? [{ href: site.meetingUrl, label: "Book a call", icon: CalendarDays }]
      : []),
    { href: site.linkedin, label: "LinkedIn", icon: LinkedinIcon },
    { href: site.github, label: "GitHub", icon: GithubIcon },
  ];

  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="on-dark mx-auto max-w-6xl rounded-[2rem] px-6 py-14 sm:px-14 sm:py-16">
        <h2
          id="contact-title"
          className="headline max-w-2xl text-[clamp(2rem,4.4vw,3.25rem)] text-ink"
        >
          Have a product to build? <span className="highlight">Let&apos;s talk.</span>
        </h2>
        <p className="mt-4 text-lg text-muted">
          Freelance projects or a full-time role. I reply within a day.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-3">
          <a href={mailto} className="cta px-6 py-3.5 text-base">
            <Mail size={18} strokeWidth={2.3} aria-hidden="true" />
            {site.email}
          </a>
          <CopyEmailButton className="rounded-[0.85rem] border-white/20 bg-transparent px-5 py-3.5 text-ink hover:border-white/40" />
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-7 gap-y-3">
          {others.map(({ href, label, icon: Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-base font-semibold text-muted transition-colors hover:text-ink"
              >
                <Icon size={18} aria-hidden="true" />
                {label}
                <ArrowUpRight
                  size={15}
                  strokeWidth={2.3}
                  aria-hidden="true"
                  className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
