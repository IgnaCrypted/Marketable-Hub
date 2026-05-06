# Performance Hub V2

Performance Hub V2 is a CSV-first rugby performance reporting app built around one real weekly pain point:
the Saturday Catapult export to coach/player report workflow.

## MVP Goal

Upload a Catapult CSV, normalize the metrics into a canonical schema, and generate fast coach-ready outputs.

## Current Scope

- Next.js app shell
- Catapult CSV parsing foundation
- Canonical domain model
- Supabase schema
- Coach report engine skeleton
- Upload preview experience

## Next Build Steps

1. Persist uploaded imports to Supabase Storage and `raw_imports`
2. Create activity and athlete upsert flows
3. Save normalized `match_metrics`
4. Build match overview and player report pages from stored data
5. Add Playwright PDF generation for report packs

## Architecture Rules

- CSV-first, API-ready
- One-club pilot before multi-tenant ambitions
- Internal schema must stay decoupled from Catapult column names
- Coach workflow first, player workflow second
