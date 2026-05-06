import { MatchMetric } from "@/lib/domain/types";

export interface SquadSummaryCard {
  label: string;
  value: string;
  tone: "neutral" | "good" | "alert";
  note: string;
}

export interface PlayerHighlight {
  athleteId: string;
  athleteName: string;
  reason: string;
  metricLabel: string;
  metricValue: string;
}

export interface CoachReport {
  cards: SquadSummaryCard[];
  highlights: PlayerHighlight[];
  watchlist: PlayerHighlight[];
}

function average(values: number[]) {
  if (values.length === 0) {
    return 0;
  }

  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function buildCoachReport(
  metrics: Array<
    MatchMetric & {
      athleteName: string;
    }
  >
): CoachReport {
  const avgDistance = average(metrics.map((row) => row.totalDistanceM));
  const avgIntensity = average(metrics.map((row) => row.distancePerMinM));
  const avgVelocity = average(metrics.map((row) => row.maxVelocityMps));

  const sortedByDistance = [...metrics].sort(
    (left, right) => right.totalDistanceM - left.totalDistanceM
  );
  const sortedByVelocity = [...metrics].sort(
    (left, right) => right.maxVelocityMps - left.maxVelocityMps
  );
  const sortedByMinutes = [...metrics]
    .filter((row) => row.minutesPlayed !== null && row.minutesPlayed !== undefined)
    .sort((left, right) => (left.minutesPlayed ?? 0) - (right.minutesPlayed ?? 0));

  return {
    cards: [
      {
        label: "Squad Avg Distance",
        value: `${avgDistance.toFixed(0)} m`,
        tone: "neutral",
        note: "Use this as a quick volume check against expected match load."
      },
      {
        label: "Squad Avg Intensity",
        value: `${avgIntensity.toFixed(1)} m/min`,
        tone: "good",
        note: "Useful as a game tempo signal."
      },
      {
        label: "Top Speed",
        value: `${avgVelocity.toFixed(2)} m/s avg`,
        tone: "neutral",
        note: "Track alongside return-to-play and high-speed readiness."
      }
    ],
    highlights: [
      sortedByDistance[0],
      sortedByVelocity[0]
    ]
      .filter(Boolean)
      .map((row, index) => ({
        athleteId: row.id,
        athleteName: row.athleteName,
        reason: index === 0 ? "Highest total distance in the match." : "Highest max velocity in the match.",
        metricLabel: index === 0 ? "Distance" : "Max Velocity",
        metricValue:
          index === 0
            ? `${row.totalDistanceM.toFixed(0)} m`
            : `${row.maxVelocityMps.toFixed(2)} m/s`
      })),
    watchlist: sortedByMinutes.slice(0, 3).map((row) => ({
      athleteId: row.id,
      athleteName: row.athleteName,
      reason: "Low minutes recorded. Review context before interpreting load.",
      metricLabel: "Minutes",
      metricValue: `${row.minutesPlayed ?? 0} min`
    }))
  };
}
