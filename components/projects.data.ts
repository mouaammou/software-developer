/**
 * How a project's cover is drawn. Most use a real screenshot inside a
 * browser frame; projects with nothing public to show (under NDA, or the
 * product is gone) use an original illustration of how the system works.
 */
export type ProjectCover =
  | { kind: "screenshot"; src: string; url: string }
  | { kind: "illustration"; name: "ai-game-agents" | "crawl-pipeline" };

export type Project = {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  role: string;
  /** who it was for; "Confidential AI startup" when under NDA */
  client: string;
  /** what kind of engagement it was, e.g. "Freelance" or "School project" */
  engagement: string;
  /** when, e.g. "2026 – now"; left out when not confirmed */
  period?: string;
  /**
   * "featured" projects get a full case-study row on the home page, in
   * array order; "more" projects share a compact grid underneath.
   */
  tier: "featured" | "more";
  /** the result in one sentence: the headline of a featured row */
  outcome?: string;
  /** what I owned, three short lines for a featured row */
  owned?: string[];
  cover: ProjectCover;
  /** brand tint behind the cover, any CSS colour */
  tint: string;
  /** one or two sentences for the project card */
  summary: string;
  /** case study: who it was for and what problem it solves */
  context: string;
  /** case study: what I built, as concrete bullet points */
  highlights: string[];
  /**
   * Stack shown as chips on the card. Optional — a project without it simply
   * renders no chip row, so entries can be filled in over time.
   */
  tech?: string[];
  thumbnailImage: string;
  screenshots: { src: string; alt: string }[];
  /** live deployment, or the repository when there is no deployment */
  website: string | null;
  /** source repository, when it's public and separate from `website` */
  repo?: string;
};

/** Ordered strongest first, within each tier. */
export const projects: Project[] = [
  {
    id: 6,
    slug: "ai-roblox-game-generator",
    title: "AI Roblox Game Generator",
    tagline: "AI agents that build games inside Roblox Studio",
    role: "Full-Stack AI Engineer",
    client: "Confidential AI startup",
    engagement: "Freelance",
    period: "2026 – now",
    tier: "featured",
    outcome:
      "AI agents that turn a text prompt into a Roblox game, working directly inside Roblox Studio through an MCP server I built.",
    owned: [
      "Multi-step agents with tool use, structured outputs and error recovery",
      "The MCP server that lets the agents act inside Roblox Studio",
      "Node.js backend, Studio plugin and React web app, shipped with GitHub Actions",
    ],
    summary:
      "AI agents that generate Roblox games from a prompt, with an MCP server that lets them act directly inside Roblox Studio.",
    context:
      "An early-stage startup whose product turns a text prompt into a playable Roblox game. I joined as a freelance engineer and work across the whole pipeline, from the AI agents to the editor: when a generation fails, I trace it from the logs to the root cause, wherever in the stack it lives. The product is under NDA, so this page shows how the system works rather than its screens.",
    highlights: [
      "Designed and built multi-step AI agents: LLM calls with tool use, structured outputs and error recovery",
      "Built an MCP server connecting our MCP client to Roblox Studio, so agents act directly inside the editor through a typed interface",
      "Built the Node.js backend, the Roblox Studio plugin and the React web app",
      "Designed the APIs between the AI services, the backend and the plugin",
      "Automated builds, tests and deployments with GitHub Actions",
      "Write design notes, progress reports and technical recommendations for the founders",
    ],
    tech: ["TypeScript", "Node.js", "React", "MCP", "LLM APIs", "GitHub Actions"],
    cover: { kind: "illustration", name: "ai-game-agents" },
    tint: "#6d5cff",
    thumbnailImage: "/projects/project-4/background.webp",
    screenshots: [],
    website: null,
  },
  {
    id: 4,
    slug: "exchange-lab-dashboard",
    title: "Exchange Lab — Dashboard",
    tagline: "School management system",
    role: "Full-Stack Developer",
    client: "Exchange Lab",
    engagement: "Client project",
    period: "2025",
    tier: "featured",
    outcome:
      "Replaced spreadsheets and manual enrolment with the platform an online language school now runs on every day.",
    owned: [
      "Requirements gathered with the school, turned into three role-based workspaces",
      "PostgreSQL schema and real-time statistics dashboards",
      "Moodle sync that automates enrolment and course assignment",
    ],
    cover: {
      kind: "screenshot",
      src: "/projects/project-4/1.webp",
      url: "Operations Center · Admin",
    },
    tint: "#2f6bff",
    summary:
      "The operations center behind an online language school: live dashboards, role-based access, attendance tooling and Moodle automation.",
    context:
      "Exchange Lab runs language classes for kids and adults across many classes and sessions. This is the internal platform admins use to run the school: teachers, students, classes, sessions and incoming leads in one place. I owned the engagement end to end, from requirements to production, and it's now used daily.",
    highlights: [
      "Admin dashboard with live statistics on students, teachers, leads, classes and submissions, powered by Supabase",
      "Moodle API integration that automates course assignment and student registration",
      "Role-based access control and attendance tooling",
      "Teacher, student, class and session management, including schedules and enrolment",
      "Submissions and leads trend charts with daily, weekly and monthly views",
    ],
    tech: ["Next.js", "Supabase", "Moodle API", "TypeScript"],
    thumbnailImage: "/projects/project-4/background.webp",
    screenshots: [
      {
        src: "/projects/project-4/1.webp",
        alt: "Admin dashboard with student, teacher, lead and class statistics next to an events calendar",
      },
      {
        src: "/projects/project-4/2.webp",
        alt: "Submissions and leads trend chart with daily, weekly and monthly views",
      },
      {
        src: "/projects/project-4/3.webp",
        alt: "Teacher list with one teacher expanded to show their assigned classes and schedules",
      },
      {
        src: "/projects/project-4/4.webp",
        alt: "Student list with Moodle credentials and an expanded class enrolment panel",
      },
      {
        src: "/projects/project-4/5.webp",
        alt: "Classes overview: cards per class with teacher, session, schedule and student count",
      },
      {
        src: "/projects/project-4/6.webp",
        alt: "Sessions table with price, start and end dates, status and actions",
      },
    ],
    website: null,
  },
  {
    id: 5,
    slug: "codro-ai-theme-generator",
    title: "Codro — AI Theme Generator",
    tagline: "AI-powered agent for dynamic theme generation",
    role: "Full-Stack Developer",
    client: "Codro",
    engagement: "Client project",
    period: "2025",
    tier: "featured",
    outcome:
      "An AI agent that turns a prompt into themes and interface code, shipped as a complete SaaS with plans, billing and usage limits.",
    owned: [
      "Generation pipeline on the Gemini and v0 APIs",
      "Accounts, subscription plans and automated billing on Supabase",
      "Real-time usage metering against each plan's limits",
    ],
    cover: {
      kind: "screenshot",
      src: "/projects/project-5/4.webp",
      url: "codro.dev/subscribe",
    },
    tint: "#c6ff3d",
    summary:
      "An AI agent that turns a prompt into interface code and themes, wrapped in a full SaaS: accounts, subscription plans, billing and usage limits.",
    context:
      "Codro turns a text prompt, or a screenshot, into interface code and themes. Beyond the generation itself it's a complete product: people sign up, pick a plan, pay, and are metered against their limits in real time.",
    highlights: [
      "Generation pipeline built on the v0 API and the Gemini API",
      "Secure authentication with Supabase",
      "Subscription plans with automated billing triggers",
      "Real-time usage tracking against plan limits, plus purchasable message blocks",
      "Project history, so users can resume earlier generations",
    ],
    tech: ["Next.js", "Supabase", "Gemini API", "v0 API"],
    thumbnailImage: "/projects/project-5/background.webp",
    screenshots: [
      {
        src: "/projects/project-5/1.webp",
        alt: "Code generator screen: a prompt box with quick actions such as clone screenshot and landing page",
      },
      {
        src: "/projects/project-5/3.webp",
        alt: "Projects page listing saved generations with a create-new-project card",
      },
      {
        src: "/projects/project-5/4.webp",
        alt: "Pricing page comparing Free, Basic and Standard subscription plans",
      },
      {
        src: "/projects/project-5/5.webp",
        alt: "Confirm-subscription dialog for upgrading to the Basic plan",
      },
      {
        src: "/projects/project-5/6.webp",
        alt: "Account dashboard with profile, current subscription, usage and recent projects",
      },
      {
        src: "/projects/project-5/7.webp",
        alt: "Message blocks table: purchased add-on message packs with dates and prices",
      },
    ],
    website: "https://www.codro.dev/",
  },
  {
    id: 7,
    slug: "wini-ai-data-pipeline",
    title: "Wini AI — Onboarding data pipeline",
    tagline: "Turning customer websites into structured data for an AI product",
    role: "Backend Developer",
    client: "Wini AI",
    engagement: "Startup · Backend",
    period: "2024",
    tier: "featured",
    outcome:
      "Turned every new customer's website into clean, structured content the AI product could rely on, even when the sources were not reliable.",
    owned: [
      "Crawling pipeline on the Firecrawl API, run at each customer onboarding",
      "Retries and fallbacks for timeouts, JavaScript-heavy pages and partial crawls",
      "Cleaning and normalisation, so the AI features got accurate data",
    ],
    summary:
      "The onboarding pipeline of an AI startup: each new customer's website crawled, cleaned and structured for the AI product.",
    context:
      "Wini AI built an AI product that needed to understand each customer's business from day one. I owned the step that made that possible: at onboarding, the customer's website is crawled and turned into structured content the AI features can use. Real websites are messy, so most of the work was making the pipeline hold up on sources that time out, render with JavaScript or come back half-crawled. The company has since closed, so there is no live product to link.",
    highlights: [
      "Built the onboarding data-collection pipeline: each new customer's website crawled with the Firecrawl API and turned into structured content",
      "Made it reliable on unstable sources (timeouts, JavaScript-heavy pages, partial crawls) with retries and fallbacks",
      "Cleaned and normalised scraped text so the AI features received accurate data",
      "Debugged production issues from server logs, working directly with the founders",
    ],
    // TODO: add the backend language/framework once confirmed
    tech: ["Firecrawl API", "REST APIs", "Data pipelines"],
    cover: { kind: "illustration", name: "crawl-pipeline" },
    tint: "#ff8a3d",
    thumbnailImage: "/projects/project-4/background.webp",
    screenshots: [],
    website: null,
  },
  {
    id: 2,
    slug: "ft-transcendence",
    title: "ft_transcendence",
    tagline: "Real-time multiplayer Pong with authentication & chat",
    role: "Full-Stack Developer",
    client: "42 Paris",
    engagement: "School project · team",
    period: "2025",
    tier: "more",
    cover: {
      kind: "screenshot",
      src: "/projects/project-2/3.webp",
      url: "transcendence",
    },
    tint: "#14b8c4",
    summary:
      "A real-time multiplayer platform built at 42: Pong and Connect Four against remote players, with authentication, friends and chat.",
    context:
      "The final project of the 42 common core, built as a team: a full web platform around real-time games, where game state has to stay in sync between players on different machines.",
    highlights: [
      "Real-time Pong and Connect Four, playable locally or against remote players",
      "Authentication, including sign-in with a 42 account",
      "Player profiles with levels and per-game statistics",
      "User directory, friends and live chat with online presence",
      "Containerised with Docker",
    ],
    tech: ["JavaScript", "WebSockets", "PostgreSQL", "Docker"],
    thumbnailImage: "/projects/project-2/background.webp",
    screenshots: [
      {
        src: "/projects/project-2/1.webp",
        alt: "Login screen with username and password fields and a 42 sign-in option",
      },
      {
        src: "/projects/project-2/2.webp",
        alt: "Sign-up form beside a black-and-white table tennis illustration",
      },
      {
        src: "/projects/project-2/3.webp",
        alt: "Player profile with avatar, level progress bar, profile details and recent matches",
      },
      {
        src: "/projects/project-2/4.webp",
        alt: "All-users directory showing player cards with online status",
      },
      {
        src: "/projects/project-2/5.webp",
        alt: "Chat view with an “Online now” list and an empty conversation pane",
      },
      {
        src: "/projects/project-2/6.webp",
        alt: "Connect Four match between two players, with a turn timer",
      },
      {
        src: "/projects/project-2/7.webp",
        alt: "Local Pong game: two paddles and the ball on the court, with a Play button",
      },
    ],
    website: "https://github.com/mouaammou/ft_transcendence",
  },
  {
    id: 1,
    slug: "exchange-lab-landing-page",
    title: "Exchange Lab — Landing page",
    tagline: "Bilingual website for an online language school",
    role: "Full-Stack Developer",
    client: "Exchange Lab",
    engagement: "Client project",
    period: "2025",
    tier: "more",
    cover: {
      kind: "screenshot",
      src: "/projects/project-1/1.webp",
      url: "xchangelab.info",
    },
    tint: "#ff6a4d",
    summary:
      "The bilingual public website of an online language school: landing, placement-test and registration pages in French and Arabic.",
    context:
      "Exchange Lab runs online language courses for children, adults and professionals. This is its public website, the first thing a parent or learner sees, delivered in French and Arabic so it reads naturally to both audiences.",
    highlights: [
      "Landing, placement-test and registration pages",
      "Full French and Arabic versions, including a mirrored right-to-left layout",
      "Responsive across phones, tablets and desktop",
      "Built in a two-person team; I owned page development, responsive design and UI polish",
    ],
    // TODO: add `tech` — the stack isn't named anywhere yet, so the chip row
    // is skipped for this project until you fill it in.
    thumbnailImage: "/projects/project-1/background.webp",
    screenshots: [
      {
        src: "/projects/project-1/1.webp",
        alt: "French homepage hero: “Des cours de langues en ligne qui donnent vraiment des résultats”, with course shortcuts for English and Spanish",
      },
      {
        src: "/projects/project-1/2.webp",
        alt: "The same homepage hero in Arabic, mirrored into a right-to-left layout",
      },
      {
        src: "/projects/project-1/3.webp",
        alt: "Arabic “why Exchange Lab” section with four illustrated feature cards",
      },
      {
        src: "/projects/project-1/4.webp",
        alt: "Student testimonials section with a row of video story cards",
      },
      {
        src: "/projects/project-1/5.webp",
        alt: "Teacher recruitment section beside a circular collage of teacher portraits",
      },
      {
        src: "/projects/project-1/6.webp",
        alt: "Arabic section of four illustrated cards describing the teaching approach",
      },
    ],
    website: "https://www.xchangelab.info/fr",
  },
  {
    id: 3,
    slug: "nassem-landing-page",
    title: "Nassem — Landing page",
    tagline: "Next.js landing page for a connected-inhaler app",
    role: "Front-End Developer",
    client: "Nassem",
    engagement: "Client project",
    // TODO: add `period` once confirmed
    tier: "more",
    cover: {
      kind: "screenshot",
      src: "/projects/project-3/1.webp",
      url: "nassem.vercel.app",
    },
    tint: "#3aa0ff",
    summary:
      "A Next.js landing page for Nassem, a mobile app that pairs with a smart inhaler, in French and Arabic.",
    context:
      "Nassem is a mobile app that connects to an inhaler to help people manage their asthma. The landing page explains the product and sends visitors to the App Store and Google Play.",
    highlights: [
      "Custom Next.js landing page: hero, features, Bluetooth pairing, team and contact sections",
      "French and Arabic versions with right-to-left support",
      "SEO optimisation following Next.js best practices",
      "App Store and Google Play download calls to action",
    ],
    tech: ["Next.js", "SEO"],
    thumbnailImage: "/projects/project-3/background.webp",
    screenshots: [
      {
        src: "/projects/project-3/1.webp",
        alt: "French hero: “Application mobile connectée à votre inhalateur” beside a phone mockup of the app",
      },
      {
        src: "/projects/project-3/2.webp",
        alt: "The same hero in Arabic, in a right-to-left layout",
      },
      {
        src: "/projects/project-3/3.webp",
        alt: "Arabic “why choose our app” section with three feature cards",
      },
      {
        src: "/projects/project-3/4.webp",
        alt: "Bluetooth connection feature section with an illustrated inhaler screen",
      },
      {
        src: "/projects/project-3/5.webp",
        alt: "“Rencontrez notre équipe” section introducing the two co-founders",
      },
      {
        src: "/projects/project-3/6.webp",
        alt: "Contact cards for address, phone and email above the site footer",
      },
    ],
    repo: "https://github.com/mouaammou/Nassem",
    website: "https://nassem.vercel.app/",
  },
];

/**
 * A few projects link to source rather than a deployment — the card labels
 * and icons the action accordingly instead of promising a live site.
 */
export function isRepositoryUrl(url: string) {
  return url.includes("github.com");
}

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/** Projects with a live deployment rather than only a repository. */
export const liveProjectCount = projects.filter(
  (p) => p.website && !isRepositoryUrl(p.website),
).length;

export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const moreProjects = projects.filter((p) => p.tier === "more");

/** Distinct clients, school work aside, for the hero. */
export const clientCount = new Set(
  projects
    .filter((p) => !p.engagement.startsWith("School"))
    .map((p) => p.client),
).size;
