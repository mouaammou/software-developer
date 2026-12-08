/**
 * Work history and education: read by the Experience section, the CV page
 * and the JSON-LD. Newest first. `caseStudy` links a role to its project
 * page when there is one.
 */
export type Role = {
  id: string;
  org: string;
  role: string;
  period: string;
  summary: string;
  /** one line for the home page; the full summary feeds the CV */
  short: string;
  /** slug in projects.data.ts */
  caseStudy?: string;
};

export const experience: Role[] = [
  {
    id: "ai-games",
    org: "Confidential AI startup",
    role: "Full-Stack AI Engineer · Freelance via Upwork",
    period: "Jan 2026 – now",
    summary:
      "AI agents that generate Roblox games from text prompts, an MCP server that lets them act inside Roblox Studio, and the backend, plugin and web app around them. I debug the pipeline end to end and write the design notes and progress reports for the founders.",
    short: "AI agents and an MCP server that build Roblox games from a prompt.",
    caseStudy: "ai-game-generator",
  },
  {
    id: "exchange",
    org: "Exchange Lab",
    role: "Full-Stack Web Developer",
    period: "Mar 2025 – Dec 2025",
    summary:
      "Built the school's management platform end to end for students, teachers and admins: requirements, PostgreSQL schema, real-time dashboards and a Moodle sync that replaced manual enrolment. Also shipped the bilingual public website.",
    short: "Built the school's management platform end to end, plus its bilingual website.",
    caseStudy: "exchange-lab-dashboard",
  },
  {
    // TODO: confirm Codro is the "General ai" engagement from the resume
    id: "codro",
    org: "Codro",
    role: "Full-Stack Developer · Freelance",
    period: "Jun 2025 – Sep 2025",
    summary:
      "An AI agent that generates themes and interface code, built into a SaaS with accounts, subscriptions, payments and per-customer usage tracking.",
    short: "An AI theme generator shipped as a SaaS with plans, billing and usage limits.",
    caseStudy: "codro-ai-theme-generator",
  },
  {
    id: "wini",
    org: "Wini AI",
    role: "Backend Developer",
    period: "Jan 2024 – Nov 2024",
    summary:
      "Owned the onboarding data pipeline: customer websites crawled with Firecrawl, made reliable on unstable sources with retries and fallbacks, then cleaned into structured data for the AI product. Debugged production issues directly with the founders.",
    short: "The onboarding pipeline that turned customer websites into data for the AI.",
    caseStudy: "wini-ai-data-pipeline",
  },
  {
    // TODO: add the OCP internship dates and scope
    id: "ocp",
    org: "OCP Group",
    role: "Software Engineering Intern",
    period: "Internship",
    summary:
      "First professional engineering environment: working inside an established team, turning internal requirements into working software.",
    short: "First professional team: internal requirements turned into working software.",
  },
];

export type School = {
  id: string;
  org: string;
  program: string;
  period: string;
  summary: string;
};

export const education: School[] = [
  {
    id: "42",
    org: "42 Paris",
    program: "Software engineering · 42 Network",
    period: "Sep 2022 – now",
    summary:
      "Project-based and peer-to-peer, with no lectures: a spec, a deadline and a peer code review on every project. Systems, networking, databases, DevOps and web security.",
  },
  {
    id: "bachelor",
    org: "Ibn Zohr University, Agadir",
    program: "Bachelor in Mathematics & Computer Science",
    period: "2017 – 2021",
    summary: "",
  },
];
