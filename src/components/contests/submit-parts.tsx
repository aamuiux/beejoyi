"use client";

/** Pieces shared by the upload form and the quiz: numbered step, tick box and the learning card. */

import { Checkbox } from "@base-ui/react/checkbox";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import Link from "next/link";
import { useState } from "react";
import { BookIcon, HeadphonesIcon, PlayIcon } from "@/components/icons";
import { num, submit as s } from "@/lib/content";
import { useHome } from "@/lib/home-state";

export function Step({
  n,
  title,
  done,
  locked,
  children,
}: {
  n: number;
  title: string;
  done?: boolean;
  locked?: boolean;
  children: React.ReactNode;
}) {
  const { lang } = useHome();
  return (
    <section
      className={`rounded-3xl border p-5 sm:p-7 ${locked ? "border-dashed border-line bg-white/60" : "border-line bg-white"}`}
    >
      <h2
        className={`mb-4 flex items-center gap-3 font-display text-2xl font-semibold ${locked ? "text-ink-soft" : ""}`}
      >
        <span
          className={`grid size-9 shrink-0 place-items-center rounded-full text-lg ${
            done ? "bg-leaf-ink text-white" : locked ? "border-2 border-line" : "bg-indigo text-white"
          }`}
        >
          {done ? "✓" : num(n, lang)}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Check({
  checked,
  onChange,
  required,
  children,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="flex cursor-pointer gap-3">
      <Checkbox.Root
        checked={checked}
        onCheckedChange={onChange}
        aria-required={required}
        className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-lg border-2 border-ink/25 bg-white data-[checked]:border-indigo data-[checked]:bg-indigo"
      >
        <Checkbox.Indicator className="text-white">
          <svg viewBox="0 0 20 20" className="size-4" aria-hidden>
            <path
              d="M4 10l4 4 8-8"
              stroke="currentColor"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </Checkbox.Indicator>
      </Checkbox.Root>
      <span className="leading-relaxed">{children}</span>
    </label>
  );
}

/** The 3-minute learning card. Text is always there; video and audio are light, optional extras. */
export function LearnCard({
  points,
  learned,
  onDone,
}: {
  points: string[];
  learned: boolean;
  onDone: () => void;
}) {
  const { tr, lang } = useHome();
  const [mode, setMode] = useState<"read" | "watch" | "listen">("read");
  const [open, setOpen] = useState(false);

  if (learned && !open) {
    return (
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-semibold text-leaf-ink">✓ {tr(s.learn.doneState)}</p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="min-h-11 rounded-full border border-line px-4 font-semibold hover:border-ink/40"
        >
          {tr(s.learn.again)}
        </button>
      </div>
    );
  }

  const modes = [
    { k: "read" as const, label: tr(s.learn.read), icon: <BookIcon className="size-4" /> },
    { k: "watch" as const, label: tr(s.learn.watch), size: tr(s.learn.watchSize), icon: <PlayIcon className="size-4" /> },
    { k: "listen" as const, label: tr(s.learn.listen), size: tr(s.learn.listenSize), icon: <HeadphonesIcon className="size-4" /> },
  ];

  return (
    <div>
      <p className="text-ink-soft">{tr(s.learn.sub)}</p>
      <ToggleGroup
        value={[mode]}
        onValueChange={(v) => v[0] && setMode(v[0] as typeof mode)}
        className="mt-4 flex flex-wrap gap-2"
      >
        {modes.map((m) => (
          <Toggle
            key={m.k}
            value={m.k}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line px-4 font-semibold text-ink-soft data-[pressed]:border-indigo data-[pressed]:bg-indigo-wash data-[pressed]:text-indigo-ink"
          >
            {m.icon}
            {m.label}
            {m.size && <span className="text-xs font-normal">· {m.size}</span>}
          </Toggle>
        ))}
      </ToggleGroup>

      {mode === "watch" && (
        <div className="mt-4 grid aspect-video max-w-lg place-items-center rounded-2xl bg-navy text-white">
          <span className="grid size-14 place-items-center rounded-full bg-white/15">
            <PlayIcon className="size-6" />
          </span>
        </div>
      )}
      {mode === "listen" && (
        <div className="mt-4 flex max-w-lg items-center gap-3 rounded-2xl bg-indigo-wash p-3 text-indigo-ink">
          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-indigo text-white">
            <PlayIcon className="size-4" />
          </span>
          <span aria-hidden className="flex h-8 flex-1 items-center gap-0.5">
            {[3, 6, 9, 5, 8, 4, 7, 10, 6, 3, 8, 5, 9, 4, 6, 3, 7, 5].map((h, i) => (
              <span key={i} className="w-1 flex-1 rounded-full bg-indigo/50" style={{ height: `${h * 10}%` }} />
            ))}
          </span>
          <span className="text-sm tabular-nums">{num("3:00", lang)}</span>
        </div>
      )}
      {mode !== "read" && <p className="mt-2 text-xs text-ink-soft">{tr(s.learn.mediaNote)}</p>}

      <ol className="mt-5 space-y-3">
        {points.map((pt, i) => (
          <li key={i} className="flex gap-3">
            <span className="grid size-7 shrink-0 place-items-center rounded-full bg-honey-wash font-semibold text-honey-ink">
              {num(i + 1, lang)}
            </span>
            <span className="pt-0.5">{pt}</span>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            onDone();
          }}
          className="min-h-12 rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink"
        >
          {tr(s.learn.done)}
        </button>
        <Link
          href="/contests?status=ended"
          className="min-h-11 content-center font-semibold text-indigo-ink underline underline-offset-4"
        >
          {tr(s.learn.examples)}
        </Link>
      </div>
    </div>
  );
}
