"use client";

import { Tabs } from "@base-ui/react/tabs";
import Link from "next/link";
import { FaqList } from "@/components/home/sections";
import { CheckIcon, TrophyIcon } from "@/components/icons";
import { educationPage as p, num } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { Glyph, glyphs } from "./glyph";

const H2 = "display text-4xl font-bold sm:text-5xl";
const primary = "inline-flex min-h-13 items-center justify-center rounded-full bg-indigo px-8 text-lg font-semibold text-white hover:bg-indigo-ink";
const peopleIcons = [glyphs.school, glyphs.teacher, glyphs.star, glyphs.family];
const scaleIcons = [glyphs.bolt, glyphs.star, glyphs.chart, glyphs.shield];

function Tick() {
  return (
    <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-leaf-ink text-white">
      <CheckIcon className="size-3.5" />
    </span>
  );
}

/** A picture of what a school gets: live bars and the badges students collect. Sample figures. */
function Dashboard() {
  const { tr, lang } = useHome();
  const b = p.why.board;
  return (
    <figure className="rounded-[2rem] bg-night p-4 sm:p-6">
      <div className="rounded-[1.5rem] bg-white p-5 sm:p-7">
        <figcaption>
          <p className="font-display text-xl font-semibold">{tr(b.name)}</p>
          <p className="text-sm text-ink-soft">{tr(b.sub)}</p>
        </figcaption>
        <ul className="mt-6 space-y-5">
          {b.bars.map((bar, i) => (
            <li key={i}>
              <p className="flex justify-between gap-3 font-medium">
                <span>{tr(bar.l)}</span>
                <span className="tabular-nums">{num(bar.v, lang)}%</span>
              </p>
              <div className="mt-1.5 h-3 rounded-full bg-indigo-wash" aria-hidden>
                <div className="h-full rounded-full bg-indigo" style={{ width: `${bar.v}%` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-2">
        {b.chips.map((chip, i) => (
          <li key={i} className="flex items-center gap-1.5 rounded-full bg-honey px-3 py-1.5 text-sm font-semibold text-ink">
            {i === 0 ? <TrophyIcon className="size-4" /> : <Glyph d={i === 1 ? glyphs.star : glyphs.shield} className="size-4" />}
            {tr(chip)}
          </li>
        ))}
      </ul>
    </figure>
  );
}

export function EducationPage() {
  const { tr, lang } = useHome();

  return (
    <main>
      <section className="bg-[#E3F2E9]">
        <div className="mx-auto max-w-4xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <h1 className="display text-4xl font-bold sm:text-6xl">
            {tr(p.title.before)} <span className="text-leaf-ink">{tr(p.title.accent)}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink/80 sm:text-xl">{tr(p.sub)}</p>
          <Link href="/signup?as=org" className={`${primary} mt-8 w-full sm:w-auto`}>
            {tr(p.start)}
          </Link>
          <ul className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-2 font-medium">
            {p.assurances.map((a, i) => (
              <li key={i} className="flex gap-2">
                <Tick />
                {tr(a)}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="what-title" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="what-title" className={H2}>
            {tr(p.what.title)}
          </h2>
          <div className="space-y-4 text-lg text-ink/80">
            {p.what.body.map((line, i) => (
              <p key={i}>{tr(line)}</p>
            ))}
            <a href="#why" className="inline-flex min-h-12 items-center font-semibold text-indigo-ink underline underline-offset-4">
              {tr(p.what.more)}
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="people-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 id="people-title" className={H2}>
            {tr(p.people.title)}
          </h2>
          <p className="mt-3 text-lg text-ink-soft">{tr(p.people.sub)}</p>
        </div>
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {p.people.items.map((person, i) => (
            <li key={i} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-line">
              <span className="grid size-14 place-items-center rounded-2xl bg-indigo-wash text-indigo-ink">
                <Glyph d={peopleIcons[i]} className="size-7" />
              </span>
              <h3 className="mt-5 font-display text-2xl font-semibold">{tr(person.t)}</h3>
              <p className="mt-2 mb-5 text-ink-soft">{tr(person.d)}</p>
              <Link href={person.href} className="mt-auto inline-flex min-h-12 items-center justify-center rounded-full border-2 border-indigo px-5 font-semibold text-indigo-ink hover:bg-indigo-wash">
                {tr(person.cta)}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="why" aria-labelledby="why-title" className="scroll-mt-20 bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <h2 id="why-title" className={H2}>
              {tr(p.why.title)}
            </h2>
            <ul className="mt-8 space-y-7">
              {p.why.items.map((w, i) => (
                <li key={i} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-indigo text-white">
                    <Glyph d={i === 0 ? glyphs.growth : glyphs.chart} />
                  </span>
                  <span>
                    <span className="block font-display text-xl font-semibold">{tr(w.t)}</span>
                    <span className="mt-1 block text-ink-soft">{tr(w.d)}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <Dashboard />
        </div>
      </section>

      <section aria-labelledby="scale-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 id="scale-title" className={`${H2} text-center`}>
          {tr(p.scale.title)}
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-2">
          {p.scale.items.map((card, i) => (
            <li key={i} className="rounded-3xl bg-indigo-wash p-6 sm:p-8">
              <div className="flex items-center gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white text-indigo-ink">
                  <Glyph d={scaleIcons[i]} />
                </span>
                <h3 className="font-display text-2xl font-semibold">{tr(card.t)}</h3>
              </div>
              <ul className="mt-5 space-y-3">
                {card.points.map((pt, j) => (
                  <li key={j} className="flex gap-3">
                    <Tick />
                    {tr(pt)}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="shines-title" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <h2 id="shines-title" className={H2}>
              {tr(p.shines.title)}
            </h2>
            <p className="mt-3 text-lg text-ink-soft">{tr(p.shines.sub)}</p>
          </div>
          <Tabs.Root defaultValue={p.shines.uses[0].key} className="mt-8">
            {/* Seven uses: a swipeable row on phones, wrapped and centred on wider screens */}
            <Tabs.List className="no-scrollbar flex gap-2 overflow-x-auto py-1 lg:flex-wrap lg:justify-center">
              {p.shines.uses.map((u) => (
                <Tabs.Tab
                  key={u.key}
                  value={u.key}
                  className="min-h-12 shrink-0 rounded-full border border-line px-5 font-semibold whitespace-nowrap text-ink-soft focus-visible:-outline-offset-3 data-[active]:border-indigo data-[active]:bg-indigo data-[active]:text-white"
                >
                  {tr(u.tab)}
                </Tabs.Tab>
              ))}
            </Tabs.List>
            {p.shines.uses.map((u) => (
              <Tabs.Panel key={u.key} value={u.key} className="mt-6 rounded-[2rem] bg-paper p-6 sm:p-10">
                <h3 className="font-display text-2xl font-semibold sm:text-3xl">{tr(u.tab)}</h3>
                <p className="mt-2 text-lg text-ink-soft">{tr(u.d)}</p>
                <ul className="mt-6 grid gap-4 md:grid-cols-3">
                  {u.items.map((item, i) => (
                    <li key={i} className="rounded-2xl bg-white p-5 ring-1 ring-line">
                      <h4 className="font-display text-lg font-semibold text-indigo-ink">{tr(item.t)}</h4>
                      <p className="mt-1.5 text-ink-soft">{tr(item.d)}</p>
                    </li>
                  ))}
                </ul>
              </Tabs.Panel>
            ))}
          </Tabs.Root>
        </div>
      </section>

      <section aria-labelledby="steps-title" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div className="text-center">
          <h2 id="steps-title" className={H2}>
            {tr(p.steps.title)}
          </h2>
          <p className="mt-3 text-lg text-ink-soft">{tr(p.steps.sub)}</p>
        </div>
        <ol className="mt-10 grid gap-5 md:grid-cols-3">
          {p.steps.items.map((s, i) => (
            <li key={i} className="rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
              <span className="display grid size-14 place-items-center rounded-full bg-indigo text-2xl font-bold text-white">{num(i + 1, lang)}</span>
              <h3 className="mt-5 font-display text-xl font-semibold">{tr(s.t)}</h3>
              <p className="mt-2 text-ink-soft">{tr(s.d)}</p>
            </li>
          ))}
        </ol>
      </section>

      <section aria-labelledby="edu-faq" className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
          <div className="self-start lg:sticky lg:top-24">
            <h2 id="edu-faq" className={H2}>
              {tr(p.faqTitle)}
            </h2>
            <p className="mt-3 text-ink-soft">{tr(p.faqSub)}</p>
          </div>
          <FaqList items={p.faq} />
        </div>
      </section>

      <section aria-labelledby="edu-cta" className="bg-night text-white">
        <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6 sm:py-24">
          <h2 id="edu-cta" className={H2}>
            {tr(p.cta.title)}
          </h2>
          <p className="mt-4 text-lg text-white/80">{tr(p.cta.sub)}</p>
          <Link href="/signup?as=org" className="mt-8 inline-flex min-h-13 w-full items-center justify-center rounded-full bg-white px-8 text-lg font-semibold text-night hover:bg-indigo-wash sm:w-auto">
            {tr(p.cta.button)}
          </Link>
          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-white/85">
            {p.cta.badges.map((b, i) => (
              <li key={i} className="flex gap-2">
                <Tick />
                {tr(b)}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}
