import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { StatCard } from "@/components/stat-card";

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
    </AppShell>
  );
}
