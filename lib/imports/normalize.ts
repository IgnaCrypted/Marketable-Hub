import { ParsedCsvResult } from "@/lib/csv/parser";
import { Activity, Athlete, MatchMetric } from "@/lib/domain/types";

export interface NormalizedImportBundle {
  activity: Omit<Activity, "id">;
  athletes: Array<Omit<Athlete, "id">>;
  metrics: Array<Omit<MatchMetric, "id">>;
  warnings: string[];
}

interface NormalizeOptions {
  clubId: string;
  occurredAtFallback: string;
  activityNameFallback: string;
  opponentFallback?: string;
}

function slugifyName(name: string) {
  return name
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function normalizeParsedImport(
  parsed: ParsedCsvResult,
  options: NormalizeOptions
): NormalizedImportBundle {
  const warnings = [...parsed.warnings];
  const firstRow = parsed.rows[0];

  const activity: Omit<Activity, "id"> = {
    clubId: options.clubId,
    externalId: null,
    name: options.activityNameFallback,
    activityType: "match",
    opponent: options.opponentFallback ?? null,
    occurredAt: options.occurredAtFallback,
    seasonLabel: new Date(options.occurredAtFallback).getUTCFullYear().toString(),
    source: "catapult_csv"
  };

  const athletes = parsed.rows.map((row) => ({
    clubId: options.clubId,
    externalId: null,
    fullName: row.athleteName,
    shortName: row.athleteName.split(" ").slice(0, 2).join(" "),
    positionGroup: row.positionGroup ?? null,
    squadLabel: "First Team",
    isActive: true
  }));

  const metrics = parsed.rows.map((row) => {
    const athleteId = slugifyName(row.athleteName);
    const totalDistance = row.metrics.total_distance_m ?? 0;
    const distancePerMin = row.metrics.distance_per_min_m ?? 0;
    const maxVelocity = row.metrics.max_velocity_mps ?? 0;

    if (totalDistance === 0) {
      warnings.push(`${row.athleteName} is missing total distance and should be reviewed.`);
    }

    return {
      clubId: options.clubId,
      athleteId,
      activityId: "pending-activity-id",
      rawImportId: null,
      positionGroup: row.positionGroup ?? null,
      totalDistanceM: totalDistance,
      distancePerMinM: distancePerMin,
      maxVelocityMps: maxVelocity,
      accelerationsCount: row.metrics.accelerations_count ?? 0,
      decelerationsCount: row.metrics.decelerations_count ?? 0,
      explosiveActionsCount: row.metrics.explosive_actions_count ?? 0,
      minutesPlayed: row.metrics.minutes_played ?? null,
      rawTags: {
        sourceWarnings: row.warnings
      }
    };
  });

  if (!firstRow) {
    warnings.push("Import contained no athlete rows after parsing.");
  }

  return {
    activity,
    athletes,
    metrics,
    warnings
  };
}
