export type UserRole = "admin" | "coach" | "analyst" | "player";

export type ActivityType = "match" | "training" | "test";

export type Audience = "coach" | "player" | "staff";

export type MetricKey =
  | "total_distance_m"
  | "distance_per_min_m"
  | "max_velocity_mps"
  | "accelerations_count"
  | "decelerations_count"
  | "explosive_actions_count"
  | "minutes_played";

export interface Club {
  id: string;
  name: string;
  slug: string;
  sport: "rugby_union";
  timezone: string;
}

export interface Athlete {
  id: string;
  clubId: string;
  externalId?: string | null;
  fullName: string;
  shortName?: string | null;
  positionGroup?: string | null;
  squadLabel?: string | null;
  isActive: boolean;
}

export interface Activity {
  id: string;
  clubId: string;
  externalId?: string | null;
  name: string;
  activityType: ActivityType;
  opponent?: string | null;
  occurredAt: string;
  seasonLabel?: string | null;
  source: "catapult_csv" | "catapult_api" | "manual";
}

export interface RawImport {
  id: string;
  clubId: string;
  activityId?: string | null;
  source: "catapult_csv" | "catapult_api";
  fileName: string;
  status: "uploaded" | "parsed" | "failed";
  uploadedBy?: string | null;
  importHash: string;
  rowCount?: number | null;
  errorSummary?: string | null;
}

export interface MatchMetric {
  id: string;
  clubId: string;
  athleteId: string;
  activityId: string;
  rawImportId?: string | null;
  positionGroup?: string | null;
  totalDistanceM: number;
  distancePerMinM: number;
  maxVelocityMps: number;
  accelerationsCount: number;
  decelerationsCount: number;
  explosiveActionsCount: number;
  minutesPlayed?: number | null;
  rawTags?: Record<string, string | number | string[] | null>;
}

export interface BenchmarkSet {
  id: string;
  clubId: string;
  name: string;
  scope: "team" | "position" | "athlete";
  metricKey: MetricKey;
  comparator: "season_average" | "rolling_3" | "best";
  positionGroup?: string | null;
  athleteId?: string | null;
}

export interface ReportRun {
  id: string;
  clubId: string;
  activityId: string;
  audience: Audience;
  status: "draft" | "published";
  generatedAt: string;
  generatedBy?: string | null;
  payload: Record<string, unknown>;
}

export interface ImportPreviewRow {
  athleteName: string;
  positionGroup?: string;
  metrics: Partial<Record<MetricKey, number>>;
  warnings: string[];
}

export interface ColumnMapping {
  athleteName: string;
  athleteExternalId?: string;
  positionGroup?: string;
  activityName?: string;
  activityDate?: string;
  opponent?: string;
  totalDistanceM?: string;
  distancePerMinM?: string;
  maxVelocityMps?: string;
  accelerationsCount?: string;
  decelerationsCount?: string;
  explosiveActionsCount?: string;
  minutesPlayed?: string;
}
