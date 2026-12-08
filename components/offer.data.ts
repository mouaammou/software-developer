/**
 * The offer, in words. Every section of the home page reads its copy from
 * here, so wording can change without touching any layout.
 *
 * TODO: set the audit price in `auditPrice` once it's decided; until then
 * the page says "fixed price, agreed before I start" and shows no number.
 */

export const auditPrice: string | null = null;

/** The AI builders the audience used, shown as a row under the hero. */
export const builders = ["Lovable", "Bolt", "v0", "Cursor", "Replit"];
export const stack = ["Supabase", "Next.js", "React", "Stripe", "Vercel", "Netlify"];

export type Symptom = {
  area: string;
  /** what the founder sees */
  symptom: string;
  /** what's actually wrong, in plain words */
  cause: string;
  severity: "critical" | "high" | "medium";
};

/** "Sound familiar?": the same handful of failures, almost every time. */
export const symptoms: Symptom[] = [
  {
    area: "Auth",
    symptom: "Login works, then sends you straight back to sign-in.",
    cause:
      "The session isn't refreshed on the server, so your middleware sees a logged-out user on every request.",
    severity: "critical",
  },
  {
    area: "Security",
    symptom: "One user can see another user's data.",
    cause:
      "Row-level security is off on a table, or a policy lets every request through. Anyone with your public key can read it.",
    severity: "critical",
  },
  {
    area: "Payments",
    symptom: "The customer paid, but the app still says Free.",
    cause:
      "The Stripe webhook isn't verified or doesn't handle the event, so your database never hears about the payment.",
    severity: "critical",
  },
  {
    area: "Auth",
    symptom: "Password reset links open a blank page.",
    cause:
      "The redirect URL isn't allowed in Supabase, or the reset link is never exchanged for a session.",
    severity: "high",
  },
  {
    area: "OAuth",
    symptom: "Google sign-in loops or throws an error.",
    cause:
      "The callback URLs don't match between Google, Supabase and your domain, or there's no route to finish the sign-in.",
    severity: "high",
  },
  {
    area: "Deploy",
    symptom: "Works on localhost, 500 error on Vercel.",
    cause:
      "Missing environment variables, a server key used in browser code, or a build that only ever passed in development.",
    severity: "high",
  },
  {
    area: "Integrations",
    symptom: "An edge function or API call fails without a trace.",
    cause:
      "Secrets aren't set in production, CORS isn't handled, and errors are swallowed instead of logged.",
    severity: "medium",
  },
  {
    area: "Database",
    symptom: "Pages get slower every week as data grows.",
    cause:
      "Missing indexes, one query per row instead of one per page, and a schema that doesn't match how the app reads data.",
    severity: "medium",
  },
];

export type Step = {
  label: string;
  title: string;
  body: string;
  points: string[];
  note: string;
};

export const steps: Step[] = [
  {
    label: "Step 1",
    title: "Fixed-price audit",
    body: "I review your codebase, database, row-level security policies and auth flow, then hand you a clear written report.",
    points: [
      "Every security risk and bug, ranked by priority",
      "What each one means for your users, in plain words",
      "A fix plan with a fixed quote",
    ],
    note: "Yours to keep, whether you hire me or not.",
  },
  {
    label: "Step 2",
    title: "Fix & stabilization sprint",
    body: "I fix what the audit found, in your existing codebase, and test it before it reaches your users.",
    points: [
      "Auth repaired: signup, login, sessions, OAuth, password reset",
      "Row-level security written and tested for each user role",
      "Schema cleaned up, Stripe payments and webhooks connected",
      "Deployed to production with CI/CD",
    ],
    note: "Quoted from the audit, so you know the full cost up front.",
  },
  {
    label: "Step 3 · optional",
    title: "Monthly retainer",
    body: "Once it's stable, I stay on to keep it that way and build what's next.",
    points: [
      "Maintenance, monitoring and updates",
      "New features, built the same careful way",
      "AI features: LLM integrations, AI agents, MCP",
    ],
    note: "Month to month. Stop whenever you like.",
  },
];

/** What the audit covers: the receipt. */
export const auditScope = [
  "Auth flow: signup, login, sessions, OAuth, reset",
  "Row-level security, table by table, per role",
  "Database schema, queries and indexes",
  "Stripe payments and webhooks",
  "Edge functions and API integrations",
  "Deployment, environment variables, secrets",
];

export const forYou = [
  "You built your app with Lovable, Bolt, v0, Cursor or Replit",
  "It runs on Supabase, with React or Next.js",
  "It looks finished, but breaks when real users arrive",
  "Users, a launch date or paying customers depend on it",
  "You want it fixed, not rebuilt from scratch",
];

export const notForYou = [
  "You want a quick patch with no testing",
  "You want a brand-new app designed from zero",
];

export const faqs = [
  {
    q: "Do I have to rebuild my app from scratch?",
    a: "Almost never. Most AI-built apps have a solid base and a handful of critical problems. The audit tells you exactly which ones, and the sprint fixes them in the code you already have.",
  },
  {
    q: "Can I keep building with my AI tool afterwards?",
    a: "Yes. I work in your existing repository and Supabase project, and I document every change, so you can keep building once I'm done.",
  },
  {
    q: "What access do you need?",
    a: "For the audit: read access to your GitHub repository and your Supabase project. For fixes: a staging environment and Stripe test keys. Never your passwords: we use invites and scoped keys.",
  },
  {
    q: "How much does it cost?",
    a: "The audit is a fixed price, agreed before I start. The fix sprint is quoted from what the audit finds, so you know the full cost before any code changes.",
  },
  {
    q: "Is my code and data safe with you?",
    a: "I work with the access you grant, in staging wherever possible, with scoped keys you can revoke at any time. I'm happy to sign an NDA before we start.",
  },
  {
    q: "My app isn't on Supabase. Can you still help?",
    a: "My focus is Supabase with React or Next.js, because that's where I can promise results. If you're on something else, email me anyway and I'll tell you honestly whether I'm the right fit.",
  },
];
