/**
 * Single source of truth for identity + contact details.
 * Every section reads from here, so a link is only ever changed once.
 *
 * TODO: set `meetingUrl` once you have a real booking or call link, and
 * `cvUrl` if you'd rather offer your own PDF than the generated /cv page.
 */
export const site = {
  name: "Mouad Ouaammou",
  role: "Full-Stack & AI Engineer",
  location: "Paris, France",
  /** how the location reads in the hero, contact and footer */
  workMode: "Remote · Paris-based",
  email: "mouadouaammou@gmail.com",
  phone: "+212 682 833 677",

  github: "https://github.com/mouaammou/",
  linkedin: "https://www.linkedin.com/in/mouad-ouaammou-36a7b8175/",
  /**
   * Link for the "Book a call" button in Contact, e.g. a Cal.com page or a
   * reusable Google Meet room (https://meet.google.com/abc-defg-hij).
   * While this is null the call button is hidden and email is the primary
   * action, so the page never links to a placeholder.
   */
  meetingUrl: null as string | null,
  /**
   * Your own CV file, e.g. "/cv.pdf" placed in public/. While null, the
   * "CV" links open /cv, a printable resume generated from this site's data.
   */
  cvUrl: null as string | null,

  /** Absolute origin for metadata, canonical links, sitemap and share images. */
  url: siteUrl(),

  /**
   * One-line pitch, reused by the hero, metadata, share images and the CV.
   * Kept to verifiable claims: everything here is on the page.
   */
  pitch:
    "I design and ship AI agents and full-stack products for startups, end to end: from the first spec to production.",
  status: "Freelance full-stack & AI engineer, studying at 42 Paris",
  lookingFor: "freelance projects and full-stack or AI engineering roles",
} as const;

/**
 * Where the site lives. Set NEXT_PUBLIC_SITE_URL once a custom domain is
 * connected; until then Vercel's production domain is used, so canonical
 * links and share images never point at a domain that isn't serving the site.
 */
function siteUrl() {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL;
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL)
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  return "http://localhost:3000";
}

/**
 * Skills for the CV page, grouped. Only what the projects, the cursus and
 * the public repositories actually show (e.g. Python: miniORM, NeetCode).
 */
export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "C", "C++", "Python", "SQL"],
  },
  {
    group: "Web",
    items: ["Next.js", "React", "Tailwind CSS", "Supabase", "PostgreSQL", "WebSockets", "REST APIs"],
  },
  {
    group: "AI & integrations",
    items: ["Gemini API", "v0 API", "Moodle API"],
  },
  {
    group: "Systems & infrastructure",
    items: ["Docker", "Docker Compose", "NGINX", "Linux", "Bash", "Sockets"],
  },
] as const;

export const mailto = `mailto:${site.email}`;
export const cvHref = site.cvUrl ?? "/cv";
