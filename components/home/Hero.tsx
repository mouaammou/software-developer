import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, Check, Lock } from "lucide-react";
import { site } from "../site.data";

/** Who I've built for, newest first. */
const workedWith = ["Confidential AI startup", "Exchange Lab", "Codro", "Wini AI"];

/**
 * Compact on purpose: who, what, two actions, and the work starts right
 * below. Kept short enough that the first project cards come into view on
 * a typical laptop screen.
 */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark relative overflow-hidden">
      {/* a faint grid that fades out from the top right: depth, no picture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.045)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.045)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(70%_80%_at_80%_20%,black,transparent_75%)]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 pt-24 pb-12 sm:pt-28 md:grid-cols-[1fr_auto] md:gap-16 lg:pb-14">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full bg-white/6 py-1.5 pr-4 pl-3 text-xs font-semibold text-ink ring-1 ring-white/10 sm:text-sm">
            <span aria-hidden="true" className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand" />
            </span>
            Available for new projects
          </p>

          <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1">
            {/* on phones a small avatar stands in for the framed portrait */}
            <Image
              src="/portrait.webp"
              alt=""
              width={864}
              height={1080}
              sizes="44px"
              className="h-11 w-11 rounded-full object-cover object-top ring-2 ring-white/15 sm:hidden"
            />
            <span className="font-hand text-2xl text-accent sm:text-3xl">
              Hi, I&apos;m {site.name.split(" ")[0]}.
            </span>
            <span className="text-sm font-medium text-muted">
              {site.role} · Paris &amp; remote
            </span>
          </p>

          <h1
            id="hero-title"
            className="headline mt-3 max-w-3xl text-[clamp(2.1rem,4.6vw,3.4rem)] text-ink"
          >
            I build modern web applications, scalable backends and{" "}
            <span className="highlight">AI-powered products.</span>
          </h1>

          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#work" className="cta group px-6 py-3.5 text-base">
              View my work
              <ArrowDown
                size={18}
                strokeWidth={2.4}
                className="transition-transform group-hover:translate-y-0.5 motion-reduce:transform-none"
              />
            </Link>
            <Link
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-[0.85rem] px-6 py-3.5 text-base font-semibold text-ink ring-1 ring-white/20 transition-colors hover:bg-white/5 hover:ring-white/40"
            >
              Let&apos;s talk
              <ArrowRight
                size={18}
                strokeWidth={2.4}
                className="transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
              />
            </Link>
          </div>

          <div className="mt-8 border-t border-white/10 pt-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-dim">
              Built for
            </p>
            <ul className="mt-2.5 flex flex-wrap items-center gap-x-7 gap-y-2 text-sm font-semibold text-muted">
              {workedWith.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* portrait, framed, with two true notes pinned to it */}
        <div className="relative hidden w-fit sm:block">
          <div className="rounded-[1.75rem] bg-white/5 p-2 ring-1 ring-white/10 sm:p-2.5">
            <Image
              src="/portrait.webp"
              alt={`Portrait of ${site.name}`}
              width={864}
              height={1080}
              preload
              sizes="(min-width: 768px) 250px, 200px"
              className="aspect-[4/5] w-[190px] rounded-[1.25rem] object-cover md:w-[250px]"
            />
          </div>

          <p className="absolute -left-14 top-8 hidden w-max items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#0c1329] shadow-float md:flex lg:-left-20">
            <span className="flex h-5 w-5 items-center justify-center rounded-md bg-navy text-white">
              <Lock size={11} strokeWidth={2.6} aria-hidden="true" />
            </span>
            Now: AI agents &amp; MCP
          </p>
          <p className="absolute -right-6 bottom-10 hidden w-max items-center gap-2 rounded-xl bg-white px-3 py-2 text-xs font-semibold text-[#0c1329] shadow-float md:flex lg:-right-10">
            <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand text-on-brand">
              <Check size={12} strokeWidth={3} aria-hidden="true" />
            </span>
            Exchange Lab: used daily
          </p>
        </div>
      </div>
    </section>
  );
}
