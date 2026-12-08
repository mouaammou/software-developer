import { Mail } from "lucide-react";
import AuditCta from "./AuditCta";
import { site, mailto } from "../site.data";

export default function FinalCta() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="px-4 pb-24 sm:px-6">
      <div className="on-dark relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] px-6 py-20 text-center sm:px-12 sm:py-28">
        <p className="font-hand text-3xl text-accent">Tonight, someone signs up</p>
        <h2
          id="contact-title"
          className="headline mx-auto mt-3 max-w-3xl text-[clamp(2.1rem,5vw,3.75rem)] text-ink"
        >
          Make sure your app holds when they do.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Tell me what you built it with and what&apos;s breaking. I&apos;ll
          reply within a day with what an audit would cover.
        </p>
        <AuditCta
          align="center"
          className="mt-10"
          note="Fixed price. Written report. Yours to keep, hire me or not."
        />
        <a
          href={mailto}
          className="mt-10 inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
        >
          <Mail size={15} strokeWidth={2.2} aria-hidden="true" />
          Or just email {site.email}
        </a>
      </div>
    </section>
  );
}
