"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LockIcon } from "@/components/icons";
import { ArtView, bgOf, Medal, WinnerCard } from "@/components/home/winner-card";
import { cats, num, showcaseEntries, showcasePage as p, t, type CatKey } from "@/lib/content";
import { useHome } from "@/lib/home-state";

export function ShowcasePage() {
  const { tr, lang } = useHome();
  const [cat, setCat] = useState<CatKey>("all");
  // One bold idea: this month's first-place entries in a big slider; everything sits in an even gallery below.
  const rest = showcaseEntries.filter((e) => cat === "all" || e.cat === cat);
  const countFor = (k: CatKey) => showcaseEntries.filter((e) => k === "all" || e.cat === k).length;

  return (
    <main className="pb-20">
      <header className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <h1 className="display text-5xl font-bold sm:text-6xl">{tr(p.title)}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">{tr(p.sub)}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink-soft">
          <LockIcon className="size-4 text-leaf-ink" />
          {tr(p.consent)}
        </p>
      </header>

      <FeaturedSlider />

      {/* Gallery with a subject filter */}
      <section aria-labelledby="gallery-title" className="mx-auto mt-14 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2 id="gallery-title" className="font-display text-2xl font-semibold" aria-live="polite">
            {num(rest.length, lang)}
            {tr(p.count)}
          </h2>
        </div>
        <ToggleGroup
          value={[cat]}
          onValueChange={(v) => setCat((v[0] as CatKey) ?? "all")}
          aria-label={tr(t.list.subject)}
          className="mt-4 flex gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {cats.map((c) => (
            <Toggle
              key={c.key}
              value={c.key}
              className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-ink/40 data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
            >
              {tr(c.label)}
              <span className="text-xs opacity-60">{num(countFor(c.key), lang)}</span>
            </Toggle>
          ))}
        </ToggleGroup>

        {rest.length ? (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {rest.map((e) => (
              <li key={e.id}>
                <WinnerCard e={e} showScore />
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-6 rounded-3xl border-2 border-dashed border-line bg-white px-6 py-12 text-center">
            <p className="font-display text-2xl font-semibold">{tr(p.empty)}</p>
            <button
              type="button"
              onClick={() => setCat("all")}
              className="mt-5 min-h-12 rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash"
            >
              {tr(p.emptyBtn)}
            </button>
          </div>
        )}
      </section>

      {/* Turn admiration into action */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-indigo p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <h2 className="display text-3xl font-bold sm:text-4xl">{tr(p.ctaTitle)}</h2>
            <p className="mt-2 max-w-xl text-white/80">{tr(p.ctaSub)}</p>
          </div>
          <Link href="/contests" className="inline-flex min-h-13 shrink-0 items-center rounded-full bg-white px-7 text-lg font-semibold text-indigo-ink hover:bg-indigo-wash">
            {tr(t.hero.searchBtn)}
          </Link>
        </div>
      </section>
    </main>
  );
}

/**
 * This month's winners, one big slide at a time. Swipe on phones (scroll snap), arrows and dots
 * everywhere. It moves on by itself every 5 seconds, but pauses while you hover, focus or touch it,
 * has a pause button (WCAG 2.2.2), and stays still for people who prefer reduced motion.
 */
function FeaturedSlider() {
  const { tr, lang } = useHome();
  const slides = p.slides.map((id) => showcaseEntries.find((e) => e.id === id)!);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // the visitor's own choice
  const [held, setHeld] = useState(false); // hover, focus or touch inside the slider
  const [still, setStill] = useState(false); // prefers-reduced-motion

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const go = (i: number) => {
    const el = track.current;
    if (!el) return;
    const n = (i + slides.length) % slides.length;
    el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" });
  };

  // Keep the dots in step with swipes as well as button presses
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => setIndex(Math.round(el.scrollLeft / el.clientWidth));
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Auto-advance. The timer restarts after every change, so a manual move gets a full 5 seconds,
  // and it keeps ticking (without moving) while the tab is in the background.
  const playing = !paused && !held && !still;
  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      if (document.visibilityState === "visible") go(index + 1);
    }, 5000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, index]);

  const arrow = (dir: -1 | 1) => (
    <button
      type="button"
      onClick={() => go(index + dir)}
      aria-label={tr(dir < 0 ? p.prev : p.next)}
      className="grid size-12 place-items-center rounded-full bg-white text-ink shadow-[0_8px_20px_-8px_rgba(36,34,110,0.45)] ring-1 ring-line hover:bg-indigo-wash"
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <path d={dir < 0 ? "M15 6l-6 6 6 6" : "M9 6l6 6-6 6"} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </button>
  );

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="featured-title"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setHeld(false)}
      onTouchStart={() => setHeld(true)}
      onTouchEnd={() => setTimeout(() => setHeld(false), 3000)}
      className="mx-auto mt-10 max-w-7xl px-4 sm:px-6"
    >
      <div className="mb-4 flex items-end justify-between gap-4">
        <h2 id="featured-title" className="font-display text-2xl font-semibold text-indigo-ink">
          {tr(p.featured)}
        </h2>
        <div className="hidden gap-2 sm:flex">
          {arrow(-1)}
          {arrow(1)}
        </div>
      </div>

      <div
        ref={track}
        aria-live={playing ? "off" : "polite"}
        className="no-scrollbar flex snap-x snap-mandatory overflow-x-auto rounded-[2rem] bg-white shadow-[0_30px_60px_-36px_rgba(36,34,110,0.5)] ring-1 ring-line"
      >
        {slides.map((e, i) => (
          <div
            key={e.id}
            role="group"
            aria-roledescription="slide"
            aria-label={`${num(i + 1, lang)} / ${num(slides.length, lang)}`}
            aria-hidden={i !== index}
            className="grid w-full shrink-0 snap-center grid-cols-1 lg:grid-cols-[1.4fr_1fr]"
          >
            <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-[26rem]" style={{ background: bgOf(e.art) }}>
              <Medal place={e.place} className="absolute top-4 left-4 z-10" />
              <div className="absolute inset-0 px-10 pt-16 pb-8 sm:px-16">
                <ArtView art={e.art} />
              </div>
            </div>
            <div className="flex flex-col justify-center p-6 sm:p-10">
              <h3 className="display text-4xl font-bold">{tr(e.name)}</h3>
              <p className="text-ink-soft">
                {tr(e.cls)} · {tr(e.contest)}
              </p>
              <div className="mt-6 flex items-end gap-2">
                <span className="display text-6xl leading-none font-bold text-indigo-ink">{num(e.score, lang)}</span>
                <span className="pb-1 text-ink-soft">
                  /{num(100, lang)} {tr(p.score)}
                </span>
              </div>
              {p.notes[e.id] && (
                <figure className="mt-6 rounded-2xl bg-paper p-5">
                  <figcaption className="text-sm font-semibold text-ink-soft">{tr(p.judgeNote)}</figcaption>
                  <blockquote className="mt-1 text-lg">{tr(p.notes[e.id])}</blockquote>
                </figure>
              )}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <span className="sm:hidden">{arrow(-1)}</span>
        <div className="flex items-center">
          {slides.map((e, i) => (
            <button
              key={e.id}
              type="button"
              onClick={() => go(i)}
              aria-label={tr(p.goTo).replace("{n}", num(i + 1, lang))}
              aria-current={i === index ? "true" : undefined}
              className="grid size-11 place-items-center"
            >
              <span className={`block h-2.5 rounded-full transition-all ${i === index ? "w-8 bg-indigo" : "w-2.5 bg-line"}`} />
            </button>
          ))}
        </div>
        <span className="sm:hidden">{arrow(1)}</span>
        {!still && (
          <button
            type="button"
            onClick={() => setPaused((x) => !x)}
            aria-label={tr(paused ? p.play : p.pause)}
            className="grid size-11 place-items-center rounded-full text-ink-soft hover:bg-indigo-wash hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
              {paused ? <path d="M8 5v14l11-7z" fill="currentColor" /> : <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor" />}
            </svg>
          </button>
        )}
      </div>
    </section>
  );
}
