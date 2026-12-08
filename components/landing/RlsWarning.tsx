import { ShieldAlert, ShieldCheck } from "lucide-react";
import AuditCta from "./AuditCta";

/**
 * The problem that can't wait: data exposed through missing or permissive
 * row-level security. Shown as the real SQL, before and after, because a
 * founder can check their own project against it.
 */
const before = `-- profiles: anyone can read every row
create policy "Enable read access for all users"
on public.profiles for select
using (true);`;

const after = `-- profiles: each user reads only their own row
create policy "Users read their own profile"
on public.profiles for select
to authenticated
using ((select auth.uid()) = id);`;

export default function RlsWarning() {
  return (
    <section
      id="security"
      aria-labelledby="security-title"
      className="on-dark relative overflow-hidden"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-24 sm:py-32 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="font-hand text-3xl text-accent">The one that can&apos;t wait</p>
          <h2
            id="security-title"
            className="headline mt-3 text-[clamp(2rem,4.4vw,3.25rem)] text-ink"
          >
            Can anyone read your users&apos; data right now?
          </h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted">
            <p>
              AI builders often create tables with row-level security switched
              off, or with a policy that lets every request through. The app
              works perfectly, which is exactly why nobody notices.
            </p>
            <p>
              But your Supabase key ships to every visitor&apos;s browser. With
              it, anyone can query those tables directly:{" "}
              <span className="highlight text-ink">
                emails, profiles, orders, whatever&apos;s in there.
              </span>
            </p>
            <p>
              In the audit I check every table, then in the sprint I write
              policies for each user role and test them as each role, before
              anything reaches your users.
            </p>
          </div>
          <AuditCta
            className="mt-10"
            note="If your data is exposed, you'll know in the first report, with the fix."
          />
        </div>

        <div className="space-y-4">
          <CodeCard tone="bad" title="What AI builders often ship" code={before} />
          <CodeCard tone="good" title="What I replace it with, tested per role" code={after} />
        </div>
      </div>
    </section>
  );
}

function CodeCard({
  tone,
  title,
  code,
}: {
  tone: "bad" | "good";
  title: string;
  code: string;
}) {
  const Icon = tone === "bad" ? ShieldAlert : ShieldCheck;
  return (
    <figure
      className={`overflow-hidden rounded-2xl border bg-[#0e1530] ${
        tone === "bad" ? "border-[#ff6b5f]/30" : "border-brand/35"
      }`}
    >
      <figcaption
        className={`flex items-center gap-2 border-b px-5 py-3 text-sm font-semibold ${
          tone === "bad"
            ? "border-[#ff6b5f]/20 bg-[#ff6b5f]/10 text-[#ff9b92]"
            : "border-brand/20 bg-brand/10 text-accent"
        }`}
      >
        <Icon size={16} strokeWidth={2.2} aria-hidden="true" />
        {title}
      </figcaption>
      <pre className="overflow-x-auto px-5 py-4 text-[0.82rem] leading-relaxed text-[#cfd6ea]">
        <code>
          {code.split("\n").map((line, i) => (
            <span
              key={i}
              className={`block ${line.startsWith("--") ? "text-[#7f89a6]" : ""}`}
            >
              {line}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
