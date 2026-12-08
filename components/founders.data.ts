/**
 * The founder offer: apps built with AI tools that break in production.
 * Wording lives here so it can change without touching the layout.
 */

export const builders = ["Lovable", "Bolt", "v0", "Cursor", "Replit"];

export type PainIcon = "login" | "data" | "payment" | "deploy" | "oauth" | "silent";

/**
 * What founders see, what it costs them, and what's actually wrong.
 * The cost is the hook: founders feel lost users and lost money before
 * they care about sessions or webhooks.
 */
export const pains: { icon: PainIcon; cost: string; symptom: string; cause: string }[] = [
  {
    icon: "login",
    cost: "Lost signups",
    symptom: "Users log in, then land back on the sign-in page.",
    cause: "The Supabase session isn't refreshed on the server.",
  },
  {
    icon: "data",
    cost: "Data exposed",
    symptom: "Anyone can read your users' data.",
    cause: "Row-level security is off, or a policy lets every request through.",
  },
  {
    icon: "payment",
    cost: "Lost revenue",
    symptom: "Customers pay, and the app still says Free.",
    cause: "The Stripe webhook isn't verified, so your database never hears about it.",
  },
  {
    icon: "deploy",
    cost: "Launch blocked",
    symptom: "Perfect on localhost. 500 error on Vercel.",
    cause: "Missing environment variables, or a server key shipped to the browser.",
  },
  {
    icon: "oauth",
    cost: "Locked-out users",
    symptom: "Google sign-in and password reset go in circles.",
    cause: "Callback and redirect URLs don't match between the app and Supabase.",
  },
  {
    icon: "silent",
    cost: "Invisible bugs",
    symptom: "Things fail, and nothing tells you why.",
    cause: "Secrets missing in production, and errors swallowed instead of logged.",
  },
];

export type StepIcon = "audit" | "fix" | "retainer";

export const steps: { icon: StepIcon; title: string; body: string; get: string }[] = [
  {
    icon: "audit",
    title: "Fixed-price audit",
    body: "I go through your codebase, database, RLS policies and auth flow.",
    get: "A clear report: every security risk and bug, ranked by priority.",
  },
  {
    icon: "fix",
    title: "Fix & stabilize sprint",
    body: "I repair auth, write and test RLS for each user role, clean up the schema and connect payments.",
    get: "An app that works in production, deployed with CI/CD.",
  },
  {
    icon: "retainer",
    title: "Monthly retainer",
    body: "Optional. Maintenance, new features and AI features: LLM integrations, AI agents, MCP.",
    get: "An engineer who already knows your app.",
  },
];

/** Prefilled email for the audit, until a booking link exists. */
export function auditMailto(email: string) {
  const subject = encodeURIComponent("App audit");
  const body = encodeURIComponent(
    "Hi Mouad,\n\nI built my app with: \nIt runs on: (Supabase / Next.js / Vercel...)\nWhat's breaking: \nLink: \n\nThanks!",
  );
  return `mailto:${email}?subject=${subject}&body=${body}`;
}
