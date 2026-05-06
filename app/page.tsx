import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";
import { getSupabaseServerClient } from "@/lib/supabase/server";

const pillars = [
  {
    label: "Workflow",
    value: "CSV First",
    note: "Meet the club where it already works today: export from Catapult, upload, validate, report."
  },
  {
    label: "Audience",
    value: "Coach Led",
    note: "Start with the staff member who feels the Saturday pain most sharply and owns the report output."
  },
  {
    label: "Architecture",
    value: "API Ready",
    note: "Keep a canonical internal schema and a mapping layer so Catapult API can slot in later."
  }
];

export default function HomePage() {
  const clubPromise = getClubSummary();

  return (
    <AppShell title="Performance Hub V2" eyebrow="Pilot Architecture">
      <section className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
        <article className="rounded-3xl border border-line bg-panel/80 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-mint/70">
            MVP Focus
          </p>
          <h2 className="mt-3 max-w-3xl font-condensed text-4xl uppercase tracking-[0.04em] text-white">
            Automate the Saturday Catapult-to-report workflow without turning this into a giant platform too early.
          </h2>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-white/68">
            This first build is deliberately narrow: one club, one team, one weekly match
            reporting flow. Upload a Catapult CSV, normalize the metrics, and produce
            coach-ready and player-ready outputs fast.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/imports"
              className="rounded-full bg-mint px-5 py-3 text-sm font-semibold text-ink transition hover:bg-lime"
            >
              Start CSV Import
            </Link>
            <Link
              href="/reports"
              className="rounded-full border border-line px-5 py-3 text-sm font-semibold text-white/80 transition hover:border-mint/45 hover:text-white"
            >
              View Report Model
            </Link>
          </div>
        </article>

        <article className="rounded-3xl border border-line bg-panelAlt/80 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-sand/80">
            In Scope
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-white/68">
            <li>Catapult CSV upload and parsing</li>
            <li>Canonical match metric storage</li>
            <li>Coach summary, match overview, player report outputs</li>
            <li>Import history and report archive foundations</li>
          </ul>
          <p className="mt-6 font-mono text-xs uppercase tracking-[0.28em] text-coral/80">
            Out of Scope
          </p>
          <ul className="mt-4 space-y-3 text-sm leading-6 text-white/68">
            <li>Multi-sport generalization</li>
            <li>AI chat or injury prediction claims</li>
            <li>Live GPS ingestion</li>
            <li>Custom BI builders and deep enterprise workflows</li>
          </ul>
        </article>
      </section>

      <section className="mt-6 grid gap-6 md:grid-cols-3">
        {pillars.map((pillar) => (
          <StatCard
            key={pillar.label}
            label={pillar.label}
            value={pillar.value}
            note={pillar.note}
          />
        ))}
      </section>

      <section className="mt-6 rounded-3xl border border-line bg-panel/80 p-6">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-mint/70">
          Supabase Status
        </p>
        <ClubConnectionCard clubPromise={clubPromise} />
      </section>
    </AppShell>
  );
}

async function getClubSummary() {
  try {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("clubs")
      .select("id, name, slug, timezone")
      .order("created_at", { ascending: true })
      .limit(5);

    if (error) {
      return {
        ok: false as const,
        message: error.message,
        clubs: []
      };
    }

    return {
      ok: true as const,
      message: `Connected successfully. ${data.length} club record(s) found.`,
      clubs: data
    };
  } catch (error) {
    return {
      ok: false as const,
      message: error instanceof Error ? error.message : "Unknown connection error.",
      clubs: []
    };
  }
}

async function ClubConnectionCard({
  clubPromise
}: {
  clubPromise: ReturnType<typeof getClubSummary>;
}) {
  const result = await clubPromise;

  return (
    <div className="mt-4 rounded-2xl border border-line bg-ink/40 p-4">
      <p className={`text-sm ${result.ok ? "text-mint" : "text-coral"}`}>{result.message}</p>
      {result.clubs.length > 0 ? (
        <div className="mt-4 space-y-3">
          {result.clubs.map((club) => (
            <div
              key={club.id}
              className="rounded-2xl border border-line bg-panelAlt/70 px-4 py-3"
            >
              <p className="font-medium text-white">{club.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.2em] text-white/45">
                {club.slug}
              </p>
              <p className="mt-2 text-sm text-white/65">{club.timezone}</p>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}
