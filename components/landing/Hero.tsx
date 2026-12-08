import Image from "next/image";
import { Check } from "lucide-react";
import AuditCta from "./AuditCta";
import { builders, stack } from "../offer.data";
import { site } from "../site.data";
import { cn } from "@/lib/utils";

/** What "fixed" looks like, pinned around the portrait like notes. */
const fixes = [
  { text: "Login loop fixed", className: "-left-6 top-10 -rotate-3 sm:-left-14" },
  { text: "RLS tested for every role", className: "-right-4 top-1/3 rotate-2 sm:-right-12" },
  { text: "Stripe webhooks verified", className: "-left-4 bottom-24 rotate-1 sm:-left-16" },
  { text: "Live on Vercel, with CI/CD", className: "-right-2 bottom-6 -rotate-2 sm:-right-8" },
];

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="on-dark relative overflow-hidden"
    >
      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 pt-32 pb-20 sm:pt-40 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-12 lg:pb-28">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted sm:text-sm">
            For founders who built their app with{" "}
            <span className="text-ink">Lovable, Bolt, v0, Cursor or Replit</span>
          </p>

          <h1
            id="hero-title"
            className="headline mt-6 text-[clamp(2.6rem,6.2vw,4.75rem)] text-ink"
          >
            Your AI-built app{" "}
            <span className="font-hand text-[1.2em] font-semibold tracking-normal text-accent">
              looks
            </span>{" "}
            finished.{" "}
            <span className="block sm:inline">
              I make it <span className="highlight">work in production.</span>
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">
            Supabase auth loops, user data anyone can read, Stripe webhooks
            that never fire, deploys that break.{" "}
            <span className="text-ink">
              I find exactly what&apos;s wrong, fix it, and ship your app to
              production, tested.
            </span>
          </p>

          <AuditCta
            className="mt-10"
            note="Start with a fixed-price audit: a written report of every security risk and bug, ranked by priority. Yours to keep, hire me or not."
          />

          <div className="mt-12 flex flex-col gap-3 text-sm text-muted-dim sm:flex-row sm:items-center sm:gap-5">
            <span className="shrink-0 font-hand text-xl text-muted">
              I fix apps built with
            </span>
            <ul className="flex flex-wrap gap-2">
              {builders.map((b) => (
                <li
                  key={b}
                  className="rounded-lg border border-line bg-white/5 px-3 py-1.5 font-semibold text-ink"
                >
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-3 text-sm text-muted-dim">
            running on {stack.join(" · ")}
          </p>
        </div>

        {/* portrait with the outcomes pinned around it */}
        <div className="relative mx-auto w-full max-w-[340px] lg:max-w-none">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-line shadow-float">
            <Image
              src="/portrait.webp"
              alt={`${site.name}, the engineer who audits and fixes your app`}
              width={864}
              height={1080}
              preload
              sizes="(min-width: 1024px) 380px, 340px"
              className="aspect-[4/5] w-full object-cover"
            />
          </div>

          <ul aria-label="What fixed looks like">
            {fixes.map(({ text, className }) => (
              <li
                key={text}
                className={cn(
                  "absolute hidden items-center gap-2 rounded-xl bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0c1329] shadow-float sm:flex",
                  className,
                )}
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-on-brand">
                  <Check size={13} strokeWidth={3} />
                </span>
                {text}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
