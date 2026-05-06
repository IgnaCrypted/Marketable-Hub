# Performance Hub V2 Architecture

## Core Principle

Start with the real Saturday workflow:

1. Coach exports Catapult CSV
2. Coach uploads it into Performance Hub
3. App validates and normalizes the data
4. App generates coach and player outputs

## Layers

### 1. Ingestion

- Source of truth for MVP: Catapult CSV
- Future source: Catapult API
- Entry point: upload page and import preview parser

### 2. Mapping

- `lib/domain/mapping.ts` isolates Catapult column assumptions
- All raw export columns should map into one canonical internal schema

### 3. Normalization

- `lib/imports/normalize.ts` transforms parsed CSV rows into:
  - `activity`
  - `athletes`
  - `match_metrics`

### 4. Persistence

- Supabase tables in `supabase/schema.sql`
- Uploaded files go to storage
- Import rows persist to `raw_imports`
- Cleaned metric rows persist to `match_metrics`

### 5. Reporting

- `lib/reports/match-report.ts` builds coach-oriented summaries first
- Later add player and PDF-specific renderers

## MVP Boundaries

- One club
- One team
- Match reporting first
- No live sync
- No multi-sport generalization yet
