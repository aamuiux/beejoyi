"use client";

import Link from "next/link";
import { useState } from "react";
import { JoinDialog, joinLabel } from "@/components/contests/join-dialog";
import { CheckIcon } from "@/components/icons";
import { cats, contests, num, statusOf, t, type Contest } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { PosterArt } from "./poster-art";

/**
 * Level 1: the door for first-timers. Deliberately not another card row: one indigo block
 * that makes the promise on the left and offers three easy starts on the right.
 */
export function FirstLevel({ skip }: { skip: string[] }) {
  const { tr, age } = useHome();
  const starters = contests.filter((c) => c.beginner && statusOf(c) === "open" && (!age || c.ages.includes(age)));
  // Prefer contests that aren't already in the row above, but never leave the block empty because of it
  const picks = [...starters.filter((c) => !skip.includes(c.id)), ...starters.filter((c) => skip.includes(c.id))].slice(0, 3);
  if (!picks.length) return null;
  const l = t.contests.level;

  return (
    <section
      aria-labelledby="level-title"
      className="mt-12 grid grid-cols-1 gap-8 rounded-[2rem] bg-indigo p-5 text-white sm:p-10 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12"
    >
      <div>
        <p className="inline-block -rotate-2 rounded-full bg-white px-4 py-1.5 font-semibold text-indigo-ink">{tr(l.badge)}</p>
        <h3 id="level-title" className="display mt-4 text-3xl font-bold text-balance sm:text-5xl">
          {tr(t.contests.beginner)}
        </h3>
        <p className="mt-3 max-w-md text-lg text-white/90">{tr(l.body)}</p>
        <ul className="mt-5 space-y-2.5">
          {l.points.map((p) => (
            <li key={p.en} className="flex items-center gap-3 font-medium">
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white text-indigo-ink">
                <CheckIcon className="size-3.5" />
              </span>
              {tr(p)}
            </li>
          ))}
        </ul>
        <Link href="/contests?level=1" className="mt-7 inline-flex min-h-12 items-center rounded-full border-2 border-white px-6 font-semibold hover:bg-white hover:text-indigo-ink">
          {tr(l.all)}
        </Link>
      </div>

      <ul className="space-y-3">
        {picks.map((c) => (
          <Starter key={c.id} c={c} />
        ))}
      </ul>
    </section>
  );
}

function Starter({ c }: { c: Contest }) {
  const { tr, lang } = useHome();
  const [open, setOpen] = useState(false);
  return (
    <li className="relative flex flex-wrap items-center gap-x-4 gap-y-3 rounded-3xl bg-white p-3 text-ink sm:flex-nowrap sm:pr-4">
      <div className="relative size-16 shrink-0 rounded-2xl sm:size-20" style={{ background: c.poster.bg }}>
        <div className="absolute inset-2">
          <PosterArt shape={c.poster.shape} ink={c.poster.ink} />
        </div>
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="line-clamp-2 font-display text-lg leading-snug font-semibold">
          <Link href={`/contests/${c.id}`} className="hover:text-indigo-ink hover:underline">
            {tr(c.title)}
          </Link>
        </h4>
        <p className="mt-0.5 text-sm text-ink-soft">
          {tr(cats.find((x) => x.key === c.cat)!.label)} · {num(c.daysLeft, lang)} {tr(t.contests.daysLeft)}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="min-h-12 w-full shrink-0 rounded-full bg-indigo-wash px-5 font-semibold text-indigo-ink hover:bg-indigo hover:text-white sm:w-auto"
      >
        {joinLabel(c, tr, lang)}
      </button>
      <JoinDialog c={c} open={open} onOpenChange={setOpen} />
    </li>
  );
}
