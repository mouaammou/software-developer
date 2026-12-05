import type { ReactNode } from "react";

/**
 * Original illustrations for projects with no public screens: one is under
 * NDA, the other's product no longer exists. Each draws how the system works
 * rather than imitating a product UI. Pure SVG on a fixed viewBox, so it
 * scales with its frame; every colour is a theme token, plus the project's
 * tint from the `--tint` custom property set by the parent.
 */
export default function ProjectIllustration({
  name,
  className,
}: {
  name: "ai-game-agents" | "crawl-pipeline";
  className?: string;
}) {
  return name === "ai-game-agents" ? (
    <AiGameAgents className={className} />
  ) : (
    <CrawlPipeline className={className} />
  );
}

/* ———————————————————————— shared pieces ———————————————————————— */

const mono = "ui-monospace, SFMono-Regular, Menlo, monospace";

function Card({
  x,
  y,
  w,
  h,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  children?: ReactNode;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y + 4}
        width={w}
        height={h}
        rx={14}
        className="fill-ink/6"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={14}
        className="fill-bg-elevated stroke-line"
        strokeWidth={1.5}
      />
      {children}
    </g>
  );
}

function Label({ x, y, children }: { x: number; y: number; children: string }) {
  return (
    <text
      x={x}
      y={y}
      className="fill-muted"
      fontSize={10}
      fontWeight={700}
      letterSpacing={1.6}
    >
      {children}
    </text>
  );
}

/** A dashed connector whose dashes drift along it, toward the arrowhead. */
function Flow({ d, id }: { d: string; id: string }) {
  return (
    <g>
      <defs>
        <marker
          id={id}
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" style={{ fill: "var(--tint)" }} />
        </marker>
      </defs>
      <path
        d={d}
        fill="none"
        strokeWidth={2}
        strokeDasharray="5 6"
        strokeLinecap="round"
        markerEnd={`url(#${id})`}
        className="animate-flow motion-reduce:animate-none"
        style={{ stroke: "var(--tint)" }}
      />
    </g>
  );
}

/* ———————————————————————— AI game agents ———————————————————————— */

/** isometric projection of grid point (x, y, z) */
function iso(ox: number, oy: number, s: number, x: number, y: number, z: number) {
  return [ox + (x - y) * s * 0.866, oy + (x + y) * s * 0.5 - z * s] as const;
}

function pts(list: (readonly [number, number])[]) {
  return list.map(([a, b]) => `${a.toFixed(1)},${b.toFixed(1)}`).join(" ");
}

type Block = { x: number; y: number; z: number; tone: "tint" | "stone" | "goal" };

// an obstacle course: platforms rising across a lava floor to a goal block
const blocks: Block[] = [
  { x: 0, y: 4, z: 0, tone: "stone" },
  { x: 0, y: 5, z: 0, tone: "stone" },
  { x: 1, y: 3, z: 1, tone: "tint" },
  { x: 2, y: 3, z: 1, tone: "tint" },
  { x: 3, y: 2, z: 2, tone: "tint" },
  { x: 4, y: 1, z: 2, tone: "tint" },
  { x: 4, y: 0, z: 3, tone: "tint" },
  { x: 5, y: 0, z: 3, tone: "goal" },
];

function Cube({ ox, oy, s, b }: { ox: number; oy: number; s: number; b: Block }) {
  const p = (dx: number, dy: number, dz: number) =>
    iso(ox, oy, s, b.x + dx, b.y + dy, b.z + dz);
  const top = [p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)];
  const left = [p(0, 1, 1), p(1, 1, 1), p(1, 1, 0), p(0, 1, 0)];
  const right = [p(1, 0, 1), p(1, 1, 1), p(1, 1, 0), p(1, 0, 0)];
  const base =
    b.tone === "tint" ? "var(--tint)" : b.tone === "goal" ? "var(--accent-2)" : "var(--muted-dim)";
  const shade = (pct: number) => `color-mix(in oklab, ${base} ${pct}%, black)`;
  return (
    <g>
      <polygon points={pts(left)} style={{ fill: shade(78) }} />
      <polygon points={pts(right)} style={{ fill: shade(62) }} />
      <polygon points={pts(top)} style={{ fill: base }} />
    </g>
  );
}

function AiGameAgents({ className }: { className?: string }) {
  const ox = 513;
  const oy = 168;
  const s = 17;
  const floor = [
    iso(ox, oy, s, 0, 0, 0),
    iso(ox, oy, s, 6, 0, 0),
    iso(ox, oy, s, 6, 6, 0),
    iso(ox, oy, s, 0, 6, 0),
  ];
  // painter's order: back to front, bottom to top
  const sorted = [...blocks].sort((a, b) => a.x + a.y - (b.x + b.y) || a.z - b.z);
  const flagBase = iso(ox, oy, s, 5.5, 0.5, 4);

  const steps = [
    { name: "plan_level", done: true },
    { name: "create_parts", done: true },
    { name: "add_scripts", done: true },
    { name: "playtest", done: false },
  ];

  return (
    <svg
      viewBox="14 26 612 348"
      role="img"
      aria-label="Diagram: a text prompt goes to an AI agent, which calls tools through an MCP server to build an obstacle course inside the game editor"
      className={className}
    >
      <defs>
        <linearGradient id="lava" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff8a3d" />
          <stop offset="1" stopColor="#e5361b" />
        </linearGradient>
      </defs>

      {/* prompt */}
      <Card x={24} y={36} w={212} h={96}>
        <Label x={42} y={62}>
          PROMPT
        </Label>
        <text x={42} y={88} className="fill-ink" fontSize={14} fontWeight={600}>
          “An obby with lava,
        </text>
        <text x={42} y={108} className="fill-ink" fontSize={14} fontWeight={600}>
          checkpoints and a timer”
        </text>
      </Card>

      {/* agent */}
      <Card x={24} y={168} w={212} h={196}>
        <Label x={42} y={194}>
          AI AGENT · TOOL CALLS
        </Label>
        {steps.map((st, i) => {
          const y = 226 + i * 34;
          return (
            <g key={st.name}>
              <rect
                x={40}
                y={y - 16}
                width={180}
                height={26}
                rx={8}
                className="fill-bg-elevated-2"
              />
              <circle
                cx={55}
                cy={y - 3}
                r={5}
                style={{
                  fill: st.done ? "var(--tint)" : "transparent",
                  stroke: "var(--tint)",
                  strokeWidth: 1.5,
                }}
                className={st.done ? undefined : "animate-pulse"}
              />
              <text x={68} y={y + 1} className="fill-ink" fontSize={12} fontFamily={mono}>
                {st.name}()
              </text>
            </g>
          );
        })}
      </Card>

      {/* MCP server */}
      <Card x={262} y={222} w={114} h={86}>
        <Label x={278} y={248}>
          MCP SERVER
        </Label>
        <text x={278} y={272} className="fill-ink" fontSize={13} fontWeight={700}>
          typed tools
        </text>
        <text x={278} y={291} className="fill-muted" fontSize={11} fontFamily={mono}>
          ↔ Studio
        </text>
      </Card>

      {/* editor with the generated level */}
      <Card x={400} y={36} w={216} h={328}>
        <circle cx={420} cy={56} r={4} className="fill-line" />
        <circle cx={434} cy={56} r={4} className="fill-line" />
        <circle cx={448} cy={56} r={4} className="fill-line" />
        <Label x={466} y={60}>
          GAME EDITOR
        </Label>
        <line x1={400} y1={74} x2={616} y2={74} className="stroke-line" strokeWidth={1.5} />

        <polygon points={pts(floor)} fill="url(#lava)" opacity={0.9} />
        {sorted.map((b) => (
          <Cube key={`${b.x}-${b.y}-${b.z}`} ox={ox} oy={oy} s={s} b={b} />
        ))}
        {/* goal flag */}
        <line
          x1={flagBase[0]}
          y1={flagBase[1]}
          x2={flagBase[0]}
          y2={flagBase[1] - 30}
          className="stroke-ink"
          strokeWidth={2}
        />
        <polygon
          points={pts([
            [flagBase[0], flagBase[1] - 30],
            [flagBase[0] + 18, flagBase[1] - 24],
            [flagBase[0], flagBase[1] - 18],
          ])}
          className="fill-accent"
        />

        <rect x={416} y={316} width={184} height={32} rx={10} className="fill-bg-elevated-2" />
        <circle cx={432} cy={332} r={4} style={{ fill: "var(--tint)" }} />
        <text x={444} y={336} className="fill-ink" fontSize={12} fontWeight={600}>
          Level generated · playable
        </text>
      </Card>

      <Flow id="f1" d="M130 134 L130 164" />
      <Flow id="f2" d="M238 265 L258 265" />
      <Flow id="f3" d="M378 265 C 388 265, 388 220, 396 220" />
    </svg>
  );
}

/* ———————————————————————— crawl pipeline ———————————————————————— */

function CrawlPipeline({ className }: { className?: string }) {
  const sites = [
    { y: 52, status: "200 OK", tone: "ok" },
    { y: 160, status: "timeout → retry", tone: "warn" },
    { y: 268, status: "JS page → render", tone: "warn" },
  ] as const;

  const json = [
    ["{", "ink"],
    [' "company": "…",', "ink"],
    [' "services": […],', "ink"],
    [' "pricing": […],', "ink"],
    [' "faq": […]', "ink"],
    ["}", "ink"],
  ] as const;

  return (
    <svg
      viewBox="14 26 612 348"
      role="img"
      aria-label="Diagram: customer websites are crawled with retries and fallbacks, then cleaned and normalised into structured data for the AI product"
      className={className}
    >
      {/* source websites */}
      {sites.map((site) => (
        <Card key={site.y} x={24} y={site.y} w={150} h={80}>
          <circle cx={40} cy={site.y + 16} r={3.5} className="fill-line" />
          <circle cx={51} cy={site.y + 16} r={3.5} className="fill-line" />
          <circle cx={62} cy={site.y + 16} r={3.5} className="fill-line" />
          <rect x={40} y={site.y + 30} width={96} height={7} rx={3.5} className="fill-bg-elevated-2" />
          <rect x={40} y={site.y + 42} width={70} height={7} rx={3.5} className="fill-bg-elevated-2" />
          <rect
            x={38}
            y={site.y + 54}
            width={site.tone === "ok" ? 62 : 122}
            height={18}
            rx={9}
            style={{
              fill:
                site.tone === "ok"
                  ? "color-mix(in oklab, var(--accent-2) 55%, var(--bg-elevated))"
                  : "color-mix(in oklab, var(--tint) 22%, var(--bg-elevated))",
            }}
          />
          <text x={46} y={site.y + 67} className="fill-ink" fontSize={10.5} fontWeight={700} fontFamily={mono}>
            {site.status}
          </text>
        </Card>
      ))}

      {/* crawl */}
      <Card x={212} y={150} w={116} h={100}>
        <Label x={228} y={176}>
          STEP 1
        </Label>
        <text x={228} y={202} className="fill-ink" fontSize={16} fontWeight={800}>
          Crawl
        </text>
        <text x={228} y={222} className="fill-muted" fontSize={11}>
          Firecrawl API
        </text>
        <text x={228} y={238} className="fill-muted" fontSize={11}>
          retries · fallbacks
        </text>
      </Card>

      {/* clean */}
      <Card x={352} y={150} w={116} h={100}>
        <Label x={368} y={176}>
          STEP 2
        </Label>
        <text x={368} y={202} className="fill-ink" fontSize={16} fontWeight={800}>
          Clean
        </text>
        <text x={368} y={222} className="fill-muted" fontSize={11}>
          dedupe · strip noise
        </text>
        <text x={368} y={238} className="fill-muted" fontSize={11}>
          normalise text
        </text>
      </Card>

      {/* structured output */}
      <Card x={492} y={96} w={124} h={208}>
        <Label x={508} y={122}>
          STRUCTURED
        </Label>
        {json.map(([line], i) => (
          <text
            key={i}
            x={508}
            y={148 + i * 19}
            className="fill-ink"
            fontSize={10.5}
            fontFamily={mono}
          >
            {line}
          </text>
        ))}
        <rect x={506} y={264} width={96} height={26} rx={13} style={{ fill: "var(--tint)" }} />
        <text x={518} y={281} fontSize={11} fontWeight={700} style={{ fill: "#1a1a1a" }}>
          → AI product
        </text>
      </Card>

      <Flow id="p1" d="M176 92 C 196 92, 192 190, 208 190" />
      <Flow id="p2" d="M176 200 L208 200" />
      <Flow id="p3" d="M176 308 C 196 308, 192 210, 208 210" />
      <Flow id="p4" d="M330 200 L348 200" />
      <Flow id="p5" d="M470 200 L488 200" />
    </svg>
  );
}
