"use client";

import Link from "next/link";
import { ContestCard } from "@/components/home/contest-card";
import { FormatIcon } from "@/components/icons";
import { brandsPage as p, contests, num, statusOf, type Format } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { Glyph, glyphs } from "./glyph";

/** Where each kind of entrant sits around the brand: percentages of the art box, and a pace for the bob. */
const orbit: { format: Format; x: number; y: number; bg: string; d: number }[] = [
  { format: "photo", x: 18, y: 18, bg: "bg-indigo", d: 3.2 },
  { format: "video", x: 82, y: 14, bg: "bg-leaf-ink", d: 3.8 },
  { format: "audio", x: 90, y: 68, bg: "bg-indigo-ink", d: 3.4 },
  { format: "quiz", x: 52, y: 88, bg: "bg-night", d: 4.1 },
  { format: "debate", x: 10, y: 72, bg: "bg-ink", d: 3.6 },
];

function ConnectArt() {
  const { tr } = useHome();
  return (
    <div role="img" aria-label={tr(p.artAlt)} className="relative mx-auto aspect-[4/3] w-full max-w-lg">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        {orbit.map((o) => (
          <line key={o.format} x1="50" y1="48" x2={o.x} y2={o.y} stroke="var(--color-indigo)" strokeWidth="2" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      <div className="absolute top-[48%] left-1/2 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] bg-white p-3 text-center font-display text-lg leading-tight font-bold text-indigo-ink shadow-[0_30px_60px_-30px_rgba(36,34,110,0.55)] sm:size-40 sm:text-2xl">
        {tr(p.yourBrand)}
      </div>
      {orbit.map((o) => (
        <span key={o.format} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${o.x}%`, top: `${o.y}%` }}>
          <span className={`bob grid size-14 place-items-center rounded-full text-white ring-4 ring-white sm:size-18 ${o.bg}`} style={{ "--d": `${o.d}s` } as React.CSSProperties}>
            <FormatIcon format={o.format} className="size-6 sm:size-8" />
          </span>
        </span>
      ))}
    </div>
  );
}

const H2 = "display text-4xl font-bold sm:text-5xl";

export function BrandsPage() {
  const { tr, lang } = useHome();
  const open = contests.filter((c) => statusOf(c) === "open").slice(0, 2);
  const ended = contests.filter((c) => statusOf(c) === "ended").slice(0, 2);

  return (
    <main>
      <section className="bg-indigo-wash">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div className="text-center lg:text-left">
            <h1 className="display text-5xl font-bold sm:text-7xl">
              {tr(p.title.before)} <span className="text-indigo-ink">{tr(p.title.accent)}</span>
              <span className="block">{tr(p.title.after)}</span>
            </h1>
            <p className="mx-auto mt-5 max-w-xl text-lg text-ink/80 lg:mx-0 sm:text-xl">{tr(p.sub)}</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row lg:justify-start">
              <Link href="/signup?as=org" className="inline-flex min-h-13 items-center justify-center rounded-full bg-indigo px-8 text-lg font-semibold text-white hover:bg-indigo-ink">
                {tr(p.launch)}
              </Link>
              <Link href="/contests" className="inline-flex min-h-13 items-center justify-center rounded-full border-2 border-indigo bg-white px-8 text-lg font-semibold text-indigo-ink hover:bg-indigo-wash">
                {tr(p.explore)}
              </Link>
            </div>
          </div>
          <ConnectArt />
        </div>
      </section>

      <section aria-labelledby="now-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="now-title" className={H2}>
              {tr(p.now.title)}
            </h2>
            <p className="mt-2 text-lg text-ink-soft">{tr(p.now.sub)}</p>
          </div>
          <Link href="/contests" className="inline-flex min-h-12 items-center rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash">
            {tr(p.now.all)}
          </Link>
        </div>
        <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[...open, ...ended].map((c) => (
            <li key={c.id}>
              <ContestCard c={c} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="engine-title" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
          <div className="rounded-[2rem] bg-indigo p-7 text-center text-white sm:p-10">
            <p className="text-lg text-white/85 line-through decoration-2">{tr(p.engine.from)}</p>
            <p className="font-display text-2xl font-semibold">{tr(p.engine.to)}</p>
            <p className="display mt-8 text-6xl font-bold sm:text-7xl">{tr(p.engine.stat)}</p>
            <p className="mt-1 text-white/85">{tr(p.engine.statLabel)}</p>
          </div>
          <div>
            <h2 id="engine-title" className={H2}>
              {tr(p.engine.title)}
            </h2>
            <p className="mt-4 text-lg text-ink/80">{tr(p.engine.body)}</p>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {p.engine.points.map((pt, i) => (
                <li key={i}>
                  <span className="grid size-12 place-items-center rounded-2xl bg-indigo-wash text-indigo-ink">
                    <Glyph d={[glyphs.shield, glyphs.growth][i]} />
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold">{tr(pt.t)}</h3>
                  <p className="mt-1 text-ink-soft">{tr(pt.d)}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* The problem, then the answer to it, in matching sets of three */}
      <section aria-labelledby="friction-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="friction-title" className={H2}>
            {tr(p.friction.title)}
          </h2>
          <p className="mt-3 text-lg text-ink-soft">{tr(p.friction.sub)}</p>
        </div>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {p.friction.items.map((f, i) => (
            <li key={i} className="rounded-3xl border-2 border-dashed border-ink/20 p-6 text-center sm:p-8">
              <span className="mx-auto grid size-14 place-items-center rounded-full bg-white text-ink-soft ring-1 ring-line">
                <Glyph d={[glyphs.noLink, glyphs.hourglass, glyphs.hidden][i]} className="size-7" />
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{tr(f.t)}</h3>
              <p className="mt-2 text-ink-soft">{tr(f.d)}</p>
            </li>
          ))}
        </ul>

        <h2 className={`${H2} mt-16 text-center sm:mt-20`}>{tr(p.solution.title)}</h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {p.solution.items.map((f, i) => (
            <li key={i} className="rounded-3xl bg-indigo-wash p-6 sm:p-8">
              <span className="grid size-14 place-items-center rounded-2xl bg-indigo text-white">
                <Glyph d={[glyphs.hub, glyphs.shield, glyphs.chart][i]} className="size-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">{tr(f.t)}</h3>
              <p className="mt-2 text-ink/80">{tr(f.d)}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="how-title" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 id="how-title" className={H2}>
              {tr(p.how.title)}
            </h2>
            <p className="mt-3 text-lg text-ink-soft">{tr(p.how.sub)}</p>
          </div>
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {p.how.sides.map((side, i) => (
              <div key={i} className={`rounded-[2rem] p-6 sm:p-8 ${i === 0 ? "bg-indigo-wash" : "bg-[#E3F2E9]"}`}>
                <h3 className={`font-display text-2xl font-semibold ${i === 0 ? "text-indigo-ink" : "text-leaf-ink"}`}>{tr(side.t)}</h3>
                <ol className="mt-6 space-y-6">
                  {side.steps.map((s, j) => (
                    <li key={j} className="flex gap-4">
                      <span className={`display grid size-11 shrink-0 place-items-center rounded-full font-bold text-white ${i === 0 ? "bg-indigo" : "bg-leaf-ink"}`}>{num(j + 1, lang)}</span>
                      <span>
                        <span className="block font-display text-lg font-semibold">{tr(s.t)}</span>
                        <span className="block text-ink/75">{tr(s.d)}</span>
                      </span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="value-title" className="bg-night py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 id="value-title" className={H2}>
              {tr(p.value.title)}
            </h2>
            <p className="mt-4 max-w-xl text-lg text-white/80">{tr(p.value.sub)}</p>
            <ul className="mt-8 space-y-6">
              {p.value.items.map((v, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10">
                    <Glyph d={[glyphs.chart, glyphs.bolt, glyphs.link][i]} />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold">{tr(v.t)}</span>
                    <span className="block text-white/75">{tr(v.d)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figure className="rounded-[2rem] bg-white p-8 text-center text-ink sm:p-10">
            <p className="display text-7xl font-bold text-indigo-ink sm:text-8xl">{num(p.value.stat, lang)}%</p>
            <figcaption className="mt-2 font-display text-xl font-semibold">{tr(p.value.statLabel)}</figcaption>
            <div className="mt-6 h-3 rounded-full bg-indigo-wash" aria-hidden>
              <div className="h-full rounded-full bg-indigo" style={{ width: `${p.value.stat}%` }} />
            </div>
            <p className="mt-3 text-sm text-ink-soft">{tr(p.value.statNote)}</p>
          </figure>
        </div>
      </section>

      <section aria-labelledby="brand-cta" className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="rounded-[2rem] bg-indigo-wash px-6 py-12 text-center sm:px-12 sm:py-16">
          <h2 id="brand-cta" className={H2}>
            {tr(p.cta.title)}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-lg text-ink/80">{tr(p.cta.sub)}</p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/signup?as=org" className="inline-flex min-h-13 items-center justify-center rounded-full bg-indigo px-8 text-lg font-semibold text-white hover:bg-indigo-ink">
              {tr(p.launch)}
            </Link>
            <Link href="/partners#form" className="inline-flex min-h-13 items-center justify-center rounded-full border-2 border-indigo bg-white px-8 text-lg font-semibold text-indigo-ink">
              {tr(p.cta.contact)}
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
