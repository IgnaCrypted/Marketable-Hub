import Link from "next/link";
import { primaryNavigation } from "@/lib/app-shell";

export function AppShell({
  title,
  eyebrow,
  children
}: {
  title: string;
  eyebrow: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex min-h-screen max-w-7xl flex-col px-4 pb-12 pt-6 sm:px-6 lg:px-8">
      <header className="mb-8 rounded-3xl border border-line bg-panel/70 p-5 shadow-glow backdrop-blur">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-mint/70">
              {eyebrow}
            </p>
            <h1 className="mt-3 font-condensed text-4xl uppercase tracking-[0.04em] text-white sm:text-5xl">
              {title}
            </h1>
            <p className="mt-3 max-w-2xl text-sm text-white/65">
              CSV-first performance reporting for one-club pilot workflows.
            </p>
          </div>
          <nav className="flex flex-wrap gap-2">
            {primaryNavigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full border border-line bg-panelAlt px-4 py-2 text-sm font-medium text-white/75 transition hover:border-mint/40 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>
      <main className="flex-1">{children}</main>
    </div>
  );
}
