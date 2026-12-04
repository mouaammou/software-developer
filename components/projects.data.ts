export type Project = {
  id: number;
  slug: string;
  title: string;
  tagline: string;
  role: string;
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

/** Ordered strongest first: the first entry is featured across the full row. */
export const projects: Project[] = [
  {
    id: 4,
    slug: "exchange-lab-dashboard",
    title: "Exchange Lab — Dashboard",
    tagline: "School management system",
    role: "Full-Stack Developer",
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
    id: 2,
    slug: "ft-transcendence",
    title: "ft_transcendence",
    tagline: "Real-time multiplayer Pong with authentication & chat",
    role: "Full-Stack Developer",
    summary:
      "A real-time multiplayer platform built at 1337: Pong and Connect Four against remote players, with authentication, friends and chat.",
    context:
      "The final project of the 1337 common core, built as a team: a full web platform around real-time games, where game state has to stay in sync between players on different machines.",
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
