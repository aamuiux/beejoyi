"use client";

import { Tabs } from "@base-ui/react/tabs";
import Link from "next/link";
import { useState } from "react";
import { ClockIcon, FormatIcon, TrophyIcon } from "@/components/icons";
import { PosterArt } from "@/components/home/poster-art";
import {
  activitiesPage as p,
  contests,
  detail,
  formats,
  myActivities,
  myCertificates,
  num,
  places,
  profilePage,
  type ActivityStatus,
} from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { AccountPage } from "./account-bits";

type Group = "ongoing" | "upcoming" | "completed";
const groupOf = (s: ActivityStatus): Group => (s === "upcoming" ? "upcoming" : s === "completed" ? "completed" : "ongoing");

/** Status colours: crimson only for a deadline that's close, honey only for results. */
const chip: Record<ActivityStatus, string> = {
  submit: "bg-indigo text-white",
  payment: "bg-indigo-wash text-indigo-ink",
  quiz: "bg-indigo-wash text-indigo-ink",
  submitted: "bg-leaf/15 text-leaf-ink",
  upcoming: "bg-paper text-ink-soft ring-1 ring-line",
  completed: "bg-paper text-ink-soft ring-1 ring-line",
};

export function ActivitiesPage() {
  const { tr, lang } = useHome();
  const [tab, setTab] = useState<Group>("ongoing");
  const urgent = myActivities.find((a) => a.status === "submit");
  const count = (g: Group) => myActivities.filter((a) => groupOf(a.status) === g).length;

  return (
    <AccountPage title={p.title} sub={p.sub}>
      {/* The one thing that needs doing first */}
      {urgent && <NextUp a={urgent} />}

      <Tabs.Root value={tab} onValueChange={(v) => setTab(v as Group)} className="mt-8">
        <Tabs.List className="relative flex gap-6 border-b border-line">
          {(["ongoing", "upcoming", "completed"] as const).map((g) => (
            <Tabs.Tab key={g} value={g} className="flex min-h-12 items-center gap-2 font-semibold text-ink-soft hover:text-ink data-[active]:text-ink">
              {tr(p.tabs[g])}
              <span className="rounded-full bg-line px-2 text-xs font-bold text-ink-soft in-data-[active]:bg-ink in-data-[active]:text-white">{num(count(g), lang)}</span>
            </Tabs.Tab>
          ))}
          <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-[3px] w-[var(--active-tab-width)] rounded-full bg-indigo transition-all" />
        </Tabs.List>
        {(["ongoing", "upcoming", "completed"] as const).map((g) => {
          const list = myActivities.filter((a) => groupOf(a.status) === g);
          return (
            <Tabs.Panel key={g} value={g} className="mt-5">
              {list.length ? (
                <ul className="space-y-3">
                  {list.map((a) => (
                    <li key={a.contest}>
                      <ActivityRow a={a} />
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-3xl border-2 border-dashed border-line px-6 py-12 text-center">
                  <p className="font-display text-xl font-semibold">{tr(p.empty[g])}</p>
                  <Link href="/contests" className="mt-4 inline-flex min-h-12 items-center rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink">
                    {tr(p.emptyBtn)}
                  </Link>
                </div>
              )}
            </Tabs.Panel>
          );
        })}
      </Tabs.Root>
    </AccountPage>
  );
}

function hrefFor(a: (typeof myActivities)[number]) {
  switch (a.status) {
    case "submit":
      return `/contests/${a.contest}/submit`;
    case "submitted":
      return "/me/submissions";
    case "completed":
      return "/me?tab=certificates";
    default:
      return `/contests/${a.contest}`;
  }
}

function Deadline({ days }: { days: number }) {
  const { tr, lang } = useHome();
  return (
    <span className={`inline-flex items-center gap-1 text-sm ${days <= 2 ? "font-semibold text-alert" : "text-ink-soft"}`}>
      <ClockIcon className="size-4" />
      {days <= 1 ? tr(p.lastDay) : `${num(days, lang)} ${tr(p.left)}`}
    </span>
  );
}

function NextUp({ a }: { a: (typeof myActivities)[number] }) {
  const { tr, lang } = useHome();
  const c = contests.find((x) => x.id === a.contest)!;
  return (
    <section aria-labelledby="next-up" className="grid grid-cols-1 overflow-hidden rounded-[2rem] bg-white ring-2 ring-indigo sm:grid-cols-[14rem_1fr]">
      <div className="relative aspect-[16/9] sm:aspect-auto sm:min-h-40" style={{ background: c.poster.bg }}>
        <div className="absolute inset-6">
          <PosterArt shape={c.poster.shape} ink={c.poster.ink} />
        </div>
      </div>
      <div className="p-5 sm:p-7">
        <p id="next-up" className="font-semibold text-indigo-ink">
          {tr(p.needs)}
        </p>
        <h2 className="display mt-1 text-2xl font-bold sm:text-3xl">{tr(c.title)}</h2>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          {c.round && (
            <span className="rounded-full bg-indigo px-2.5 py-0.5 text-sm font-semibold text-white">
              {tr(detail.roundOf).replace("{now}", num(c.round.now, lang)).replace("{of}", num(c.round.of, lang))}
            </span>
          )}
          <Deadline days={c.daysLeft} />
        </div>
        <p className="mt-3 text-ink-soft">{tr(p.next[a.status])}</p>
        <Link href={hrefFor(a)} className="mt-5 inline-flex min-h-13 items-center rounded-full bg-indigo px-7 text-lg font-semibold text-white hover:bg-indigo-ink">
          {tr(p.action[a.status])}
        </Link>
      </div>
    </section>
  );
}

function ActivityRow({ a }: { a: (typeof myActivities)[number] }) {
  const { tr, lang } = useHome();
  const c = contests.find((x) => x.id === a.contest)!;
  const cert = myCertificates.find((x) => x.contest === a.contest);
  let next = tr(p.next[a.status]);
  if (a.status === "payment") next = next.replace("{trx}", a.trx ?? "");
  if (a.status === "quiz") next = `${next} ${c.quizAt ? tr(c.quizAt) : ""}`;
  if (a.status === "upcoming") next = `${num(c.startsIn ?? 0, lang)} ${next}`;

  return (
    <article className="flex flex-col gap-4 rounded-3xl bg-white p-4 ring-1 ring-line sm:flex-row sm:items-center sm:p-5">
      <div className="relative hidden size-20 shrink-0 overflow-hidden rounded-2xl p-2 sm:block" style={{ background: c.poster.bg }}>
        <PosterArt shape={c.poster.shape} ink={c.poster.ink} />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${chip[a.status]}`}>{tr(p.status[a.status])}</span>
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-ink-soft">
            <FormatIcon format={c.format} className="size-3.5" />
            {tr(formats[c.format].label)}
          </span>
          {c.round && a.status !== "completed" && (
            <span className="text-xs font-semibold text-indigo-ink">
              {tr(detail.roundOf).replace("{now}", num(c.round.now, lang)).replace("{of}", num(c.round.of, lang))}
            </span>
          )}
        </div>
        <h3 className="mt-1.5 font-display text-lg leading-snug font-semibold">{tr(c.title)}</h3>
        <p className="text-sm text-ink-soft">{tr(c.org)}</p>
        {a.status === "completed" && cert ? (
          <p className="mt-2 flex flex-wrap items-center gap-2 text-sm">
            <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-bold ${a.result === "winner" ? "bg-honey text-ink" : "bg-indigo-wash text-indigo-ink"}`}>
              <TrophyIcon className="size-3.5" />
              {tr(profilePage.certs.results[a.result ?? "participant"])}
              {a.place && ` · ${tr(places[a.place])}`}
            </span>
            <span className="font-semibold">
              {num(cert.score, lang)}/{num(100, lang)}
            </span>
          </p>
        ) : (
          <p className="mt-2 text-sm text-ink/80">{next}</p>
        )}
      </div>
      <div className="flex shrink-0 flex-col items-stretch gap-2 sm:items-end">
        {a.status === "submit" && <Deadline days={c.daysLeft} />}
        <Link
          href={hrefFor(a)}
          className={`inline-flex min-h-11 items-center justify-center rounded-full px-5 font-semibold ${
            a.status === "submit" ? "bg-indigo text-white hover:bg-indigo-ink" : "border-2 border-indigo text-indigo-ink hover:bg-indigo-wash"
          }`}
        >
          {tr(p.action[a.status])}
        </Link>
      </div>
    </article>
  );
}
