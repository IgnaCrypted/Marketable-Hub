import { AppShell } from "@/components/app-shell";

const sampleAthletes = [
  {
    name: "Ignacio Guichon",
    position: "Back Row",
    status: "Active",
    latestMatch: "vs CAR"
  },
  {
    name: "Tomás Ferreira",
    position: "Back Row",
    status: "Active",
    latestMatch: "vs CRLM"
  },
  {
    name: "Santiago Ruiz",
    position: "Back",
    status: "Managed",
    latestMatch: "vs CRBV"
  }
];

export default function AthletesPage() {
  return (
    <AppShell title="Athletes" eyebrow="Pilot Roster">
      <section className="rounded-3xl border border-line bg-panel/80 p-6">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-mint/70">
          Roster Layer
        </p>
        <h2 className="mt-3 font-condensed text-3xl uppercase tracking-[0.04em] text-white">
          Athlete records are where imported rows become reportable people.
        </h2>
        <div className="mt-6 overflow-hidden rounded-2xl border border-line">
          <table className="min-w-full border-collapse">
            <thead className="bg-ink/50 text-left">
              <tr className="text-xs uppercase tracking-[0.2em] text-white/45">
                <th className="px-4 py-3">Athlete</th>
                <th className="px-4 py-3">Position</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Latest Match</th>
              </tr>
            </thead>
            <tbody>
              {sampleAthletes.map((athlete) => (
                <tr key={athlete.name} className="border-t border-line text-sm text-white/75">
                  <td className="px-4 py-3">{athlete.name}</td>
                  <td className="px-4 py-3">{athlete.position}</td>
                  <td className="px-4 py-3">{athlete.status}</td>
                  <td className="px-4 py-3">{athlete.latestMatch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}
