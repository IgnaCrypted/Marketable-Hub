import { AppShell } from "@/components/app-shell";
import { buildCoachReport } from "@/lib/reports/match-report";

const sampleMetrics = [
  {
    id: "metric-1",
    clubId: "club-1",
    athleteId: "ath-1",
    athleteName: "Ignacio Guichon",
    activityId: "match-1",
    totalDistanceM: 7265,
    distancePerMinM: 84.47,
    maxVelocityMps: 9.12,
    accelerationsCount: 35,
    decelerationsCount: 39,
    explosiveActionsCount: 104,
    minutesPlayed: 80,
    positionGroup: "Back Row",
    rawImportId: null,
    rawTags: {}
  },
  {
    id: "metric-2",
    clubId: "club-1",
    athleteId: "ath-2",
    athleteName: "Tomás Ferreira",
    activityId: "match-1",
    totalDistanceM: 6068,
    distancePerMinM: 67.47,
    maxVelocityMps: 8.55,
    accelerationsCount: 28,
    decelerationsCount: 29,
    explosiveActionsCount: 74,
    minutesPlayed: 70,
    positionGroup: "Back Row",
    rawImportId: null,
    rawTags: {}
  },
  {
    id: "metric-3",
    clubId: "club-1",
    athleteId: "ath-3",
    athleteName: "Santiago Ruiz",
    activityId: "match-1",
    totalDistanceM: 3117,
    distancePerMinM: 79.97,
    maxVelocityMps: 8.53,
    accelerationsCount: 12,
    decelerationsCount: 20,
    explosiveActionsCount: 46,
    minutesPlayed: 35,
    positionGroup: "Back",
    rawImportId: null,
    rawTags: {}
  }
];

const report = buildCoachReport(sampleMetrics);

export default function ReportsPage() {
  return (
    <AppShell title="Report Engine" eyebrow="Coach Output">
      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <article className="rounded-3xl border border-line bg-panel/80 p-6">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-mint/70">
            Coach Summary
          </p>
          <div className="mt-4 grid gap-4">
            {report.cards.map((card) => (
              <div key={card.label} className="rounded-2xl border border-line bg-ink/40 p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
                  {card.label}
                </p>
                <p className="mt-2 font-condensed text-3xl uppercase tracking-[0.04em] text-white">
                  {card.value}
                </p>
                <p className="mt-2 text-sm text-white/62">{card.note}</p>
              </div>
            ))}
          </div>
        </article>

        <div className="grid gap-6">
          <article className="rounded-3xl border border-line bg-panel/80 p-6">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-sand/80">
              Highlights
            </p>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {report.highlights.map((item) => (
                <div key={`${item.athleteId}-${item.metricLabel}`} className="rounded-2xl border border-line bg-ink/40 p-4">
                  <p className="font-medium text-white">{item.athleteName}</p>
                  <p className="mt-2 text-sm text-white/62">{item.reason}</p>
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.2em] text-mint/70">
                    {item.metricLabel}
                  </p>
                  <p className="mt-1 text-lg text-white">{item.metricValue}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-3xl border border-line bg-panel/80 p-6">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-coral/80">
              Watchlist
            </p>
            <div className="mt-4 grid gap-4">
              {report.watchlist.map((item) => (
                <div key={`${item.athleteId}-${item.metricLabel}`} className="rounded-2xl border border-coral/20 bg-coral/5 p-4">
                  <p className="font-medium text-white">{item.athleteName}</p>
                  <p className="mt-2 text-sm text-white/62">{item.reason}</p>
                  <p className="mt-3 text-sm text-coral">
                    {item.metricLabel}: {item.metricValue}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </AppShell>
  );
}
