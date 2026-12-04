"use client";

import { useMemo, useState } from "react";
import { GitBranch, Sparkles } from "lucide-react";
import SectionHeading from "./SectionHeading";

/**
 * Holy Graph — 1337-style project map.
 *
 * Instead of hand-tuned x/y percentages (which overlap and drift on
 * resize), every node declares a ring + an angle. Positions are derived
 * with polar math, so nodes always sit exactly on their orbit and the
 * layout stays clean at any viewport width — just like the real
 * intranet graph.
 */

type Tone = "primary" | "secondary" | "muted";

type ProjectNode = {
  id: string;
  name: string;
  /** 0 = center (Libft), 1–4 = orbit index */
  ring: 0 | 1 | 2 | 3 | 4;
  /** degrees; 0 = right, 90 = bottom, -90 = top (clockwise) */
  angle: number;
  /** diameter as % of the canvas width */
  size: number;
  tone: Tone;
  summary: string;
  stack: string;
  year: string;
};

/** Orbit radii as % of the canvas (center = 50,50). All rings fit on screen. */
const RING_RADII = [0, 13, 24, 35, 45.5] as const;

const nodes: ProjectNode[] = [
  // ————— Center: where everything starts —————
  {
    id: "libft",
    name: "Libft",
    ring: 0,
    angle: 0,
    size: 11,
    tone: "primary",
    summary: "The core C library that powers the rest of the cursus work.",
    stack: "C, memory, utilities, strings",
    year: "2023",
  },

  // ————— Ring 1: foundations —————
  {
    id: "ft_printf",
    name: "ft_printf",
    ring: 1,
    angle: -40,
    size: 9.5,
    tone: "primary",
    summary: "A formatted output library that established the foundation for the rest of the C path.",
    stack: "C, variadic functions, formatting",
    year: "2023",
  },
  {
    id: "get_next_line",
    name: "get_next_line",
    ring: 1,
    angle: 95,
    size: 9.5,
    tone: "primary",
    summary: "Buffered line reader built around file descriptors, state and reusable parsing logic.",
    stack: "C, file descriptors, buffering",
    year: "2023",
  },
  {
    id: "born2beroot",
    name: "Born2beroot",
    ring: 1,
    angle: 205,
    size: 9.5,
    tone: "primary",
    summary: "Linux hardening, system administration and secure VM configuration.",
    stack: "Linux, Bash, security, system admin",
    year: "2023",
  },

  // ————— Ring 2: algorithms & first systems —————
  {
    id: "push_swap",
    name: "push_swap",
    ring: 2,
    angle: 215,
    size: 9.5,
    tone: "primary",
    summary: "Stack-based sorting with aggressive instruction minimization and algorithm tuning.",
    stack: "C, data structures, sorting",
    year: "2023",
  },
  {
    id: "philosophers",
    name: "Philosophers",
    ring: 2,
    angle: 152,
    size: 10,
    tone: "primary",
    summary: "Threading, synchronization and deadlock handling under strict timing constraints.",
    stack: "C, pthreads, concurrency, mutexes",
    year: "2024",
  },
  {
    id: "so_long",
    name: "so_long",
    ring: 2,
    angle: 12,
    size: 8.5,
    tone: "muted",
    summary: "A small 2D game built around map parsing, sprites and win-state validation.",
    stack: "C, MiniLibX, game loop",
    year: "2024",
  },
  {
    id: "exam_rank_02",
    name: "Exam 02",
    ring: 2,
    angle: 90,
    size: 8.5,
    tone: "secondary",
    summary: "Timed exam validating the C foundations under pressure.",
    stack: "C, algorithms, timed delivery",
    year: "2023",
  },
  {
    id: "cub3d",
    name: "cub3d",
    ring: 2,
    angle: 288,
    size: 10,
    tone: "primary",
    summary: "Ray-casting engine with textured walls, input handling and classic 3D rendering.",
    stack: "C, MiniLibX, ray casting, math",
    year: "2024",
  },

  // ————— Ring 3: real systems —————
  {
    id: "minishell",
    name: "minishell",
    ring: 3,
    angle: 30,
    size: 11,
    tone: "primary",
    summary: "A shell implementation with pipes, redirections, signals, parsing and execution trees.",
    stack: "C, Unix, parsing, process control",
    year: "2024",
  },
  {
    id: "netpractice",
    name: "NetPractice",
    ring: 3,
    angle: 118,
    size: 9,
    tone: "muted",
    summary: "Networking practice focused on subnetting, routing tables and IP addressing.",
    stack: "Networking, IP routing, subnetting",
    year: "2023",
  },
  {
    id: "cpp_modules",
    name: "CPP Modules",
    ring: 3,
    angle: 190,
    size: 9.5,
    tone: "primary",
    summary: "A set of C++ training modules covering object-oriented design and templates.",
    stack: "C++, OOP, templates, STL",
    year: "2024",
  },
  {
    id: "exam_rank_03",
    name: "Exam 03",
    ring: 3,
    angle: 262,
    size: 8.5,
    tone: "secondary",
    summary: "Exam work focused on compact problem solving under time constraints.",
    stack: "C, algorithms, timed delivery",
    year: "2024",
  },

  // ————— Ring 4: advanced track —————
  {
    id: "webserv",
    name: "webserv",
    ring: 4,
    angle: 230,
    size: 11,
    tone: "primary",
    summary: "HTTP/1.1 server from scratch with routing, CGI, static file serving and non-blocking I/O.",
    stack: "C++, Linux sockets, epoll, CGI",
    year: "2024",
  },
  {
    id: "ft_irc",
    name: "ft_irc",
    ring: 4,
    angle: 285,
    size: 9,
    tone: "muted",
    summary: "IRC server project with socket management, channels, users and command handling.",
    stack: "C++, sockets, server state",
    year: "2024",
  },
  {
    id: "exam_rank_05",
    name: "Exam 05",
    ring: 4,
    angle: -25,
    size: 8.5,
    tone: "secondary",
    summary: "A more advanced exam challenge showing breadth across the later C++ track.",
    stack: "C++, problem solving, speed",
    year: "2025",
  },
  {
    id: "inception",
    name: "inception",
    ring: 4,
    angle: 120,
    size: 10,
    tone: "primary",
    summary: "Multi-service infrastructure with isolated containers, volumes and reverse proxying.",
    stack: "Docker, Docker Compose, NGINX, MariaDB",
    year: "2024",
  },
  {
    id: "ft_transcendence",
    name: "ft_transcendence",
    ring: 4,
    angle: 50,
    size: 12.5,
    tone: "primary",
    summary: "Real-time multiplayer platform with chat, auth, social features and live game state.",
    stack: "TypeScript, WebSockets, PostgreSQL, Docker",
    year: "2025",
  },
];

/** Polar → canvas percentage. */
function position(node: ProjectNode) {
  const r = RING_RADII[node.ring];
  const rad = (node.angle * Math.PI) / 180;
  return {
    x: 50 + r * Math.cos(rad),
    y: 50 + r * Math.sin(rad),
  };
}

const legend: { tone: Tone; label: string }[] = [
  { tone: "primary", label: "Core cursus work" },
  { tone: "secondary", label: "Exams & milestones" },
  { tone: "muted", label: "Supporting projects" },
];

/** Rings in order, for the phone-width list. */
const rings = ([0, 1, 2, 3, 4] as const).map((ring) => ({
  ring,
  label: ring === 0 ? "Core" : `Orbit ${ring}`,
  nodes: nodes.filter((node) => node.ring === ring),
}));

const toneClasses: Record<Tone, string> = {
  primary: "border-black/10 bg-accent text-white",
  secondary: "border-black/10 bg-accent-2 text-ink",
  muted: "border-line bg-bg-elevated-2 text-ink/70",
};

export default function HolyGraph() {
  const [activeId, setActiveId] = useState("ft_transcendence");

  const activeNode = useMemo(
    () => nodes.find((node) => node.id === activeId) ?? nodes[0],
    [activeId]
  );

  return (
    <section
      id="holy-graph"
      aria-labelledby="holy-graph-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <SectionHeading
        eyebrow="1337 cursus"
        lines={["Holy", "Graph"]}
        id="holy-graph-title"
      />

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        Every project of the 1337 cursus, mapped as orbits growing outward
        from Libft at the centre. Select a node to read what it involved.
      </p>

      <div className="mt-12 grid gap-6 lg:grid-cols-[320px_1fr] lg:gap-8">
        {/* ————— Detail panel ————— */}
        <aside className="relative flex flex-col overflow-hidden rounded-[1.5rem] border border-line bg-bg-elevated p-6 sm:p-7">
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-accent">
              <Sparkles size={14} />
              Selected project
            </p>
            <span className="rounded-full border border-line bg-bg px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-muted">
              {activeNode.year}
            </span>
          </div>

          <div className="relative z-10 mt-7 flex-1 space-y-5">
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
              <p className="text-sm leading-relaxed text-muted">
                {activeNode.stack}
              </p>
            </div>
          </div>
        </aside>

        {/* ————— Graph canvas ————— */}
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

          {/* ————— phones: the orbit canvas is too small to label its
              nodes legibly, so the same rings read as a list instead ————— */}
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

          <div className="relative hidden aspect-square w-full sm:block bg-[radial-gradient(circle_at_center,rgba(26,26,26,0.03),transparent_60%)]">
            {/* subtle grid */}
            <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(26,26,26,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(26,26,26,0.035)_1px,transparent_1px)] bg-size-[36px_36px]" />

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
                    stroke={
                      isActiveRing
                        ? "rgba(204,65,11,0.5)"
                        : "rgba(26,26,26,0.12)"
                    }
                    strokeWidth={isActiveRing ? 0.5 : 0.25}
                    className="transition-all duration-300"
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
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 rounded-full outline-none transition-[transform,opacity] duration-300 ${
                      isActive ? "z-20" : "z-0 hover:z-10 focus-visible:z-10"
                    }`}
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      // % of the square canvas → scales with the viewport
                      width: `${node.size}%`,
                      height: `${node.size}%`,
                      minWidth: "2.25rem",
                      minHeight: "2.25rem",
                    }}
                    aria-label={node.name}
                    aria-pressed={isActive}
                  >
                    {/* glow behind the active node */}
                    <span
                      className={`absolute inset-0 rounded-full blur-xl transition-opacity duration-300 ${
                        isActive ? "opacity-70" : "opacity-0"
                      }`}
                      style={{ backgroundColor: "rgba(204,65,11,0.35)" }}
                    />
                    <span
                      className={`relative flex h-full w-full items-center justify-center rounded-full border px-1 text-center text-[8px] font-black uppercase leading-[1.1] tracking-wide shadow-[0_0_0_1px_rgba(26,26,26,0.05),0_10px_20px_rgba(26,26,26,0.10)] transition-all duration-300 sm:text-[10px] lg:text-[11px] ${
                        toneClasses[node.tone]
                      } ${
                        isActive
                          ? "scale-110 ring-4 ring-accent/25"
                          : "opacity-80 group-hover:scale-105 group-hover:opacity-100"
                      }`}
                    >
                      <span className="line-clamp-2 max-w-[85%] overflow-hidden break-words">
                        {node.name}
                      </span>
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