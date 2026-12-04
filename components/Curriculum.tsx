import { ArrowDown } from "lucide-react";
import SectionHeading from "./SectionHeading";

/**
 * Three milestones as a hand-drawn node diagram, echoing the Holy
 * Graph's visual language: rounded boxes connected by curved dashed
 * arrows on a fixed percentage canvas (positions in `nodes` are read by
 * both the boxes and the arrow paths, so they can never drift apart).
 * Below `lg` — where free positioning stops being legible — it falls
 * back to a simple stacked list with straight connectors.
 *
 * TODO: confirm the OCP internship dates and scope, then replace the
 * placeholder copy below with your own wording.
 */
type Node = {
  id: "school" | "exchange" | "ocp";
  org: string;
  role: string;
  period: string;
  description: string;
  /** percentage box on the canvas */
  box: { top: number; left: number; width: number };
};

export const milestones: Node[] = [
  {
    id: "school",
    org: "1337 Coding School",
    role: "Software engineering — 42 Network",
    period: "2022 — 2026",
    description:
      "Peer-to-peer, project-based curriculum with no lectures: a spec, a deadline, a code review that catches every weak decision.",
    box: { top: 2, left: 0, width: 36 },
  },
  {
    id: "exchange",
    org: "Exchange Lab",
    role: "Full-stack engineer — client delivery",
    period: "Client project",
    description:
      "Owned a client engagement end to end — gathered requirements, made the architectural calls, shipped a school management platform now used daily.",
    box: { top: 26, left: 58, width: 42 },
  },
  {
    id: "ocp",
    org: "OCP Group",
    role: "Software engineering internship",
    period: "Internship",
    description:
      "First professional engineering environment — working inside an established team, turning internal requirements into software that held up in production.",
    box: { top: 60, left: 4, width: 40 },
  },
];

const nodes = milestones;

const byId = Object.fromEntries(nodes.map((n) => [n.id, n])) as Record<
  Node["id"],
  Node
>;

/** anchor point on a box's edge, in canvas percent */
function anchor(node: Node, edge: "right" | "bottom", offset = 0) {
  if (edge === "right") {
    return { x: node.box.left + node.box.width, y: node.box.top + 12 + offset };
  }
  return { x: node.box.left + 14 + offset, y: node.box.top + 30 };
}

export default function Curriculum() {
  const school = byId.school;
  const exchange = byId.exchange;
  const ocp = byId.ocp;

  const a1 = anchor(school, "right");
  const b1 = { x: exchange.box.left, y: exchange.box.top + 8 };
  const a2 = anchor(school, "bottom");
  const b2 = { x: ocp.box.left + 16, y: ocp.box.top };

  return (
    <section
      id="curriculum"
      aria-labelledby="curriculum-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <SectionHeading
        eyebrow="Journey"
        lines={["Curriculum"]}
        id="curriculum-title"
      />

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        School, then a client engagement and a first professional
        environment — two paths that grew out of the same foundation.
      </p>

      {/* ————— diagram — lg and up ————— */}
      <div className="relative mt-14 hidden w-full lg:block lg:min-h-[720px]">
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full text-accent"
        >
          <defs>
            <marker
              id="curriculum-arrow"
              viewBox="0 0 10 10"
              refX="7"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M1 1 L8 5 L1 9" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </marker>
          </defs>
          <path
            d={`M${a1.x} ${a1.y} C ${a1.x + 12} ${a1.y}, ${b1.x - 10} ${b1.y - 6}, ${b1.x} ${b1.y}`}
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2.2 2.6"
            strokeLinecap="round"
            fill="none"
            markerEnd="url(#curriculum-arrow)"
          />
          <path
            d={`M${a2.x} ${a2.y} C ${a2.x + 14} ${a2.y + 6}, ${b2.x + 10} ${b2.y - 10}, ${b2.x} ${b2.y}`}
            stroke="currentColor"
            strokeWidth="0.5"
            strokeDasharray="2.2 2.6"
            strokeLinecap="round"
            fill="none"
            markerEnd="url(#curriculum-arrow)"
          />
        </svg>

        {nodes.map((node) => (
          <div
            key={node.id}
            className="absolute flex flex-col rounded-[1.25rem] border border-line bg-bg-elevated p-6"
            style={{
              top: `${node.box.top}%`,
              left: `${node.box.left}%`,
              width: `${node.box.width}%`,
            }}
          >
            <NodeContent node={node} />
          </div>
        ))}
      </div>

      {/* ————— stacked list — below lg ————— */}
      <ol className="mt-12 flex flex-col gap-0 lg:hidden">
        {nodes.map((node, i) => (
          <li key={node.id}>
            <div className="rounded-[1.25rem] border border-line bg-bg-elevated p-6">
              <NodeContent node={node} />
            </div>
            {i < nodes.length - 1 && (
              <div className="flex justify-center py-2">
                <ArrowDown
                  aria-hidden="true"
                  size={20}
                  strokeWidth={2}
                  className="text-accent"
                />
              </div>
            )}
          </li>
        ))}
      </ol>

      {/* the journey continues into the 1337 project map */}
      <div className="mt-12 flex flex-col items-center gap-4">
        <span
          aria-hidden="true"
          className="h-8 border-l border-dashed border-line"
        />
        <a
          href="#holy-graph"
          className="group inline-flex items-center gap-2 rounded-full border border-line bg-bg-elevated px-6 py-3.5 text-base font-semibold text-ink transition-colors duration-200 hover:border-ink"
        >
          Where the 1337 work sits — the Holy Graph
          <ArrowDown
            size={18}
            strokeWidth={2}
            className="text-accent transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none"
          />
        </a>
      </div>
    </section>
  );
}

function NodeContent({ node }: { node: Node }) {
  return (
    <>
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted-dim">
        {node.period}
      </p>
      <h3 className="mt-2 text-xl font-bold tracking-tight text-ink sm:text-2xl">
        {node.org}
      </h3>
      <p className="mt-1 text-base font-medium text-accent">{node.role}</p>
      <p className="mt-3 text-base leading-relaxed text-muted">
        {node.description}
      </p>
    </>
  );
}
