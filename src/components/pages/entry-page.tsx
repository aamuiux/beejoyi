"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { CalendarIcon, CheckIcon, ClockIcon, DocIcon, FormatIcon, HeartIcon, LayersIcon, ShareIcon, TagIcon, TeamIcon, TrophyIcon } from "@/components/icons";
import { ArtView, bgOf, Medal } from "@/components/home/winner-card";
import { cats, entryPage as p, formats, num, places, showcaseDetails, showcaseEntries, showcasePage, t, type L } from "@/lib/content";
import { useHome } from "@/lib/home-state";

type Entry = (typeof showcaseEntries)[number];

/** One piece of work on its own page: the work first, then who made it, then where it came from. */
export function EntryPage({ id }: { id: string }) {
  const { tr, lang } = useHome();
  const e = showcaseEntries.find((x) => x.id === id)!;
  const d = showcaseDetails[id];
  const subject = cats.find((c) => c.key === e.cat)!.label;
  const note = showcasePage.notes[id];
  // Same subject first, then the same type, so there is always somewhere to go next
  const related = showcaseEntries
    .filter((x) => x.id !== id)
    .sort((a, b) => Number(b.cat === e.cat) - Number(a.cat === e.cat) || Number(b.format === e.format) - Number(a.format === e.format))
    .slice(0, 6);

  const info: { Icon: (props: { className?: string }) => React.ReactNode; label: L; value: string }[] = [
    { Icon: TrophyIcon, label: p.contest, value: tr(e.contest) },
    { Icon: TagIcon, label: p.subject, value: tr(subject) },
    { Icon: TeamIcon, label: p.entry, value: d.fee ? `৳${num(d.fee, lang)}` : tr(t.contests.free) },
    { Icon: LayersIcon, label: p.round, value: tr(p.roundOf).replace("{now}", num(d.round, lang)).replace("{of}", num(d.rounds, lang)) },
    { Icon: DocIcon, label: p.type, value: tr(formats[e.format].label) },
    { Icon: CalendarIcon, label: p.start, value: tr(d.start) },
    { Icon: ClockIcon, label: p.end, value: tr(d.end) },
  ];

  return (
    <main className="pb-20">
      <header className="relative overflow-hidden bg-indigo-wash px-4 py-10 text-center sm:py-14">
        <span aria-hidden className="absolute -bottom-16 -left-10 size-44 rounded-full bg-[#DCDBFD]/60" />
        <span aria-hidden className="absolute -top-20 -right-12 size-60 rounded-full bg-[#DCDBFD]/70" />
        <div className="relative">
          <h1 className="display text-4xl font-bold sm:text-5xl">{tr(p.title)}</h1>
          <p className="mt-3 text-lg text-ink-soft">{tr(p.sub)}</p>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <Link href="/showcase" className="mt-4 inline-flex min-h-11 items-center gap-1 font-semibold text-indigo-ink hover:underline">
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
            <path d="M15 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {tr(p.back)}
        </Link>

        <div className="mt-2 grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-8">
          <article aria-labelledby="entry-title" className="overflow-hidden rounded-3xl border border-line bg-white">
            <div className="relative aspect-[4/3] sm:aspect-[16/9]" style={{ background: bgOf(e.art) }}>
              <div className="absolute inset-0 p-10 sm:p-14">
                <ArtView art={e.art} />
              </div>
              <Medal place={e.place} className="absolute top-4 left-4" />
              {(e.format === "video" || e.format === "audio") && (
                <p className="absolute inset-x-3 bottom-3 mx-auto flex w-fit items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-sm font-semibold shadow-sm">
                  <FormatIcon format={e.format} className="size-4" />
                  {tr(p.media[e.format])}
                </p>
              )}
            </div>

            <div className="p-5 sm:p-8">
              <h2 id="entry-title" className="display text-3xl font-bold sm:text-4xl">
                {tr(d.title)}
              </h2>
              <p className="mt-3 rounded-2xl bg-indigo-wash px-4 py-3 text-lg">{tr(d.about)}</p>

              <dl className="mt-3 grid gap-3 sm:grid-cols-3">
                {[
                  { label: p.type, value: tr(formats[e.format].label) },
                  { label: p.group, value: tr(e.cls) },
                  { label: p.award, value: tr(places[e.place]) },
                ].map((x) => (
                  <div key={x.label.en} className="rounded-2xl bg-indigo-wash px-4 py-3">
                    <dt className="text-sm text-ink-soft">{tr(x.label)}</dt>
                    <dd className="font-semibold">{x.value}</dd>
                  </div>
                ))}
              </dl>

              <div className="mt-6 flex flex-wrap items-center gap-x-10 gap-y-4">
                <div className="flex items-center gap-3">
                  <span aria-hidden className="grid size-12 place-items-center rounded-full bg-indigo text-lg font-bold text-white">
                    {tr(e.name).slice(0, 1)}
                  </span>
                  <div>
                    <p className="text-sm text-ink-soft">{tr(p.by)}</p>
                    <p className="font-display text-lg font-semibold">{tr(e.name)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <span className="grid size-12 place-items-center rounded-full bg-[#E3F2E9] text-leaf-ink">
                    <CalendarIcon className="size-5" />
                  </span>
                  <div>
                    <p className="text-sm text-ink-soft">{tr(p.date)}</p>
                    <p className="font-display text-lg font-semibold">{tr(d.sent)}</p>
                  </div>
                </div>
                <p className="rounded-2xl bg-paper px-4 py-2 font-display font-bold text-indigo-ink sm:ml-auto">
                  <span className="text-3xl">{num(e.score, lang)}</span>
                  <span className="text-sm font-semibold text-ink-soft">
                    /{num(100, lang)} {tr(showcasePage.score)}
                  </span>
                </p>
              </div>

              {note && (
                <figure className="mt-6 rounded-2xl border border-line p-5">
                  <figcaption className="text-sm font-semibold text-ink-soft">{tr(showcasePage.judgeNote)}</figcaption>
                  <blockquote className="mt-1 text-lg">{tr(note)}</blockquote>
                </figure>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-5">
                <Cheer likes={d.likes} />
                <ShareButton path={`/showcase/${id}`} title={tr(d.title)} />
              </div>
              <p className="mt-3 text-sm text-ink-soft">
                {tr(p.likeNote)} {tr(showcasePage.consent)}
              </p>
            </div>
          </article>

          <aside aria-labelledby="info-title" className="overflow-hidden rounded-3xl border border-line bg-white lg:sticky lg:top-20">
            <div className="flex items-center gap-3 border-b border-line bg-indigo-wash p-5">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo text-white">
                <TrophyIcon className="size-5" />
              </span>
              <h2 id="info-title" className="font-display text-xl font-semibold">
                {tr(p.info)}
              </h2>
            </div>
            <dl className="space-y-4 p-5">
              {info.map(({ Icon, label, value }) => (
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
        </div>

        <Related items={related} />
      </div>
    </main>
  );
}

/** A cheer is encouragement only; it is kept apart from the judges' score on purpose. */
function Cheer({ likes }: { likes: number }) {
  const { tr, lang } = useHome();
  const [mine, setMine] = useState(false);
  return (
    <button
      type="button"
      aria-pressed={mine}
      onClick={() => setMine((x) => !x)}
      className="inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-indigo px-5 font-semibold text-indigo-ink hover:bg-indigo-wash aria-pressed:bg-indigo-wash"
    >
      <HeartIcon className="size-5" filled={mine} />
      {tr(p.like)}
      <span className="tabular-nums">{num(likes + (mine ? 1 : 0), lang)}</span>
    </button>
  );
}

/** The phone's own share sheet where there is one (WhatsApp, Messenger); otherwise copy the link. */
function ShareButton({ path, title, compact = false }: { path: string; title: string; compact?: boolean }) {
  const { tr } = useHome();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* the visitor closed the share sheet, or copying isn't allowed */
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      aria-label={compact ? `${tr(p.share)}: ${title}` : undefined}
      className={
        compact
          ? "relative z-10 grid size-11 place-items-center rounded-full text-ink hover:bg-indigo-wash"
          : "inline-flex min-h-12 items-center gap-2 rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink"
      }
    >
      {copied && compact ? <CheckIcon className="size-5 text-leaf-ink" /> : <ShareIcon className="size-5" />}
      <span aria-live="polite" className={compact ? "sr-only" : ""}>
        {copied ? tr(p.copied) : compact ? "" : tr(p.share)}
      </span>
    </button>
  );
}

function Related({ items }: { items: Entry[] }) {
  const { tr } = useHome();
  const rail = useRef<HTMLUListElement>(null);
  const move = (dir: -1 | 1) => rail.current?.scrollBy({ left: dir * rail.current.clientWidth, behavior: "smooth" });
  return (
    <section aria-labelledby="related-title" className="mt-14">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h2 id="related-title" className="font-display text-2xl font-semibold">
          {tr(p.related)}
        </h2>
        <div className="hidden gap-2 sm:flex">
          {([-1, 1] as const).map((dir) => (
            <button
              key={dir}
              type="button"
              onClick={() => move(dir)}
              aria-label={tr(dir < 0 ? showcasePage.prev : showcasePage.next)}
              className="grid size-12 place-items-center rounded-full bg-white ring-1 ring-line hover:bg-indigo-wash"
            >
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                <path d={dir < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          ))}
        </div>
      </div>
      <ul ref={rail} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:scroll-px-0 sm:px-0">
        {items.map((e) => (
          <li key={e.id} className="w-[80%] shrink-0 snap-start sm:w-[calc((100%-1rem)/2)] lg:w-[calc((100%-2rem)/3)]">
            <RelatedCard e={e} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function RelatedCard({ e }: { e: Entry }) {
  const { tr, lang } = useHome();
  const d = showcaseDetails[e.id];
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white hover:border-indigo">
      <div className="relative aspect-[4/3]" style={{ background: bgOf(e.art) }}>
        <div className="absolute inset-8">
          <ArtView art={e.art} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <p className="truncate font-semibold">
            {tr(e.name)} <span className="font-normal text-ink-soft">· {tr(e.cls)}</span>
          </p>
          <p className="flex shrink-0 items-center gap-1 text-ink-soft">
            <CalendarIcon className="size-4" />
            {tr(d.sent)}
          </p>
        </div>
        <h3 className="mt-3 line-clamp-1 font-display text-xl font-semibold group-hover:text-indigo-ink">
          <Link href={`/showcase/${e.id}`} className="after:absolute after:inset-0">
            {tr(d.title)}
          </Link>
        </h3>
        <div className="mt-2 flex items-center justify-between">
          <p className="flex items-center gap-1.5 font-semibold text-indigo-ink">
            <HeartIcon className="size-5" filled />
            {num(d.likes, lang)}
          </p>
          <ShareButton path={`/showcase/${e.id}`} title={tr(d.title)} compact />
        </div>
      </div>
    </article>
  );
}
