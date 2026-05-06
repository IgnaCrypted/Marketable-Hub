"use client";

import { useState, useTransition } from "react";
import { parseCatapultCsv, ParsedCsvResult } from "@/lib/csv/parser";

export function UploadPanel() {
  const [preview, setPreview] = useState<ParsedCsvResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function onFileChange(file: File | null) {
    if (!file) {
      setPreview(null);
      setError(null);
      return;
    }

    startTransition(async () => {
      try {
        const csvText = await file.text();
        const result = parseCatapultCsv(csvText);
        setPreview(result);
        setError(null);
      } catch (caughtError) {
        setPreview(null);
        setError(
          caughtError instanceof Error ? caughtError.message : "Unknown parsing error."
        );
      }
    });
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
      <article className="rounded-3xl border border-line bg-panel/80 p-6">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-mint/70">
          Ingestion
        </p>
        <h2 className="mt-3 font-condensed text-3xl uppercase tracking-[0.04em] text-white">
          Upload Catapult Match CSV
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">
          This MVP starts from the exact Saturday workflow: manual CSV export, import
          preview, validation, and normalized reporting.
        </p>
        <label className="mt-6 flex cursor-pointer flex-col rounded-2xl border border-dashed border-mint/40 bg-ink/40 p-6 transition hover:border-mint/65">
          <span className="font-medium text-white">Choose a CSV export</span>
          <span className="mt-2 text-sm text-white/55">
            We will infer columns, flag unit issues, and show a preview before storing.
          </span>
          <input
            type="file"
            accept=".csv,text/csv"
            className="sr-only"
            onChange={(event) => onFileChange(event.target.files?.[0] ?? null)}
          />
        </label>
        {isPending ? (
          <p className="mt-4 text-sm text-mint">Parsing CSV...</p>
        ) : null}
        {error ? (
          <p className="mt-4 rounded-xl border border-coral/40 bg-coral/10 px-4 py-3 text-sm text-coral">
            {error}
          </p>
        ) : null}
      </article>

      <article className="rounded-3xl border border-line bg-panel/80 p-6">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-sand/80">
          Preview
        </p>
        <h2 className="mt-3 font-condensed text-3xl uppercase tracking-[0.04em] text-white">
          Import Review
        </h2>
        {!preview ? (
          <p className="mt-4 text-sm leading-6 text-white/60">
            No file loaded yet. Once a CSV is uploaded, show column detection, warnings,
            and the first athlete rows here.
          </p>
        ) : (
          <div className="mt-4 space-y-4">
            <div>
              <p className="text-sm text-white/60">
                Detected columns: {preview.detectedColumns.length}
              </p>
              <p className="mt-2 text-xs text-white/45">
                {preview.detectedColumns.join(" · ")}
              </p>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Warnings</p>
              <ul className="mt-2 space-y-2 text-sm text-white/65">
                {(preview.warnings.length > 0
                  ? preview.warnings
                  : ["No global import warnings detected."]).map((warning) => (
                  <li key={warning} className="rounded-xl border border-line bg-ink/30 px-3 py-2">
                    {warning}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-sm font-medium text-white">Sample rows</p>
              <div className="mt-2 space-y-3">
                {preview.rows.slice(0, 4).map((row) => (
                  <div
                    key={`${row.athleteName}-${row.positionGroup ?? "na"}`}
                    className="rounded-2xl border border-line bg-ink/40 p-4"
                  >
                    <div className="flex items-center justify-between gap-4">
                      <div>
                        <p className="font-medium text-white">{row.athleteName}</p>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/45">
                          {row.positionGroup ?? "Position unknown"}
                        </p>
                      </div>
                      <p className="font-mono text-xs text-mint">
                        {row.metrics.total_distance_m?.toFixed(0) ?? "?"} m
                      </p>
                    </div>
                    {row.warnings.length > 0 ? (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {row.warnings.map((warning) => (
                          <span
                            key={warning}
                            className="rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-xs text-coral"
                          >
                            {warning}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
