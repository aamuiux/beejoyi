"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import Link from "next/link";
import { useState } from "react";
import { ClockIcon, FormatIcon } from "@/components/icons";
import { contests, formatGuides, formats, mySubmissions, num, submissionsPage as p, type SubStatus } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { AccountPage } from "./account-bits";

const chip: Record<SubStatus, string> = {
  review: "bg-indigo-wash text-indigo-ink",
  feedback: "bg-indigo text-white",
  scored: "bg-leaf/15 text-leaf-ink",
};

export function SubmissionsPage() {
  const { tr, lang } = useHome();
  const [filter, setFilter] = useState<"all" | SubStatus>("all");
  const list = mySubmissions.filter((s) => filter === "all" || s.status === filter);
  const keys: ("all" | SubStatus)[] = ["all", "feedback", "review", "scored"];
  return (
    <AccountPage title={p.title} sub={p.sub}>
      <ToggleGroup
        value={[filter]}
        onValueChange={(v) => setFilter((v[0] as "all" | SubStatus) ?? "all")}
        aria-label={tr(p.title)}
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
      >
        {keys.map((k) => (
          <Toggle
            key={k}
            value={k}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-ink/40 data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
          >
            {k === "all" ? tr(p.all) : tr(p.status[k])}
            <span className="text-xs opacity-60">{num(mySubmissions.filter((s) => k === "all" || s.status === k).length, lang)}</span>
          </Toggle>
        ))}
      </ToggleGroup>

      {list.length ? (
        <ul className="mt-5 space-y-3">
          {list.map((s) => (
            <li key={s.id}>
              <SubmissionRow s={s} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-3xl border-2 border-dashed border-line px-6 py-12 text-center font-display text-xl font-semibold">{tr(p.empty)}</div>
      )}
    </AccountPage>
  );
}

function SubmissionRow({ s }: { s: (typeof mySubmissions)[number] }) {
  const { tr, lang } = useHome();
  const c = contests.find((x) => x.id === s.contest)!;
  const multi = c.round && s.round && s.round < c.round.of;
  return (
    <article className="flex flex-col gap-4 rounded-3xl bg-white p-4 ring-1 ring-line sm:flex-row sm:items-center sm:p-5">
      <span className="grid size-14 shrink-0 place-items-center rounded-2xl" style={{ background: c.poster.bg, color: c.poster.ink }}>
        <FormatIcon format={c.format} className="size-6" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${chip[s.status]}`}>{tr(p.status[s.status])}</span>
          {s.round && (
            <span className="text-xs font-semibold text-indigo-ink">
              {tr(p.round)} {num(s.round, lang)}
            </span>
          )}
          <span className="text-xs text-ink-soft">{tr(formats[c.format].label)}</span>
        </div>
        <h3 className="mt-1.5 font-display text-lg leading-snug font-semibold">{tr(s.title)}</h3>
        <p className="text-sm text-ink-soft">{tr(c.title)}</p>
        <p className="mt-1 text-xs text-ink-soft">
          {tr(s.file)} · {tr(p.submittedOn)} {tr(s.date)}
        </p>
        {s.status === "review" && (
          <p className="mt-2 inline-flex items-center gap-1 text-sm text-ink/80">
            <ClockIcon className="size-4" />
            {tr(p.reviewNote)}
          </p>
        )}
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-2 sm:flex-col sm:items-end">
        {s.total !== undefined && (
          <span className="font-display leading-none font-bold text-indigo-ink">
            <span className="text-3xl">{num(s.total, lang)}</span>
            <span className="text-sm text-ink-soft">/{num(100, lang)}</span>
          </span>
        )}
        {s.status === "review" ? (
          <Link href={`/contests/${c.id}/submit`} className="inline-flex min-h-11 items-center rounded-full border-2 border-indigo px-5 font-semibold text-indigo-ink hover:bg-indigo-wash">
            {tr(p.replace)}
          </Link>
        ) : (
          <div className="flex flex-wrap gap-2">
            <Feedback s={s} />
            {s.status === "feedback" && multi && (
              <Link href={`/contests/${c.id}/submit`} className="inline-flex min-h-11 items-center rounded-full bg-indigo px-5 font-semibold text-white hover:bg-indigo-ink">
                {tr(p.nextRound)}
              </Link>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

/** The judges' 1–7 per criterion and the comment, in a sheet on phones and a dialog on desktop. */
function Feedback({ s }: { s: (typeof mySubmissions)[number] }) {
  const { tr, lang } = useHome();
  const c = contests.find((x) => x.id === s.contest)!;
  const rubric = formatGuides[c.format].rubric;
  return (
    <Dialog.Root>
      <Dialog.Trigger className={`inline-flex min-h-11 items-center rounded-full px-5 font-semibold ${s.status === "feedback" ? "border-2 border-indigo text-indigo-ink hover:bg-indigo-wash" : "border border-line hover:border-ink/40"}`}>
        {tr(p.viewFeedback)}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/50 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 max-h-[90dvh] overflow-y-auto rounded-t-3xl bg-white p-6 transition-all data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[30rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-[ending-style]:translate-y-[-45%] sm:data-[ending-style]:opacity-0 sm:data-[starting-style]:translate-y-[-45%] sm:data-[starting-style]:opacity-0">
          <Dialog.Title className="font-display text-2xl font-semibold">{tr(s.title)}</Dialog.Title>
          <Dialog.Description className="text-ink-soft">{tr(c.title)}</Dialog.Description>
          <ul className="mt-5 space-y-4">
            {rubric.map((r, i) => {
              const v = s.scores?.[i] ?? 0;
              return (
                <li key={i}>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-semibold">{tr(r.name)}</span>
                    <span className="font-display font-bold text-indigo-ink">
                      {num(v, lang)}/{num(7, lang)}
                    </span>
                  </div>
                  <div className="mt-1.5 grid grid-cols-7 gap-1" aria-hidden>
                    {Array.from({ length: 7 }, (_, n) => (
                      <span key={n} className={`h-2 rounded-full ${n < v ? "bg-indigo" : "bg-indigo-wash"}`} />
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
          {s.total !== undefined && (
            <p className="mt-5 flex items-baseline justify-between rounded-2xl bg-paper p-4">
              <span className="font-semibold">{tr(p.total)}</span>
              <span className="display text-3xl font-bold text-indigo-ink">
                {num(s.total, lang)}/{num(100, lang)}
              </span>
            </p>
          )}
          {s.comment && (
            <figure className="mt-5 rounded-2xl bg-indigo-wash p-4">
              <figcaption className="text-sm font-semibold text-indigo-ink">{tr(p.judge)}</figcaption>
              <blockquote className="mt-1">{tr(s.comment)}</blockquote>
            </figure>
          )}
          <Dialog.Close className="mt-6 min-h-12 w-full rounded-full bg-indigo font-semibold text-white hover:bg-indigo-ink">{tr(p.close)}</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
