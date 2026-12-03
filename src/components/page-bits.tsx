"use client";

import { TrophyIcon } from "@/components/icons";
import type { L } from "@/lib/content";
import { useHome } from "@/lib/home-state";

/** Lavender title band used by the entry details page and the submission form. */
export function PageBand({ title, sub }: { title: string; sub: string }) {
  return (
    <header className="relative overflow-hidden bg-indigo-wash px-4 py-10 text-center sm:py-14">
      <span aria-hidden className="absolute -bottom-16 -left-10 size-44 rounded-full bg-[#DCDBFD]/60" />
      <span aria-hidden className="absolute -top-20 -right-12 size-60 rounded-full bg-[#DCDBFD]/70" />
      <div className="relative">
        <h1 className="display text-4xl font-bold sm:text-5xl">{title}</h1>
        <p className="mt-3 text-lg text-ink-soft">{sub}</p>
      </div>
    </header>
  );
}

export type InfoRow = { Icon: (props: { className?: string }) => React.ReactNode; label: L; value: string };

/** "Contest and round info" side card. */
export function InfoCard({ title, rows }: { title: string; rows: InfoRow[] }) {
  const { tr } = useHome();
  return (
    <aside aria-labelledby="info-title" className="overflow-hidden rounded-3xl border border-line bg-white lg:sticky lg:top-20">
      <div className="flex items-center gap-3 border-b border-line bg-indigo-wash p-5">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo text-white">
          <TrophyIcon className="size-5" />
        </span>
        <h2 id="info-title" className="font-display text-xl font-semibold">
          {title}
        </h2>
      </div>
      <dl className="space-y-4 p-5">
        {rows.map(({ Icon, label, value }) => (
          <div key={label.en} className="flex items-start gap-3">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-wash text-indigo-ink">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <dt className="text-sm text-ink-soft">{tr(label)}</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          </div>
        ))}
      </dl>
    </aside>
  );
}
