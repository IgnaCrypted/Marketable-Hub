import Papa from "papaparse";
import { z } from "zod";
import {
  ColumnMapping,
  ImportPreviewRow,
  MetricKey
} from "@/lib/domain/types";
import { defaultCatapultMapping, mappingAliases } from "@/lib/domain/mapping";

export interface ParsedCsvResult {
  mapping: ColumnMapping;
  rows: ImportPreviewRow[];
  warnings: string[];
  detectedColumns: string[];
}

const rawCsvRowSchema = z.record(z.string(), z.string().nullable().optional());

function normalizeHeader(header: string) {
  return header.trim().toLowerCase().replace(/\s+/g, " ");
}

function findColumn(
  headers: string[],
  preferred?: string,
  aliases: string[] = []
) {
  const normalizedHeaders = new Map(headers.map((header) => [normalizeHeader(header), header]));
  const candidates = [preferred, ...aliases].filter(Boolean) as string[];

  for (const candidate of candidates) {
    const hit = normalizedHeaders.get(normalizeHeader(candidate));
    if (hit) {
      return hit;
    }
  }

  return undefined;
}

export function inferColumnMapping(headers: string[]): ColumnMapping {
  return {
    athleteName: findColumn(
      headers,
      defaultCatapultMapping.athleteName,
      mappingAliases.athleteName
    ) ?? defaultCatapultMapping.athleteName,
    athleteExternalId: findColumn(
      headers,
      defaultCatapultMapping.athleteExternalId,
      mappingAliases.athleteExternalId
    ),
    positionGroup: findColumn(
      headers,
      defaultCatapultMapping.positionGroup,
      mappingAliases.positionGroup
    ),
    activityName: findColumn(
      headers,
      defaultCatapultMapping.activityName,
      mappingAliases.activityName
    ),
    activityDate: findColumn(
      headers,
      defaultCatapultMapping.activityDate,
      mappingAliases.activityDate
    ),
    opponent: findColumn(headers, defaultCatapultMapping.opponent, mappingAliases.opponent),
    totalDistanceM: findColumn(
      headers,
      defaultCatapultMapping.totalDistanceM,
      mappingAliases.totalDistanceM
    ),
    distancePerMinM: findColumn(
      headers,
      defaultCatapultMapping.distancePerMinM,
      mappingAliases.distancePerMinM
    ),
    maxVelocityMps: findColumn(
      headers,
      defaultCatapultMapping.maxVelocityMps,
      mappingAliases.maxVelocityMps
    ),
    accelerationsCount: findColumn(
      headers,
      defaultCatapultMapping.accelerationsCount,
      mappingAliases.accelerationsCount
    ),
    decelerationsCount: findColumn(
      headers,
      defaultCatapultMapping.decelerationsCount,
      mappingAliases.decelerationsCount
    ),
    explosiveActionsCount: findColumn(
      headers,
      defaultCatapultMapping.explosiveActionsCount,
      mappingAliases.explosiveActionsCount
    ),
    minutesPlayed: findColumn(
      headers,
      defaultCatapultMapping.minutesPlayed,
      mappingAliases.minutesPlayed
    )
  };
}

function parseMetric(
  rawRow: Record<string, string | null | undefined>,
  columnName: string | undefined
) {
  if (!columnName) {
    return undefined;
  }

  const rawValue = rawRow[columnName];
  if (!rawValue) {
    return undefined;
  }

  const value = Number(rawValue.toString().replace(",", "."));
  return Number.isFinite(value) ? value : undefined;
}

export function parseCatapultCsv(csvText: string): ParsedCsvResult {
  const parsed = Papa.parse<Record<string, string>>(csvText, {
    header: true,
    skipEmptyLines: true
  });

  if (parsed.errors.length > 0) {
    throw new Error(parsed.errors.map((error) => error.message).join("; "));
  }

  const headers = parsed.meta.fields ?? [];
  const mapping = inferColumnMapping(headers);
  const warnings: string[] = [];

  const requiredMappingKeys: Array<keyof ColumnMapping> = [
    "athleteName",
    "totalDistanceM",
    "distancePerMinM",
    "maxVelocityMps"
  ];

  for (const key of requiredMappingKeys) {
    const columnName = mapping[key];
    if (!columnName || !headers.includes(columnName)) {
      warnings.push(`Missing expected column for ${key}.`);
    }
  }

  const rows = parsed.data
    .map((row) => rawCsvRowSchema.parse(row))
    .map((row) => buildPreviewRow(row, mapping))
    .filter((row) => row.athleteName.length > 0);

  return {
    mapping,
    rows,
    warnings,
    detectedColumns: headers
  };
}

function buildPreviewRow(
  rawRow: Record<string, string | null | undefined>,
  mapping: ColumnMapping
): ImportPreviewRow {
  const warnings: string[] = [];
  const metrics: Partial<Record<MetricKey, number>> = {
    total_distance_m: parseMetric(rawRow, mapping.totalDistanceM),
    distance_per_min_m: parseMetric(rawRow, mapping.distancePerMinM),
    max_velocity_mps: parseMetric(rawRow, mapping.maxVelocityMps),
    accelerations_count: parseMetric(rawRow, mapping.accelerationsCount),
    decelerations_count: parseMetric(rawRow, mapping.decelerationsCount),
    explosive_actions_count: parseMetric(rawRow, mapping.explosiveActionsCount),
    minutes_played: parseMetric(rawRow, mapping.minutesPlayed)
  };

  if (metrics.max_velocity_mps && metrics.max_velocity_mps > 15) {
    warnings.push("Max velocity looks like km/h instead of m/s.");
  }

  if (!metrics.total_distance_m) {
    warnings.push("Missing total distance.");
  }

  return {
    athleteName: rawRow[mapping.athleteName]?.trim() ?? "",
    positionGroup: mapping.positionGroup
      ? rawRow[mapping.positionGroup]?.trim() ?? undefined
      : undefined,
    metrics,
    warnings
  };
}
