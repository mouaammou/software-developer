import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";
import { site } from "../site.data";

/**
 * Compact on purpose: who, what, two actions, and the work starts right
 * below. Kept short enough that the first project cards are in view on a
 * typical laptop screen.
 */
export default function Hero() {
  return (
    <section id="top" aria-labelledby="hero-title" className="on-dark">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 pt-24 pb-12 sm:pt-28 md:grid-cols-[1fr_auto] md:gap-16 lg:pb-14">
        <div>
          <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-hand text-2xl text-accent sm:text-3xl">
              Hi, I&apos;m {site.name.split(" ")[0]}.
            </span>
            <span className="text-sm font-semibold tracking-wide text-muted">
              {site.role} · Paris &amp; remote
            </span>
          </p>

          <h1
            id="hero-title"
            className="headline mt-4 max-w-3xl text-[clamp(2.1rem,4.6vw,3.4rem)] text-ink"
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

          <p className="mt-6 text-sm leading-relaxed text-muted-dim">
            Now building AI agents for a{" "}
            <span className="text-muted">confidential AI startup</span>.
            Before that: <span className="text-muted">Exchange Lab</span>,{" "}
            <span className="text-muted">Codro</span>,{" "}
            <span className="text-muted">Wini AI</span>.
          </p>
        </div>

        <Image
          src="/portrait.webp"
          alt={`Portrait of ${site.name}`}
          width={864}
          height={1080}
          preload
          sizes="(min-width: 768px) 240px, 200px"
          className="order-first aspect-[4/5] w-[112px] rounded-2xl object-cover sm:rounded-3xl shadow-float ring-1 ring-white/10 sm:w-[200px] md:order-none md:w-[240px]"
        />
      </div>
    </section>
  );
}
