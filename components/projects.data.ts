/**
 * The card image: a real screenshot, or nothing when there's nothing
 * public to show (under NDA, or the product no longer exists).
 */
export type ProjectCover =
  | { kind: "screenshot"; src: string; url: string }
  | { kind: "none" };

export type Project = {
  id: number;
  slug: string;
  title: string;
  /** what the product does, in one short sentence: the card line */
  tagline: string;
  role: string;
  /** who it was for */
  client: string;
  /** what kind of engagement it was, e.g. "Freelance" or "School project" */
  engagement: string;
  /** when, e.g. "2026 – now"; left out when not confirmed */
  period?: string;
  /** shown on the home page; the rest keep their own pages */
  featured?: boolean;
  /** client work under NDA: no name, no link, no real screens */
  confidential?: boolean;
  /** three short wins for the home page card */
  highlights?: string[];
  cover: ProjectCover;
  /** one or two sentences: the detail page's opening line */
  summary: string;
  /** detail page: who it was for and what problem it solves */
  context: string;
  /** detail page: what I personally did */
  responsibilities?: string[];
  /** detail page: what the product does */
  features?: string[];
  /** detail page: how it's put together, where it's worth explaining */
  architecture?: string[];
  /**
   * For projects with no screenshot: the system in three or four words,
   * shown on the card in place of an image.
   */
  flow?: string[];
  tech?: string[];
  screenshots: { src: string; alt: string }[];
  /** live deployment, or the repository when there is no deployment */
  website: string | null;
  /** source repository, when it's public and separate from `website` */
  repo?: string;
};

/** Ordered strongest first: commercial and AI work leads. */
export const projects: Project[] = [
  {
    id: 6,
    slug: "ai-game-generator",
    title: "AI Game Generator for Roblox",
    tagline: "AI agents that turn a text prompt into a playable Roblox game.",
    role: "Full-Stack AI Engineer",
    client: "Confidential client",
    engagement: "Freelance via Upwork",
    period: "2026 – now",
    highlights: [
      "Multi-step AI agents with tool use",
      "MCP server that drives Roblox Studio",
      "Node.js backend, Studio plugin, React app",
    ],
    featured: true,
    confidential: true,
    summary:
      "AI agents that generate Roblox games from a prompt, with an MCP server that lets them act directly inside Roblox Studio.",
    context:
      "A confidential AI product that generates Roblox games from text prompts. I joined through Upwork as a freelance engineer and work across the whole pipeline, from the AI agents to the editor: when a generation fails, I trace it from the logs to the root cause, wherever in the stack it lives. The client is under NDA, so the product and its screens stay private.",
    responsibilities: [
      "Designed and built multi-step AI agents: LLM calls with tool use, structured outputs and error recovery",
      "Built an MCP server connecting our MCP client to Roblox Studio, so agents act directly inside the editor through a typed interface",
      "Built the Node.js backend, the Roblox Studio plugin and the React web app",
      "Designed the APIs between the AI services, the backend and the plugin",
      "Automated builds, tests and deployments with GitHub Actions",
      "Write design notes, progress reports and technical recommendations for the founders",
    ],
    tech: ["TypeScript", "Node.js", "React", "MCP", "LLM APIs", "GitHub Actions"],
    cover: { kind: "none" },
    screenshots: [],
    architecture: [
      "Multi-step AI agents plan and build the game: LLM calls with tool use and structured outputs",
      "An MCP server exposes Roblox Studio to the agents as a typed set of tools",
      "A Roblox Studio plugin applies the changes inside the editor",
      "A Node.js backend and a React web app around the pipeline, deployed with GitHub Actions",
    ],
    flow: ["Prompt", "AI agents", "MCP server", "Roblox Studio"],
    website: null,
  },
  {
    id: 4,
    slug: "exchange-lab-dashboard",
    title: "Exchange Lab: School Platform",
    tagline: "The platform an online language school runs on every day.",
    role: "Full-Stack Developer",
    client: "Exchange Lab",
    engagement: "Client project",
    period: "2025",
    highlights: [
      "Three roles with role-based access",
      "Moodle sync that automates enrolment",
      "Real-time statistics dashboards",
    ],
    featured: true,
    cover: {
      kind: "screenshot",
      src: "/projects/project-4/1.webp",
      url: "Operations Center · Admin",
    },
    summary:
      "The operations center behind an online language school: live dashboards, role-based access, attendance tooling and Moodle automation.",
    context:
      "Exchange Lab runs language classes for kids and adults across many classes and sessions. This is the internal platform admins use to run the school: teachers, students, classes, sessions and incoming leads in one place. I owned the engagement end to end, from requirements to production, and it's now used daily.",
    responsibilities: [
      "Owned the engagement end to end, from requirements to production",
      "Gathered requirements with the school and turned them into three role-based workspaces",
      "Designed the PostgreSQL schema and built the real-time statistics dashboards",
      "Built the Moodle sync that automates enrolment and course assignment",
    ],
    features: [
      "Admin dashboard with live statistics on students, teachers, leads, classes and submissions, powered by Supabase",
      "Moodle API integration that automates course assignment and student registration",
      "Role-based access control and attendance tooling",
      "Teacher, student, class and session management, including schedules and enrolment",
      "Submissions and leads trend charts with daily, weekly and monthly views",
    ],
    tech: ["Next.js", "Supabase", "Moodle API", "TypeScript"],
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
    architecture: [
      "Next.js and TypeScript front end, with role-based access for students, teachers and admins",
      "Supabase on PostgreSQL for data, auth and real-time statistics",
      "Moodle API integration for student registration and course assignment",
    ],
    website: null,
  },
  {
    id: 5,
    slug: "codro-ai-theme-generator",
    title: "Codro: AI Theme Generator",
    tagline: "An AI agent that turns a prompt into themes and interface code.",
    role: "Full-Stack Developer",
    client: "Codro",
    engagement: "Client project",
    period: "2025",
    highlights: [
      "Generation on the Gemini and v0 APIs",
      "Subscription plans and automated billing",
      "Real-time usage limits per plan",
    ],
    featured: true,
    cover: {
      kind: "screenshot",
      src: "/projects/project-5/4.webp",
      url: "codro.dev/subscribe",
    },
    summary:
      "An AI agent that turns a prompt into interface code and themes, wrapped in a full SaaS: accounts, subscription plans, billing and usage limits.",
    context:
      "Codro turns a text prompt, or a screenshot, into interface code and themes. Beyond the generation itself it's a complete product: people sign up, pick a plan, pay, and are metered against their limits in real time.",
    responsibilities: [
      "Generation pipeline on the Gemini and v0 APIs",
      "Accounts, subscription plans and automated billing on Supabase",
      "Real-time usage metering against each plan's limits",
    ],
    features: [
      "Generation pipeline built on the v0 API and the Gemini API",
      "Secure authentication with Supabase",
      "Subscription plans with automated billing triggers",
      "Real-time usage tracking against plan limits, plus purchasable message blocks",
      "Project history, so users can resume earlier generations",
    ],
    tech: ["Next.js", "Supabase", "Gemini API", "v0 API"],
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
    title: "Wini AI: Onboarding Pipeline",
    tagline: "Turns each new customer's website into structured data for an AI product.",
    role: "Backend Developer",
    client: "Wini AI",
    engagement: "Startup · Backend",
    period: "2024",
    summary:
      "The onboarding pipeline of an AI startup: each new customer's website crawled, cleaned and structured for the AI product.",
    context:
      "Wini AI built an AI product that needed to understand each customer's business from day one. I owned the step that made that possible: at onboarding, the customer's website is crawled and turned into structured content the AI features can use. Real websites are messy, so most of the work was making the pipeline hold up on sources that time out, render with JavaScript or come back half-crawled. The company has since closed, so there is no live product to link.",
    responsibilities: [
      "Built the onboarding data-collection pipeline: each new customer's website crawled with the Firecrawl API and turned into structured content",
      "Made it reliable on unstable sources (timeouts, JavaScript-heavy pages, partial crawls) with retries and fallbacks",
      "Cleaned and normalised scraped text so the AI features received accurate data",
      "Debugged production issues from server logs, working directly with the founders",
    ],
    architecture: [
      "Crawl: each customer's website fetched with the Firecrawl API at onboarding",
      "Recover: retries and fallbacks for timeouts, JavaScript-heavy pages and partial crawls",
      "Clean: scraped text normalised into structured content for the AI features",
    ],
    flow: ["Website", "Crawl", "Clean", "AI product"],
    // TODO: add the backend language/framework once confirmed
    tech: ["Firecrawl API", "REST APIs", "Data pipelines"],
    cover: { kind: "none" },
    screenshots: [],
    website: null,
  },
  {
    id: 1,
    slug: "exchange-lab-landing-page",
    title: "Exchange Lab: Website",
    tagline: "The bilingual public website of an online language school.",
    role: "Full-Stack Developer",
    client: "Exchange Lab",
    engagement: "Client project",
    period: "2025",
    cover: {
      kind: "screenshot",
      src: "/projects/project-1/1.webp",
      url: "xchangelab.info",
    },
    summary:
      "The bilingual public website of an online language school: landing, placement-test and registration pages in French and Arabic.",
    context:
      "Exchange Lab runs online language courses for children, adults and professionals. This is its public website, the first thing a parent or learner sees, delivered in French and Arabic so it reads naturally to both audiences.",
    responsibilities: [
      "Built in a two-person team; I owned page development, responsive design and UI polish",
    ],
    features: [
      "Landing, placement-test and registration pages",
      "Full French and Arabic versions, including a mirrored right-to-left layout",
      "Responsive across phones, tablets and desktop",
    ],
    // TODO: add `tech` — the stack isn't named anywhere yet, so the chip row
    // is skipped for this project until you fill it in.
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
    title: "Nassem",
    tagline: "Landing page for a mobile app that pairs with a smart inhaler.",
    role: "Front-End Developer",
    client: "Nassem",
    engagement: "Client project",
    // TODO: add `period` once confirmed
    cover: {
      kind: "screenshot",
      src: "/projects/project-3/1.webp",
      url: "nassem.vercel.app",
    },
    summary:
      "A Next.js landing page for Nassem, a mobile app that pairs with a smart inhaler, in French and Arabic.",
    context:
      "Nassem is a mobile app that connects to an inhaler to help people manage their asthma. The landing page explains the product and sends visitors to the App Store and Google Play.",
    features: [
      "Custom Next.js landing page: hero, features, Bluetooth pairing, team and contact sections",
      "French and Arabic versions with right-to-left support",
      "SEO optimisation following Next.js best practices",
      "App Store and Google Play download calls to action",
    ],
    tech: ["Next.js", "SEO"],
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
  {
    id: 2,
    slug: "ft-transcendence",
    title: "ft_transcendence",
    tagline: "Real-time multiplayer Pong and Connect Four, with accounts and chat.",
    role: "Full-Stack Developer",
    client: "42 Paris",
    engagement: "School project · team",
    period: "2025",
    cover: {
      kind: "screenshot",
      src: "/projects/project-2/3.webp",
      url: "transcendence",
    },
    summary:
      "A real-time multiplayer platform built at 42: Pong and Connect Four against remote players, with authentication, friends and chat.",
    context:
      "The final project of the 42 common core, built as a team: a full web platform around real-time games, where game state has to stay in sync between players on different machines.",
    features: [
      "Real-time Pong and Connect Four, playable locally or against remote players",
      "Authentication, including sign-in with a 42 account",
      "Player profiles with levels and per-game statistics",
      "User directory, friends and live chat with online presence",
      "Containerised with Docker",
    ],
    tech: ["JavaScript", "WebSockets", "PostgreSQL", "Docker"],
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

/** Distinct clients, school work aside. */
export const clientCount = new Set(
  projects
    .filter((p) => !p.engagement.startsWith("School"))
    .map((p) => p.client),
).size;

/**
 * Public repositories shown as compact cards under the product grid:
 * systems work with no UI to screenshot. Descriptions match the repos.
 */
export const codeProjects = [
  {
    name: "WEBSERVE",
    description: "A non-blocking HTTP/1.1 server in C++ with routing, CGI and static files, testable from a real browser.",
    tech: ["C++", "HTTP", "Sockets"],
  },
  {
    name: "inception",
    description: "NGINX (TLS only), WordPress and MariaDB as isolated containers on a dedicated Docker network.",
    tech: ["Docker", "Docker Compose", "NGINX", "MariaDB"],
  },
  {
    name: "ft_transcendence",
    description: "Real-time multiplayer Pong and Connect Four with accounts, friends and live chat. Team project.",
    tech: ["JavaScript", "WebSockets", "PostgreSQL", "Docker"],
  },
] as const;

export const featuredProjects = projects.filter((p) => p.featured);
