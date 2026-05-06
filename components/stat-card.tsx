export function StatCard({
  label,
  value,
  note
}: {
  label: string;
  value: string;
  note: string;
}) {
  return (
    <article className="rounded-2xl border border-line bg-panel/80 p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-white/45">
        {label}
      </p>
      <p className="mt-3 font-condensed text-4xl uppercase tracking-[0.04em] text-mint">
        {value}
      </p>
      <p className="mt-3 text-sm leading-6 text-white/65">{note}</p>
    </article>
  );
}
