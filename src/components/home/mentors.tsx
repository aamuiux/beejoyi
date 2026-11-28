"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { useEffect, useState } from "react";
import { mentors, mentorsSection as ms, num, testimonials, testimonialsSection as ts } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { FamilyArt, MentorPortrait } from "./people-art";

type Mentor = (typeof mentors)[number];

/* ---------- Judges & mentors ---------- */
export function MentorCard({ m }: { m: Mentor }) {
  const { tr } = useHome();
  return (
    <article className="flex h-full flex-col items-center rounded-3xl bg-white p-5 text-center shadow-[0_20px_40px_-30px_rgba(36,34,110,0.45)] ring-1 ring-line sm:p-6">
      <div className="size-28 overflow-hidden rounded-full ring-4 ring-indigo ring-offset-4 ring-offset-white sm:size-32">
        <MentorPortrait look={m.look} />
      </div>
      <h3 className="mt-5 font-display text-xl font-semibold">{tr(m.name)}</h3>
      <p className="mt-1 font-semibold text-indigo-ink">{tr(m.field)}</p>
      <p className="mt-2 text-sm text-ink-soft">{tr(m.edu)}</p>
      <p className="mt-2 line-clamp-2 text-xs text-ink-soft">{tr(m.roles)}</p>
      <div className="mt-auto w-full pt-5">
        <MentorDialog m={m} />
      </div>
    </article>
  );
}

function MentorDialog({ m }: { m: Mentor }) {
  const { tr, lang } = useHome();
  return (
    <Dialog.Root>
      <Dialog.Trigger className="min-h-12 w-full rounded-full border-2 border-line font-semibold text-indigo-ink hover:border-indigo hover:bg-indigo-wash">{tr(ms.view)}</Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/50 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 max-h-[90dvh] overflow-y-auto rounded-t-3xl bg-white p-6 transition-all data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[32rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-[ending-style]:translate-y-[-45%] sm:data-[ending-style]:opacity-0 sm:data-[starting-style]:translate-y-[-45%] sm:data-[starting-style]:opacity-0">
          <div className="flex items-center gap-4">
            <div className="size-20 shrink-0 overflow-hidden rounded-full ring-4 ring-indigo-wash">
              <MentorPortrait look={m.look} />
            </div>
            <div>
              <Dialog.Title className="font-display text-2xl font-semibold">{tr(m.name)}</Dialog.Title>
              <p className="font-semibold text-indigo-ink">{tr(m.field)}</p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-paper p-3">
              <dd className="display text-3xl font-bold">{num(m.judged, lang)}</dd>
              <dt className="text-sm text-ink-soft">{tr(ms.judged)}</dt>
            </div>
            <div className="rounded-2xl bg-paper p-3">
              <dd className="display text-3xl font-bold">{num(m.years, lang)}</dd>
              <dt className="text-sm text-ink-soft">{tr(ms.years)}</dt>
            </div>
          </dl>
          <Dialog.Description className="mt-5 text-lg">{tr(m.bio)}</Dialog.Description>
          <p className="mt-5 text-sm font-semibold text-ink-soft">{tr(ms.topics)}</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {m.topics.map((tp, i) => (
              <span key={i} className="rounded-full bg-indigo-wash px-3 py-1 text-sm font-semibold text-indigo-ink">
                {tr(tp)}
              </span>
            ))}
          </div>
          <p className="mt-5 text-sm text-ink-soft">
            {tr(m.edu)}
            <br />
            {tr(m.roles)}
          </p>
          <Dialog.Close className="mt-6 min-h-12 w-full rounded-full bg-indigo font-semibold text-white hover:bg-indigo-ink">{tr(ms.close)}</Dialog.Close>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function MentorsSection() {
  const { tr } = useHome();
  return (
    <section aria-labelledby="mentors-title" className="py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="mentors-title" className="display text-4xl font-bold sm:text-5xl">
            {tr(ms.title)}
          </h2>
          <p className="mt-3 text-lg text-ink-soft">{tr(ms.sub)}</p>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {mentors.slice(0, 4).map((m) => (
            <li key={m.id}>
              <MentorCard m={m} />
            </li>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Link href="/mentors" className="inline-flex min-h-14 items-center rounded-2xl bg-indigo px-8 text-lg font-semibold text-white shadow-[0_12px_24px_-12px_rgba(72,70,210,0.7)] hover:bg-indigo-ink">
            {tr(ms.all)}
          </Link>
        </div>
      </div>
    </section>
  );
}

/** All judges and mentors, filterable by what they judge. */
export function MentorsPage() {
  const { tr, lang } = useHome();
  const [field, setField] = useState("all");
  const fields = [...new Map(mentors.map((m) => [m.field.en, m.field])).values()];
  const list = mentors.filter((m) => field === "all" || m.field.en === field);
  return (
    <main className="mx-auto max-w-7xl px-4 pt-10 pb-20 sm:px-6 sm:pt-14">
      <h1 className="display text-5xl font-bold sm:text-6xl">{tr(ms.pageTitle)}</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">{tr(ms.pageSub)}</p>
      <div role="group" aria-label={tr(ms.topics)} className="no-scrollbar mt-8 flex gap-2 overflow-x-auto pb-1">
        {[{ key: "all", label: ms.all_ }, ...fields.map((f) => ({ key: f.en, label: f }))].map((f) => (
          <button
            key={f.key}
            type="button"
            aria-pressed={field === f.key}
            onClick={() => setField(f.key)}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-ink/40 aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white"
          >
            {tr(f.label)}
            <span className="text-xs opacity-60">{num(f.key === "all" ? mentors.length : mentors.filter((m) => m.field.en === f.key).length, lang)}</span>
          </button>
        ))}
      </div>
      <ul className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {list.map((m) => (
          <li key={m.id}>
            <MentorCard m={m} />
          </li>
        ))}
      </ul>
    </main>
  );
}

/* ---------- Why trust Beejoyi + parents' stories ---------- */
const whyIcon: Record<string, { bg: string; d: string }> = {
  fair: { bg: "bg-indigo", d: "M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6Zm9 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM4 4l16 16" },
  cert: { bg: "bg-honey", d: "M7 4h10v7a5 5 0 0 1-10 0V4Zm5 12v3m-4 2h8M4 5h3v3a3 3 0 0 1-3-3Zm16 0h-3v3a3 3 0 0 0 3-3Z" },
  safe: { bg: "bg-leaf-ink", d: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 9l2 2 4-4" },
  free: { bg: "bg-[#F28AA8]", d: "M4 12V5h7l9 9-7 7-9-9Zm4-3h.01" },
};

/**
 * An indigo panel says why parents can trust Beejoyi (four short reasons); a white card overlaps it
 * with one parent's story at a time. Arrows sit on the card's edges, dots underneath.
 */
export function TestimonialsSection() {
  const { tr, lang } = useHome();
  const [i, setI] = useState(0);
  const [held, setHeld] = useState(false);
  const [still, setStill] = useState(false);
  const n = testimonials.length;
  const go = (k: number) => setI(((k % n) + n) % n);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reading a media query after hydration
    setStill(mq.matches);
  }, []);
  // Moves on every 8 seconds, but never while someone is reading (hover or focus) or prefers no motion
  useEffect(() => {
    if (held || still) return;
    const id = setInterval(() => document.visibilityState === "visible" && setI((x) => (x + 1) % n), 8000);
    return () => clearInterval(id);
  }, [held, still, n]);

  const q = testimonials[i];

  const arrow = (dir: -1 | 1, extra = "") => (
    <button
      type="button"
      onClick={() => go(i + dir)}
      aria-label={tr(dir < 0 ? ts.prev : ts.next)}
      className={`grid size-14 place-items-center rounded-full bg-white text-indigo-ink shadow-[0_12px_28px_-10px_rgba(36,34,110,0.45)] ring-1 ring-line hover:bg-indigo-wash ${extra}`}
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <path d={dir < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  return (
    <section aria-labelledby="why-title" className="px-4 pb-16 sm:px-6 sm:pb-20">
      <div className="mx-auto max-w-7xl">
        {/* Why trust us */}
        <div className="grid gap-8 rounded-[2rem] bg-indigo px-6 pt-10 pb-40 text-white sm:px-12 sm:pt-14 sm:pb-44 lg:grid-cols-[1.1fr_1fr] lg:items-start">
          <div>
            <h2 id="why-title" className="display text-4xl font-bold sm:text-5xl">
              {tr(ts.whyTitle)}
            </h2>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-white/85">{tr(ts.whySub)}</p>
          </div>
          <ul className="grid grid-cols-2 gap-3 sm:gap-4">
            {ts.why.map((w) => (
              <li key={w.key} className="flex min-h-24 flex-col items-start gap-2 rounded-2xl bg-white/95 p-4 text-ink sm:min-h-28 sm:flex-row sm:items-center sm:gap-3 sm:p-5">
                <span className={`grid size-10 shrink-0 place-items-center rounded-xl text-white sm:size-12 sm:rounded-2xl ${whyIcon[w.key].bg}`}>
                  <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
                    <path d={whyIcon[w.key].d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="font-display text-base leading-snug font-semibold sm:text-lg">{tr(w.t)}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* One parent's story at a time, overlapping the panel */}
        <div
          aria-roledescription="carousel"
          aria-label={tr(ts.title)}
          className="relative mx-auto -mt-32 max-w-5xl sm:-mt-36 lg:px-10"
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocus={() => setHeld(true)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
        >
          {arrow(-1, "absolute top-1/2 left-0 z-10 hidden -translate-y-1/2 lg:grid")}
          {arrow(1, "absolute top-1/2 right-0 z-10 hidden -translate-y-1/2 lg:grid")}
          <figure
            key={i}
            className="grid animate-[fade-in_.4s_ease] items-center gap-6 rounded-3xl bg-white p-6 shadow-[0_30px_60px_-30px_rgba(36,34,110,0.45)] ring-1 ring-line motion-reduce:animate-none sm:p-10 md:grid-cols-[1.1fr_1fr] md:gap-10"
          >
            <div>
              <svg viewBox="0 0 56 40" className="h-10 w-14" aria-hidden>
                <path d="M2 4h20v16c0 10-6 16-15 18l-2-6c5-2 7-5 7-10H2V4Z" fill="#6563F1" />
                <path d="M32 4h20v16c0 10-6 16-15 18l-2-6c5-2 7-5 7-10h-10V4Z" fill="#E0457B" />
              </svg>
              <blockquote className="mt-5 text-xl leading-relaxed text-ink/90">“{tr(q.short)}”</blockquote>
              <figcaption className="mt-6">
                <p className="display text-xl font-bold">{tr(q.name)}</p>
                <p className="text-sm text-ink-soft">
                  {tr(q.rel)} · {tr(q.child)}
                </p>
              </figcaption>
            </div>
            <StoryThumb q={q} />
          </figure>
        </div>

        {/* Dots, with the arrows beside them on smaller screens */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <span className="lg:hidden">{arrow(-1, "size-11")}</span>
          <div className="flex items-center">
            {testimonials.map((_, k) => (
              <button
                key={k}
                type="button"
                onClick={() => go(k)}
                aria-label={tr(ts.goTo).replace("{n}", num(k + 1, lang))}
                aria-current={k === i ? "true" : undefined}
                className="grid size-11 place-items-center"
              >
                <span className={`block h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-indigo" : "w-2.5 bg-ink/20"}`} />
              </button>
            ))}
          </div>
          <span className="lg:hidden">{arrow(1, "size-11")}</span>
        </div>
        <p className="mt-1 text-center text-xs text-ink-soft">{tr(ts.sample)}</p>
      </div>
    </section>
  );
}

/** The story's cover: illustration, caption and a play button (the video itself comes later). */
function StoryThumb({ q }: { q: (typeof testimonials)[number] }) {
  const { tr } = useHome();
  return (
    <Dialog.Root>
      <Dialog.Trigger
        aria-label={`${tr(ts.watch)}: ${tr(q.story)}`}
        className="group relative block aspect-video w-full overflow-hidden rounded-2xl text-left outline-none focus-visible:ring-4 focus-visible:ring-indigo/40"
        style={{ background: q.tone.bg }}
      >
        {/* people on the right, play on the left, caption along the bottom: nothing covers a face */}
        <span className="absolute inset-y-0 right-0 w-[62%]">
          <FamilyArt tone={q.tone} label="" />
        </span>
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-night/85 via-night/40 to-transparent px-4 pt-8 pb-3">
          <span className="block max-w-[70%] font-display text-base leading-snug font-bold text-white sm:text-lg">{tr(q.story)}</span>
        </span>
        <span className="absolute top-[40%] left-[20%] grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-indigo text-white shadow-lg ring-4 ring-white/60 transition-transform group-hover:scale-110">
          <svg viewBox="0 0 24 24" className="ml-0.5 size-6" aria-hidden>
            <path d="M8 5v14l11-7z" fill="currentColor" />
          </svg>
        </span>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/60 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[min(34rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-3xl bg-white transition-all data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
          <div className="aspect-video" style={{ background: q.tone.bg }}>
            <FamilyArt tone={q.tone} label="" />
          </div>
          <div className="p-6">
            <Dialog.Title className="font-display text-xl font-semibold">{tr(q.story)}</Dialog.Title>
            <Dialog.Description className="mt-2 text-ink/85">“{tr(q.quote)}”</Dialog.Description>
            <p className="mt-3 text-sm font-semibold">
              {tr(q.name)} · {tr(q.rel)}
            </p>
            <p className="mt-3 text-sm text-ink-soft">{tr(ts.videoSoon)}</p>
            <Dialog.Close className="mt-5 min-h-12 w-full rounded-full bg-indigo font-semibold text-white hover:bg-indigo-ink">{tr(ts.close)}</Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
