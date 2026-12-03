"use client";

import { Tabs } from "@base-ui/react/tabs";
import { ages, cats, contests, matchesQuery, num, statusOf, t, type Contest } from "@/lib/content";
import { useHome, type HomeTab } from "@/lib/home-state";
import { ContestCard } from "./contest-card";
import { FirstLevel } from "./first-level";

const TABS: HomeTab[] = ["all", "open", "upcoming"];

function useFiltered() {
  const { age, cat, query } = useHome();
  const match = contests.filter((c) => (!age || c.ages.includes(age)) && (cat === "all" || c.cat === cat) && matchesQuery(c, query));
  return {
    open: match.filter((c) => statusOf(c) === "open").sort((a, b) => a.daysLeft - b.daysLeft),
    upcoming: match.filter((c) => statusOf(c) === "upcoming").sort((a, b) => (a.startsIn ?? 0) - (b.startsIn ?? 0)),
  };
}

/** "See all" carries the homepage filters over to /contests. */
function useSeeAllHref(status: "open" | "upcoming") {
  const { age, cat, query } = useHome();
  const p = new URLSearchParams();
  if (status === "upcoming") p.set("status", status);
  if (age) p.set("age", age);
  if (cat !== "all") p.set("cat", cat);
  if (query) p.set("q", query);
  const s = p.toString();
  return `/contests${s ? `?${s}` : ""}`;
}

/** Always two rows: four across on desktop, a two-row swipe rail on phones and tablets */
const SLOTS = 8;

function TwoRows({ items, status }: { items: Contest[]; status: "open" | "upcoming" }) {
  const { tr } = useHome();
  const href = useSeeAllHref(status);
  return (
    <div className="mt-6">
      <div className="mb-3 flex justify-end">
        <a href={href} className="inline-flex min-h-11 items-center font-semibold text-indigo-ink hover:underline">
          {tr(t.contests.seeAll)}
        </a>
      </div>
      <ul className="no-scrollbar -mx-4 grid snap-x scroll-px-4 auto-cols-[78%] grid-flow-col grid-rows-2 gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:scroll-px-0 sm:auto-cols-[46%] sm:px-0 lg:grid-flow-row lg:auto-cols-auto lg:grid-cols-4 lg:grid-rows-none lg:overflow-visible">
        {items.map((c) => (
          <li key={c.id} className="min-w-0 snap-start">
            <ContestCard c={c} />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Results({ tab }: { tab: HomeTab }) {
  const { tr, setAge, setCat, setTab, setQuery } = useHome();
  const { open, upcoming } = useFiltered();
  // "All" keeps a couple of places for what's coming, and fills the rest with what can be joined today
  const soon = tab === "open" ? 0 : tab === "upcoming" ? SLOTS : Math.min(upcoming.length, Math.max(2, SLOTS - open.length));
  const shownOpen = tab === "upcoming" ? [] : open.slice(0, SLOTS - soon);
  const shownUpcoming = upcoming.slice(0, soon);
  if (!shownOpen.length && !shownUpcoming.length) {
    return (
      <div className="mt-8 rounded-3xl border-2 border-dashed border-line bg-white px-6 py-12 text-center">
        <h3 className="font-display text-2xl font-semibold">{tr(t.contests.emptyTitle)}</h3>
        <p className="mt-2 text-ink-soft">{tr(t.contests.emptyBody)}</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button type="button" className="min-h-12 rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink">
            {tr(t.contests.notify)}
          </button>
          <button
            type="button"
            onClick={() => {
              setAge(null);
              setCat("all");
              setTab("all");
              setQuery("");
            }}
            className="min-h-12 rounded-full border border-ink/15 px-6 font-semibold hover:border-ink"
          >
            {tr(t.contests.clear)}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <TwoRows items={[...shownOpen, ...shownUpcoming]} status={tab === "upcoming" ? "upcoming" : "open"} />
      {tab !== "upcoming" && <FirstLevel skip={shownOpen.map((c) => c.id)} />}
    </>
  );
}

export function ContestsSection() {
  const { tr, lang, age, setAge, cat, setCat, tab, setTab, query, setQuery } = useHome();
  const { open, upcoming } = useFiltered();
  const count: Record<HomeTab, number> = { all: open.length + upcoming.length, open: open.length, upcoming: upcoming.length };

  /** Filters chosen elsewhere on the page (hero search and chips), each removable here */
  const pills = [
    age && { key: "age", label: ages.find((a) => a.key === age)!.label[lang], remove: () => setAge(null) },
    cat !== "all" && { key: "cat", label: cats.find((c) => c.key === cat)!.label[lang], remove: () => setCat("all") },
    query && { key: "q", label: `“${query}”`, remove: () => setQuery("") },
  ].filter((p) => !!p);

  return (
    <section id="contests" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-4xl font-bold sm:text-5xl">{tr(t.contests.title)}</h2>
            <p className="mt-2 max-w-xl text-ink-soft">{tr(t.contests.sub)}</p>
          </div>
          {pills.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {pills.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={p.remove}
                  aria-label={`${p.label}: ${tr(t.list.remove)}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-indigo-wash px-4 text-sm font-semibold text-indigo-ink hover:bg-indigo hover:text-white"
                >
                  {p.label}
                  <span aria-hidden>✕</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <Tabs.Root value={tab} onValueChange={(v) => setTab(v as HomeTab)} className="mt-8">
          <Tabs.List className="no-scrollbar relative -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            {TABS.map((k) => (
              <Tabs.Tab
                key={k}
                value={k}
                className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-5 font-medium text-ink hover:border-ink/40 data-[active]:border-ink data-[active]:bg-ink data-[active]:text-white"
              >
                {tr(t.contests.tabs[k])}
                <span className="text-xs opacity-60">{num(count[k], lang)}</span>
              </Tabs.Tab>
            ))}
          </Tabs.List>
          {TABS.map((k) => (
            <Tabs.Panel key={k} value={k}>
              <Results tab={k} />
            </Tabs.Panel>
          ))}
        </Tabs.Root>

        <p className="mt-6 text-xs text-ink-soft">{tr(t.contests.sample)}</p>
      </div>
    </section>
  );
}
