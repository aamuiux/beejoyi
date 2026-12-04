"use client";

import { Tabs } from "@base-ui/react/tabs";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { AgeChips, chipClass, FilterDrawer, SearchBox, SubjectChips } from "@/components/filter-bits";
import { LockIcon } from "@/components/icons";
import { ArtView, bgOf, Medal, WinnerCard } from "@/components/home/winner-card";
import { ages, cats, formats, num, places, showcaseEntries, showcasePage as p, t, type AgeKey, type CatKey, type Format, type Place } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { ShareButton } from "@/components/share-button";

type Entry = (typeof showcaseEntries)[number];

type Filters = {
  format: Format | "all";
  ages: AgeKey[];
  cat: CatKey;
  award: Place | "";
  q: string;
};

/** Only the types and awards that actually have work to show */
const FORMATS = (Object.keys(formats) as Format[]).filter((k) => showcaseEntries.some((e) => e.format === k));
const AWARDS = (Object.keys(places) as Place[]).filter((k) => showcaseEntries.some((e) => e.place === k));

/* ---------- URL <-> filters, the same way /contests does it ---------- */
function readFilters(sp: URLSearchParams): Filters {
  const format = sp.get("type") as Format;
  const cat = sp.get("cat") as CatKey;
  const award = sp.get("award") as Place;
  return {
    format: FORMATS.includes(format) ? format : "all",
    ages: (sp.get("age") ?? "").split(",").filter((a): a is AgeKey => ages.some((x) => x.key === a)),
    cat: cats.some((c) => c.key === cat) ? cat : "all",
    award: AWARDS.includes(award) ? award : "",
    q: sp.get("q") ?? "",
  };
}

function toQuery(f: Filters) {
  const p = new URLSearchParams();
  if (f.format !== "all") p.set("type", f.format);
  if (f.ages.length) p.set("age", f.ages.join(","));
  if (f.cat !== "all") p.set("cat", f.cat);
  if (f.award) p.set("award", f.award);
  if (f.q) p.set("q", f.q);
  return p.toString();
}

/** Search matches names, classes, contests and subjects, in either language */
function matches(e: Entry, query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return true;
  const cat = cats.find((x) => x.key === e.cat)!.label;
  const fmt = formats[e.format].label;
  return [e.name, e.cls, e.contest, cat, fmt].some((s) => s.bn.toLowerCase().includes(q) || s.en.toLowerCase().includes(q));
}

function apply(f: Filters) {
  return showcaseEntries.filter(
    (e) =>
      (f.format === "all" || e.format === f.format) &&
      (!f.ages.length || f.ages.includes(e.age)) &&
      (f.cat === "all" || e.cat === f.cat) &&
      (!f.award || e.place === f.award) &&
      matches(e, f.q),
  );
}

const NONE: Filters = { format: "all", ages: [], cat: "all", award: "", q: "" };

export function ShowcasePage() {
  const { tr, lang } = useHome();
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const f = useMemo(() => readFilters(new URLSearchParams(sp.toString())), [sp]);

  // Always build on the latest filters, so two quick changes don't overwrite each other.
  const latest = useRef(f);
  useEffect(() => {
    latest.current = f;
  }, [f]);
  const set = (patch: Partial<Filters>) => {
    latest.current = { ...latest.current, ...patch };
    const qs = toQuery(latest.current);
    router.replace(`${pathname}${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  // Search: type freely, URL updates after a short pause.
  const [q, setQ] = useState(f.q);
  useEffect(() => {
    const id = setTimeout(() => q !== f.q && set({ q }), 250);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);
  const clearAll = () => {
    setQ("");
    set(NONE);
  };

  const results = apply(f);
  const countLabel = `${num(results.length, lang)}${tr(p.count)}`;
  const drawerCount = f.ages.length + (f.cat !== "all" ? 1 : 0) + (f.award ? 1 : 0);

  const pills = [
    ...f.ages.map((a) => ({ key: a, label: ages.find((x) => x.key === a)!.label[lang], remove: () => set({ ages: f.ages.filter((x) => x !== a) }) })),
    ...(f.cat !== "all" ? [{ key: "cat", label: cats.find((x) => x.key === f.cat)!.label[lang], remove: () => set({ cat: "all" }) }] : []),
    ...(f.award ? [{ key: "award", label: places[f.award][lang], remove: () => set({ award: "" }) }] : []),
    ...(f.q
      ? [{ key: "q", label: `“${f.q}”`, remove: () => { setQ(""); set({ q: "" }); } }]
      : []),
  ];

  return (
    <main className="pb-20">
      <header className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <h1 className="display text-5xl font-bold sm:text-6xl">{tr(p.title)}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">{tr(p.sub)}</p>
        <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink-soft">
          <LockIcon className="size-4 text-leaf-ink" />
          {tr(p.consent)}
        </p>
        <SearchBox id="showcase-search" label={tr(p.searchPh)} value={q} onChange={setQ} />
      </header>

      {/* The monthly picks step aside while someone is searching, so the answer comes first */}
      {!f.q && <FeaturedSlider />}

      <Tabs.Root value={f.format} onValueChange={(v) => set({ format: v as Filters["format"] })}>
        {/* Sticky filter bar: type tabs, and everything else in the drawer */}
        <div className="sticky top-16 z-30 mt-10 border-b border-line bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-col px-4 sm:px-6 lg:flex-row lg:items-center lg:gap-6">
            <Tabs.List className="no-scrollbar relative flex min-w-0 gap-6 overflow-x-auto">
              {(["all", ...FORMATS] as const).map((k) => (
                <Tabs.Tab key={k} value={k} className="flex min-h-12 shrink-0 items-center gap-2 font-semibold text-ink-soft hover:text-ink data-[active]:text-ink">
                  {k === "all" ? tr(p.allFormats) : tr(formats[k].label)}
                  <span className="rounded-full bg-line px-2 text-xs font-bold text-ink-soft in-data-[active]:bg-ink in-data-[active]:text-white">
                    {num(apply({ ...f, format: k }).length, lang)}
                  </span>
                </Tabs.Tab>
              ))}
              <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-[3px] w-[var(--active-tab-width)] rounded-full bg-indigo transition-all" />
            </Tabs.List>
            <div className="flex border-t border-line py-2 lg:ml-auto lg:border-0">
              <FilterDrawer activeCount={drawerCount} countLabel={countLabel} onClear={() => set({ ages: [], cat: "all", award: "" })}>
                <fieldset>
                  <legend className="mb-3 font-semibold">{tr(t.list.age)}</legend>
                  <AgeChips value={f.ages} onChange={(v) => set({ ages: v })} />
                </fieldset>
                <fieldset>
                  <legend className="mb-3 font-semibold">{tr(t.list.subject)}</legend>
                  <SubjectChips value={f.cat} onChange={(cat) => set({ cat })} />
                </fieldset>
                <fieldset>
                  <legend className="mb-3 font-semibold">{tr(p.award)}</legend>
                  <ToggleGroup value={f.award ? [f.award] : []} onValueChange={(v) => set({ award: (v[0] as Place) ?? "" })} aria-label={tr(p.award)} className="flex flex-wrap gap-2">
                    {AWARDS.map((a) => (
                      <Toggle key={a} value={a} className={chipClass}>
                        {tr(places[a])}
                      </Toggle>
                    ))}
                  </ToggleGroup>
                </fieldset>
              </FilterDrawer>
            </div>
          </div>
        </div>

        {(["all", ...FORMATS] as const).map((k) => (
          <Tabs.Panel key={k} value={k}>
            {k === f.format && <Gallery results={results} countLabel={countLabel} pills={pills} onClear={clearAll} />}
          </Tabs.Panel>
        ))}
      </Tabs.Root>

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

/** Result count, active filters and the even grid of work (or a way out when nothing matches) */
function Gallery({
  results,
  countLabel,
  pills,
  onClear,
}: {
  results: Entry[];
  countLabel: string;
  pills: { key: string; label: string; remove: () => void }[];
  onClear: () => void;
}) {
  const { tr } = useHome();
  return (
    <section aria-labelledby="gallery-title" className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
      {/* The tabs already show the numbers; the count is only spoken, for screen readers */}
      <h2 id="gallery-title" className="sr-only" aria-live="polite">
        {countLabel}
      </h2>
      {pills.length > 0 && (
        <div className="flex flex-wrap items-center gap-2 pb-5">
          {pills.map((x) => (
            <button
              key={x.key}
              type="button"
              onClick={x.remove}
              aria-label={`${x.label}: ${tr(t.list.remove)}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-indigo-wash px-3.5 text-sm font-semibold text-indigo-ink hover:bg-indigo hover:text-white"
            >
              {x.label}
              <span aria-hidden>✕</span>
            </button>
          ))}
          <button type="button" onClick={onClear} className="min-h-11 px-2 text-sm font-semibold text-ink-soft underline underline-offset-4 hover:text-ink">
            {tr(t.list.clearAll)}
          </button>
        </div>
      )}

      {results.length ? (
        <ul className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
          {results.map((e) => (
            <li key={e.id}>
              <WinnerCard e={e} showScore share />
            </li>
          ))}
        </ul>
      ) : (
        <div className="rounded-3xl border-2 border-dashed border-line bg-white px-6 py-12 text-center">
          <p className="font-display text-2xl font-semibold">{tr(p.empty)}</p>
          <button type="button" onClick={onClear} className="mt-5 min-h-12 rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash">
            {tr(p.emptyBtn)}
          </button>
        </div>
      )}
    </section>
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
              <h3 className="display text-4xl font-bold">
                <Link href={`/showcase/${e.id}`} tabIndex={i === index ? 0 : -1} className="hover:text-indigo-ink hover:underline">
                  {tr(e.name)}
                </Link>
              </h3>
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
              <div className="mt-6 flex items-center gap-3">
              <Link
                href={`/showcase/${e.id}`}
                tabIndex={i === index ? 0 : -1}
                className="inline-flex min-h-12 items-center rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink"
              >
                {tr(p.see)}
              </Link>
                {i === index && <ShareButton compact path={`/showcase/${e.id}`} title={`${tr(e.name)} · ${tr(e.contest)}`} />}
              </div>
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
