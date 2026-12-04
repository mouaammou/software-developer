import { ArrowUpRight, Star } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { GithubIcon } from "./BrandIcons";
import { site } from "./site.data";

/**
 * Hand-picked public repositories: a curated list rather than "latest
 * pushed", so a scratch repo can never end up on the portfolio. Name and
 * description are local; stars and last push come from the GitHub API.
 */
const repos = [
  {
    name: "miniORM",
    description:
      "A lightweight ORM for PostgreSQL, written from scratch: maps Python classes to tables and handles the core CRUD operations.",
    language: "Python",
  },
  {
    name: "WEBSERVE",
    description:
      "An HTTP/1.1 server in C++ with routing, CGI and static file serving, testable from a real browser.",
    language: "C++",
  },
  {
    name: "ft_transcendence",
    description:
      "Real-time Pong and Connect Four with remote players, authentication and user management. Team project.",
    language: "JavaScript",
  },
  {
    name: "IRC_SERVER",
    description:
      "An IRC server handling sockets, users, channels and the protocol's commands for real-time messaging.",
    language: "C++",
  },
  {
    name: "minishell-42",
    description:
      "A small bash: parsing, pipes, redirections, signals and process control.",
    language: "C",
  },
  {
    name: "neetcode-submissions",
    description:
      "Ongoing data structures and algorithms practice: my NeetCode problem submissions.",
    language: "Python",
  },
] as const;

const languageColor: Record<string, string> = {
  Python: "#3572a5",
  "C++": "#f34b7d",
  C: "#8a8a8a",
  JavaScript: "#e5c400",
};

type RepoStats = { stars: number; pushedAt: string } | null;

const owner = new URL(site.github).pathname.replaceAll("/", "");

/**
 * Cached for a day (the page's `revalidate`). Any failure — rate limit,
 * network, renamed repo — returns null and the card simply omits its stats.
 * An optional GITHUB_TOKEN raises the rate limit on shared build machines.
 */
async function fetchStats(name: string): Promise<RepoStats> {
  try {
    const res = await fetch(`https://api.github.com/repos/${owner}/${name}`, {
      headers: {
        Accept: "application/vnd.github+json",
        ...(process.env.GITHUB_TOKEN
          ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
          : {}),
      },
      next: { revalidate: 86400 },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      stargazers_count?: number;
      pushed_at?: string;
    };
    if (typeof data.stargazers_count !== "number" || !data.pushed_at)
      return null;
    return { stars: data.stargazers_count, pushedAt: data.pushed_at };
  } catch {
    return null;
  }
}

const monthYear = new Intl.DateTimeFormat("en", {
  month: "short",
  year: "numeric",
});

export default async function OpenSource() {
  const stats = await Promise.all(repos.map((r) => fetchStats(r.name)));

  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="mx-auto max-w-6xl px-6 py-20 sm:py-24"
    >
      <SectionHeading
        eyebrow="On GitHub"
        lines={["Open", "Source"]}
        id="open-source-title"
      />

      <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted sm:text-xl">
        Systems work from the cursus and side projects, in the open: servers,
        a shell, an ORM, and steady algorithms practice.
      </p>

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {repos.map((repo, i) => {
          const s = stats[i];
          return (
            <li key={repo.name}>
              <a
                href={`${site.github.replace(/\/$/, "")}/${repo.name}`}
                target="_blank"
                rel="noreferrer"
                aria-label={`${repo.name} on GitHub (opens in a new tab)`}
                className="group flex h-full flex-col rounded-[1.25rem] border border-line bg-bg-elevated p-6 transition-[transform,border-color,box-shadow] duration-200 ease-out hover:-translate-y-1 hover:border-muted-dim hover:shadow-card motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="inline-flex min-w-0 items-center gap-2 font-bold text-ink">
                    <GithubIcon size={16} className="shrink-0 text-muted" />
                    <span className="truncate">{repo.name}</span>
                  </p>
                  <ArrowUpRight
                    size={16}
                    strokeWidth={2.25}
                    aria-hidden="true"
                    className="shrink-0 text-muted-dim transition-[color,transform] duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent motion-reduce:transform-none"
                  />
                </div>

                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {repo.description}
                </p>

                <p className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-medium text-muted">
                  <span className="inline-flex items-center gap-1.5">
                    <span
                      aria-hidden="true"
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: languageColor[repo.language] }}
                    />
                    {repo.language}
                  </span>
                  {s && (
                    <>
                      <span className="inline-flex items-center gap-1">
                        <Star size={12} aria-hidden="true" />
                        <span className="sr-only">Stars: </span>
                        {s.stars}
                      </span>
                      <span>
                        Updated{" "}
                        <time dateTime={s.pushedAt}>
                          {monthYear.format(new Date(s.pushedAt))}
                        </time>
                      </span>
                    </>
                  )}
                </p>
              </a>
            </li>
          );
        })}
      </ul>

      <a
        href={site.github}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex items-center gap-2 text-base font-semibold text-ink transition-colors duration-200 hover:text-accent"
      >
        <GithubIcon size={18} />
        All repositories
        <ArrowUpRight size={16} strokeWidth={2.25} />
      </a>
    </section>
  );
}
