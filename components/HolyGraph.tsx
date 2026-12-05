"use client";

import Link from "next/link";
import { Fragment, useEffect, useMemo, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, GitBranch, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { GithubIcon } from "./BrandIcons";
import {
  RING_RADII,
  nodes,
  type ProjectNode,
  type Tone,
} from "./cursus.data";

/**
 * Holy Graph — the 42 cursus as a project map.
 *
 * Every node declares a ring + an angle (see cursus.data.ts); positions are
 * derived with polar math, so nodes always sit exactly on their orbit and the
 * layout stays clean at any viewport width — just like the real intranet
 * graph. Below `sm` the canvas is too small to label legibly, so the same
 * rings render as a list instead.
 */

/** Polar → canvas percentage. */
function position(node: ProjectNode) {
  const r = RING_RADII[node.ring];
  const rad = (node.angle * Math.PI) / 180;
  return {
    x: 50 + r * Math.cos(rad),
    y: 50 + r * Math.sin(rad),
  };
}

/**
 * Node labels may only break at underscores (ft_ / transcendence), never
 * mid-word, and shrink to fit the longest unbreakable part. Sized in `cqi`
 * against the node itself, so the fit holds at every canvas width.
 */
function NodeLabel({ name }: { name: string }) {
  const parts = name.split("_");
  const longest = Math.max(...parts.map((p) => p.length + 1));
  return (
    <span
      className="max-w-[90%] text-center leading-[1.05] break-normal"
      style={{ fontSize: `min(11px, ${Math.round(134 / longest)}cqi)` }}
    >
      {parts.map((part, i) => (
        <Fragment key={i}>
          {part}
          {i < parts.length - 1 && (
            <>
              _<wbr />
            </>
          )}
        </Fragment>
      ))}
    </span>
  );
}

/** Rings in order, for the phone-width list. */
const rings = ([0, 1, 2, 3, 4] as const).map((ring) => ({
  ring,
  label: ring === 0 ? "Core" : `Orbit ${ring}`,
  nodes: nodes.filter((node) => node.ring === ring),
}));

const legend: { tone: Tone; label: string }[] = [
  { tone: "primary", label: "Core cursus work" },
  { tone: "secondary", label: "Exams & milestones" },
  { tone: "muted", label: "Supporting projects" },
];

const toneClasses: Record<Tone, string> = {
  primary: "border-black/10 bg-accent text-on-accent",
  secondary: "border-black/10 bg-accent-2 text-on-accent-2",
  muted: "border-line bg-bg-elevated-2 text-ink/75",
};

/**
 * Arms the entrance animation only when the graph starts off screen (so a
 * visitor who lands on it, or has no JS, sees it immediately), then plays it
 * once when it scrolls into view.
 */
function useEntrance() {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"idle" | "armed" | "played">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0) return;

    // Arming is deferred a frame so it isn't a synchronous setState inside
    // the effect; the observer below then flips it once.
    const frame = requestAnimationFrame(() => setState("armed"));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("played");
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(el);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  const visible =
    state === "idle" ? undefined : state === "played" ? "true" : "false";
  return { ref, visible };
}

export default function HolyGraph() {
  const [activeId, setActiveId] = useState("ft_transcendence");
  const { ref: canvasRef, visible } = useEntrance();

  const activeNode = useMemo(
    () => nodes.find((node) => node.id === activeId) ?? nodes[0],
    [activeId],
  );

  return (
    <section
      id="holy-graph"
      aria-labelledby="holy-graph-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <SectionHeading
        eyebrow="42 cursus"
        lines={["The Holy Graph"]}
        id="holy-graph-title"
      />

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        Every project of the 42 cursus, mapped as orbits growing outward
        from Libft at the centre. Select a node to read what it involved.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
        {/* ————— Detail panel ————— */}
        <aside
          aria-live="polite"
          className="relative flex flex-col self-start overflow-hidden rounded-[1.5rem] border border-line bg-bg-elevated p-6 sm:p-7 lg:sticky lg:top-28"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <Sparkles size={14} />
              Selected project
            </p>
            <span className="rounded-full border border-line bg-bg px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              {activeNode.year}
            </span>
          </div>

          <div className="mt-7 flex-1 space-y-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-dim">
                Orbit {activeNode.ring === 0 ? "core" : activeNode.ring}
              </p>
              <h3 className="mt-2 wrap-break-word text-2xl font-black uppercase leading-tight tracking-tight text-ink sm:text-3xl">
                {activeNode.name}
              </h3>
            </div>

            <p className="text-base leading-relaxed text-ink/75 sm:text-lg">
              {activeNode.summary}
            </p>

            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-accent">
                Stack
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {activeNode.stack.split(", ").map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-line bg-bg px-2.5 py-1 text-xs font-medium text-muted"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {(activeNode.repo || activeNode.caseStudy) && (
            <div className="mt-7 flex flex-wrap gap-2 border-t border-line pt-6">
              {activeNode.caseStudy && (
                <Link
                  href={`/work/${activeNode.caseStudy}`}
                  className="group inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-sm font-semibold text-on-ink transition-colors duration-200 hover:bg-accent hover:text-on-accent"
                >
                  Case study
                  <ArrowRight
                    size={15}
                    strokeWidth={2.25}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              )}
              {activeNode.repo && (
                <a
                  href={activeNode.repo}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`View the ${activeNode.name} code on GitHub (opens in a new tab)`}
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2.5 text-sm font-semibold text-ink transition-colors duration-200 hover:border-ink"
                >
                  <GithubIcon size={15} />
                  Code
                  <ArrowUpRight size={15} strokeWidth={2.25} />
                </a>
              )}
            </div>
          )}
        </aside>

        {/* ————— Graph ————— */}
        <div className="flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-bg-elevated">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4 sm:px-6">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-muted">
              <GitBranch size={13} className="text-accent" />
              Interactive project map
            </p>
            <span className="rounded-full border border-line bg-bg px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              Libft → ft_transcendence
            </span>
          </div>

          {/* ————— phones: the same rings as a list ————— */}
          <div className="space-y-5 p-5 sm:hidden">
            {rings.map(({ ring, label, nodes: ringNodes }) => (
              <div key={ring}>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-muted-dim">
                  {label}
                </p>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {ringNodes.map((node) => {
                    const isActive = node.id === activeId;
                    return (
                      <li key={node.id}>
                        <button
                          type="button"
                          onClick={() => setActiveId(node.id)}
                          aria-pressed={isActive}
                          className={`min-h-9 rounded-full border px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide transition-[box-shadow,opacity] duration-200 ${
                            toneClasses[node.tone]
                          } ${isActive ? "ring-4 ring-accent/25" : "opacity-80"}`}
                        >
                          {node.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          {/* ————— sm and up: the orbit canvas ————— */}
          <div
            ref={canvasRef}
            data-visible={visible}
            className="relative hidden aspect-square w-full sm:block"
            style={{
              backgroundImage:
                "radial-gradient(circle at center, color-mix(in oklab, var(--ink) 3%, transparent), transparent 60%)",
            }}
          >
            {/* subtle grid */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-size-[36px_36px]"
              style={{
                backgroundImage:
                  "linear-gradient(color-mix(in oklab, var(--ink) 4%, transparent) 1px, transparent 1px), linear-gradient(90deg, color-mix(in oklab, var(--ink) 4%, transparent) 1px, transparent 1px)",
              }}
            />

            {/* orbits — drawn with the same radii the nodes use, so nodes
                always land exactly on their ring */}
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
              viewBox="0 0 100 100"
            >
              {RING_RADII.slice(1).map((radius, index) => {
                const isActiveRing = index + 1 === activeNode.ring;
                return (
                  <circle
                    key={radius}
                    cx="50"
                    cy="50"
                    r={radius}
                    fill="none"
                    pathLength={300}
                    stroke={
                      isActiveRing
                        ? "color-mix(in oklab, var(--accent) 55%, transparent)"
                        : "color-mix(in oklab, var(--ink) 14%, transparent)"
                    }
                    strokeWidth={isActiveRing ? 0.5 : 0.25}
                    className="orbit-ring transition-[stroke,stroke-width] duration-300"
                    style={{ "--delay": `${index * 120}ms` } as CSSProperties}
                  />
                );
              })}
            </svg>

            <div className="absolute inset-0">
              {nodes.map((node) => {
                const { x, y } = position(node);
                const isActive = node.id === activeId;

                return (
                  <button
                    key={node.id}
                    type="button"
                    onMouseEnter={() => setActiveId(node.id)}
                    onFocus={() => setActiveId(node.id)}
                    onClick={() => setActiveId(node.id)}
                    className={`orbit-node group absolute -translate-x-1/2 -translate-y-1/2 rounded-full outline-none [container-type:inline-size] ${
                      isActive ? "z-20" : "z-0 hover:z-10 focus-visible:z-10"
                    }`}
                    style={
                      {
                        left: `${x}%`,
                        top: `${y}%`,
                        // % of the square canvas → scales with the viewport
                        width: `${node.size}%`,
                        height: `${node.size}%`,
                        minWidth: "2.25rem",
                        minHeight: "2.25rem",
                        "--delay": `${400 + node.ring * 140}ms`,
                      } as CSSProperties
                    }
                    aria-label={node.name}
                    aria-pressed={isActive}
                  >
                    {/* glow behind the active node */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-0 rounded-full bg-accent/35 blur-xl transition-opacity duration-300 ${
                        isActive ? "opacity-70" : "opacity-0"
                      }`}
                    />
                    <span
                      className={`relative flex h-full w-full items-center justify-center rounded-full border font-black uppercase shadow-card transition-all duration-300 group-focus-visible:ring-4 group-focus-visible:ring-accent/40 ${
                        toneClasses[node.tone]
                      } ${
                        isActive
                          ? "scale-110 ring-4 ring-accent/25"
                          : "opacity-85 group-hover:scale-105 group-hover:opacity-100"
                      }`}
                    >
                      <NodeLabel name={node.name} />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <ul className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-5 py-4 sm:px-6">
            {legend.map(({ tone, label }) => (
              <li
                key={tone}
                className="inline-flex items-center gap-2 text-xs font-medium text-muted"
              >
                <span
                  aria-hidden="true"
                  className={`h-3 w-3 rounded-full border ${toneClasses[tone]}`}
                />
                {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
