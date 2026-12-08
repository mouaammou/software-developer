/**
 * The founder offer: apps built with AI tools that break in production.
 * Wording lives here so it can change without touching the layout.
 */

export const builders = ["Lovable", "Bolt", "v0", "Cursor", "Replit"];

/** What founders see, and what's actually wrong underneath. */
export const pains = [
  {
    symptom: "Login works, then sends users back to sign-in.",
    cause: "The Supabase session isn't refreshed on the server.",
  },
  {
    symptom: "One user can read another user's data.",
    cause: "Row-level security (RLS) is off, or a policy lets every request through.",
  },
  {
    symptom: "The customer paid, but the app still says Free.",
    cause: "The Stripe webhook isn't verified or never updates the database.",
  },
  {
    symptom: "Works on localhost, 500 error on Vercel.",
    cause: "Missing environment variables, or a server key used in the browser.",
  },
  {
    symptom: "Google sign-in or password reset loops.",
    cause: "Callback and redirect URLs don't match between the app and Supabase.",
  },
  {
    symptom: "Edge functions and API calls fail silently.",
    cause: "Secrets missing in production, and errors swallowed instead of logged.",
  },
];

export const steps = [
  {
    title: "Fixed-price audit",
    body: "I review your codebase, database, RLS policies and auth flow, then send a clear report: every security risk and bug, ranked by priority.",
  },
  {
    title: "Fix & stabilize sprint",
    body: "I repair auth, write and test RLS policies for each user role, clean up the schema, connect payments, and deploy to production with CI/CD.",
  },
  {
    title: "Monthly retainer",
    body: "Optional. Maintenance, new features and AI features: LLM integrations, AI agents, MCP.",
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
