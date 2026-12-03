"use client";

import { Select } from "@base-ui/react/select";
import { Switch } from "@base-ui/react/switch";
import { Tabs } from "@base-ui/react/tabs";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { ContestCard } from "@/components/home/contest-card";
import { AgeChips, FilterDrawer, SearchBox, SubjectChips } from "@/components/filter-bits";
import {
  ages,
  cats,
  contests,
  matchesQuery,
  num,
  statusOf,
  t,
  type AgeKey,
  type CatKey,
  type Contest,
  type ContestStatus,
} from "@/lib/content";
import { useHome } from "@/lib/home-state";

type Filters = {
  status: ContestStatus;
  ages: AgeKey[];
  cat: CatKey;
  org: string; // organizer slug, "" = all
  free: boolean;
  level: boolean; // first-timer contests only (the homepage "Level 1" block links here)
  q: string;
};

const STATUSES: ContestStatus[] = ["open", "upcoming", "ended"];

/** Organizers, derived from the contests so the list never names a host with nothing on */
const orgSlug = (c: Contest) => c.org.en.toLowerCase().replace(/\(sample\)/, "").trim().replace(/[^a-z0-9]+/g, "-");
const ORGS = [...new Map(contests.map((c) => [orgSlug(c), c.org])).entries()].map(([key, label]) => ({ key, label }));

/* ---------- URL <-> filters: shareable on WhatsApp, survives refresh and back ---------- */
function readFilters(sp: URLSearchParams): Filters {
  const status = sp.get("status") as ContestStatus;
  const cat = sp.get("cat") as CatKey;
  return {
    status: STATUSES.includes(status) ? status : "open",
    ages: (sp.get("age") ?? "")
      .split(",")
      .filter((a): a is AgeKey => ages.some((x) => x.key === a)),
    cat: cats.some((c) => c.key === cat) ? cat : "all",
    org: ORGS.some((o) => o.key === sp.get("org")) ? sp.get("org")! : "",
    free: sp.get("free") === "1",
    level: sp.get("level") === "1",
    q: sp.get("q") ?? "",
  };
}

function toQuery(f: Filters) {
  const p = new URLSearchParams();
  if (f.status !== "open") p.set("status", f.status);
  if (f.ages.length) p.set("age", f.ages.join(","));
  if (f.cat !== "all") p.set("cat", f.cat);
  if (f.org) p.set("org", f.org);
  if (f.free) p.set("free", "1");
  if (f.level) p.set("level", "1");
  if (f.q) p.set("q", f.q);
  return p.toString();
}

function apply(list: Contest[], f: Filters) {
  return list.filter(
    (c) =>
      statusOf(c) === f.status &&
      (!f.ages.length || c.ages.some((a) => f.ages.includes(a))) &&
      (f.cat === "all" || c.cat === f.cat) &&
      (!f.org || orgSlug(c) === f.org) &&
      (!f.free || c.fee === 0) &&
      (!f.level || !!c.beginner) &&
      matchesQuery(c, f.q),
  );
}

/** One fixed order: what needs acting on soonest comes first */
function sortList(list: Contest[], status: ContestStatus) {
  const out = [...list];
  if (status === "upcoming")
    out.sort((a, b) => (a.startsIn ?? 0) - (b.startsIn ?? 0));
  else out.sort((a, b) => a.daysLeft - b.daysLeft);
  return out;
}

/* ---------- Main ---------- */
export function ContestsBrowser() {
  const { tr, lang, age: rememberedAge, setAge } = useHome();
  const router = useRouter();
  const pathname = usePathname();
  const sp = useSearchParams();
  const f = useMemo(
    () => readFilters(new URLSearchParams(sp.toString())),
    [sp],
  );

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

  // Returning parent: restore their last age choice once, if the URL doesn't specify one.
  const restored = useRef(false);
  useEffect(() => {
    if (restored.current || !rememberedAge) return;
    restored.current = true;
    if (!sp.has("age")) set({ ages: [rememberedAge] });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rememberedAge]);

  // Search: type freely, URL updates after a short pause.
  const [q, setQ] = useState(f.q);
  useEffect(() => {
    const id = setTimeout(() => q !== f.q && set({ q }), 250);
    return () => clearTimeout(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const setAges = (next: AgeKey[]) => {
    setAge(next[0] ?? null); // remember for the homepage too
    set({ ages: next });
  };

  const results = sortList(apply(contests, f), f.status);
  const countFor = (s: ContestStatus) =>
    apply(contests, { ...f, status: s }).length;
  // The Filter button counts only what's inside its drawer
  const sheetCount = f.ages.length + (f.cat !== "all" ? 1 : 0) + (f.org ? 1 : 0);
  const countLabel = `${num(results.length, lang)}${tr(results.length === 1 ? t.list.countOne : t.list.count)}`;

  return (
    <main className="pb-16">
      {/* Title + search */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <h1 className="display text-5xl font-bold sm:text-6xl">
          {tr(t.list.title)}
        </h1>
        <p className="mt-3 max-w-2xl text-ink-soft">{tr(t.list.sub)}</p>
        <SearchBox id="list-search" label={tr(t.list.searchPh)} value={q} onChange={setQ} />
      </div>

      <Tabs.Root
        value={f.status}
        onValueChange={(v) => set({ status: v as ContestStatus })}
      >
        {/* Sticky filter bar */}
        <div className="sticky top-16 z-30 mt-8 border-b border-line bg-paper/95 backdrop-blur">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex items-center gap-6">
              <Tabs.List className="relative flex min-w-0 gap-6 overflow-x-auto no-scrollbar">
                {STATUSES.map((s) => (
                  <Tabs.Tab
                    key={s}
                    value={s}
                    className="flex min-h-12 shrink-0 items-center gap-2 font-semibold text-ink-soft hover:text-ink data-[active]:text-ink"
                  >
                    {tr(t.list.status[s])}
                    <span className="rounded-full bg-line px-2 text-xs font-bold text-ink-soft in-data-[active]:bg-ink in-data-[active]:text-white">
                      {num(countFor(s), lang)}
                    </span>
                  </Tabs.Tab>
                ))}
                <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-[3px] w-[var(--active-tab-width)] rounded-full bg-indigo transition-all" />
              </Tabs.List>
              {/* Desktop: "free only" stays one tap away; age, subject and organizer live in the drawer */}
              <div className="ml-auto hidden shrink-0 items-center gap-4 lg:flex">
                <FreeSwitch checked={f.free} onChange={(free) => set({ free })} />
                <FilterSheet
                  f={f}
                  set={set}
                  setAges={setAges}
                  activeCount={sheetCount}
                  countLabel={countLabel}
                />
              </div>
            </div>

            {/* Mobile filters */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line py-2 lg:hidden">
              <FilterSheet
                f={f}
                set={set}
                setAges={setAges}
                activeCount={sheetCount}
                countLabel={countLabel}
              />
              <FreeSwitch checked={f.free} onChange={(free) => set({ free })} />
            </div>
          </div>
        </div>

        {STATUSES.map((s) => (
          <Tabs.Panel
            key={s}
            value={s}
            className="mx-auto max-w-7xl px-4 sm:px-6"
          >
            {s === f.status && (
              <>
                {/* Result count + active filters */}
                <div
                  className="flex flex-wrap items-center gap-2 py-5"
                  aria-live="polite"
                >
                  {/* The count doubles as the list heading, so cards' h3s don't skip a level */}
                  <h2 className="mr-2 font-display text-xl font-semibold">
                    {countLabel}
                  </h2>
                  <ActivePills
                    f={f}
                    set={set}
                    setAges={setAges}
                    clearQ={() => setQ("")}
                  />
                </div>

                {results.length ? (
                  <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {results.map((c) => (
                      <li key={c.id} id={c.id}>
                        <ContestCard c={c} />
                      </li>
                    ))}
                  </ul>
                ) : (
                  <EmptyState
                    f={f}
                    set={set}
                    setAges={setAges}
                    clearQ={() => setQ("")}
                  />
                )}
              </>
            )}
          </Tabs.Panel>
        ))}
      </Tabs.Root>

      <p className="mx-auto mt-8 max-w-7xl px-4 text-xs text-ink-soft sm:px-6">
        {tr(t.contests.sample)}
      </p>
    </main>
  );
}

/* ---------- Filter controls ---------- */
function FreeSwitch({
  checked,
  onChange,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  const { tr } = useHome();
  return (
    <label className="flex min-h-10 cursor-pointer items-center gap-2.5 font-medium">
      <Switch.Root
        checked={checked}
        onCheckedChange={onChange}
        className="relative flex h-7 w-12 rounded-full bg-line p-0.5 transition-colors data-[checked]:bg-honey"
      >
        <Switch.Thumb className="size-6 rounded-full bg-white shadow transition-transform data-[checked]:translate-x-5" />
      </Switch.Root>
      {tr(t.list.freeOnly)}
    </label>
  );
}

/** Ten-plus hosts would be a wall of chips, so organizers get a dropdown */
function OrgSelect({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const { tr, lang } = useHome();
  const items = [{ value: "", label: tr(t.list.allOrgs) }, ...ORGS.map((o) => ({ value: o.key, label: o.label[lang] }))];
  return (
    <Select.Root items={items} value={value} onValueChange={(v) => onChange((v as string) ?? "")}>
      <Select.Trigger
        aria-labelledby="org-label"
        className="flex min-h-12 w-full items-center justify-between gap-2 rounded-2xl border border-line bg-white px-4 text-left font-medium hover:border-ink/40 data-[popup-open]:border-indigo"
      >
        <Select.Value className="truncate" />
        <Select.Icon className="text-ink-soft">
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
            <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </svg>
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-[60]">
          <Select.Popup className="max-h-[min(var(--available-height),22rem)] w-[var(--anchor-width)] overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-[0_16px_40px_-16px_rgba(30,30,46,0.35)] transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0">
            <Select.List>
              {items.map((it) => (
                <Select.Item
                  key={it.value || "all"}
                  value={it.value}
                  className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-xl px-3 outline-none data-[highlighted]:bg-indigo-wash"
                >
                  <Select.ItemText>{it.label}</Select.ItemText>
                  <Select.ItemIndicator className="text-indigo">✓</Select.ItemIndicator>
                </Select.Item>
              ))}
            </Select.List>
          </Select.Popup>
        </Select.Positioner>
      </Select.Portal>
    </Select.Root>
  );
}

type SetFn = (p: Partial<Filters>) => void;

function FilterSheet({
  f,
  set,
  setAges,
  activeCount,
  countLabel,
}: {
  f: Filters;
  set: SetFn;
  setAges: (a: AgeKey[]) => void;
  activeCount: number;
  countLabel: string;
}) {
  const { tr } = useHome();
  return (
    <FilterDrawer
      activeCount={activeCount}
      countLabel={countLabel}
      onClear={() => {
        setAges([]);
        set({ ages: [], cat: "all", org: "" });
      }}
    >
      <fieldset>
        <legend className="mb-3 font-semibold">{tr(t.list.age)}</legend>
        <AgeChips value={f.ages} onChange={setAges} />
      </fieldset>
      <fieldset>
        <legend className="mb-3 font-semibold">{tr(t.list.subject)}</legend>
        <SubjectChips value={f.cat} onChange={(cat) => set({ cat })} />
      </fieldset>
      <div>
        <p id="org-label" className="mb-3 font-semibold">{tr(t.list.org)}</p>
        <OrgSelect value={f.org} onChange={(org) => set({ org })} />
      </div>
    </FilterDrawer>
  );
}

/* ---------- Active filter pills ---------- */
function usePills(
  f: Filters,
  set: SetFn,
  setAges: (a: AgeKey[]) => void,
  clearQ: () => void,
) {
  const { tr, lang } = useHome();
  const pills: {
    key: string;
    label: string;
    remove: () => void;
    without: Partial<Filters>;
  }[] = [];
  for (const a of f.ages) {
    const without = { ages: f.ages.filter((x) => x !== a) };
    pills.push({
      key: a,
      label: ages.find((x) => x.key === a)!.label[lang],
      remove: () => setAges(without.ages),
      without,
    });
  }
  if (f.cat !== "all")
    pills.push({
      key: "cat",
      label: cats.find((c) => c.key === f.cat)!.label[lang],
      remove: () => set({ cat: "all" }),
      without: { cat: "all" },
    });
  if (f.org)
    pills.push({
      key: "org",
      label: ORGS.find((o) => o.key === f.org)!.label[lang],
      remove: () => set({ org: "" }),
      without: { org: "" },
    });
  if (f.free)
    pills.push({
      key: "free",
      label: tr(t.list.freeOnly),
      remove: () => set({ free: false }),
      without: { free: false },
    });
  if (f.level)
    pills.push({
      key: "level",
      label: tr(t.list.levelOne),
      remove: () => set({ level: false }),
      without: { level: false },
    });
  if (f.q)
    pills.push({
      key: "q",
      label: `“${f.q}”`,
      remove: () => {
        clearQ();
        set({ q: "" });
      },
      without: { q: "" },
    });
  return pills;
}

function ActivePills({
  f,
  set,
  setAges,
  clearQ,
}: {
  f: Filters;
  set: SetFn;
  setAges: (a: AgeKey[]) => void;
  clearQ: () => void;
}) {
  const { tr } = useHome();
  const pills = usePills(f, set, setAges, clearQ);
  if (!pills.length) return null;
  return (
    <>
      {pills.map((p) => (
        <button
          key={p.key}
          type="button"
          onClick={p.remove}
          aria-label={`${p.label}: ${tr(t.list.remove)}`}
          className="inline-flex min-h-9 items-center gap-2 rounded-full bg-indigo-wash px-3.5 text-sm font-semibold text-indigo-ink hover:bg-indigo hover:text-white"
        >
          {p.label}
          <span aria-hidden>✕</span>
        </button>
      ))}
      <button
        type="button"
        onClick={() => {
          clearQ();
          setAges([]);
          set({ ages: [], cat: "all", org: "", free: false, level: false, q: "" });
        }}
        className="min-h-9 px-2 text-sm font-semibold text-ink-soft underline underline-offset-4 hover:text-ink"
      >
        {tr(t.list.clearAll)}
      </button>
    </>
  );
}

/* ---------- Empty state: name the filter that emptied it, offer one-tap fixes ---------- */
function EmptyState({
  f,
  set,
  setAges,
  clearQ,
}: {
  f: Filters;
  set: SetFn;
  setAges: (a: AgeKey[]) => void;
  clearQ: () => void;
}) {
  const { tr, lang } = useHome();
  const pills = usePills(f, set, setAges, clearQ)
    .map((p) => ({ ...p, n: apply(contests, { ...f, ...p.without }).length }))
    .filter((p) => p.n > 0);
  const otherTabs = STATUSES.filter((s) => s !== f.status)
    .map((s) => ({ s, n: apply(contests, { ...f, status: s }).length }))
    .filter((x) => x.n > 0);

  return (
    <div className="rounded-3xl border-2 border-dashed border-line bg-white px-6 py-12 text-center">
      <h2 className="font-display text-2xl font-semibold">
        {tr(t.list.emptyTitle)}
      </h2>
      {pills.length > 0 && (
        <>
          <p className="mt-2 text-ink-soft">{tr(t.list.emptyHint)}</p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {pills.map((p) => (
              <button
                key={p.key}
                type="button"
                onClick={p.remove}
                className="min-h-12 rounded-full border border-ink/15 px-5 font-semibold hover:border-ink"
              >
                {p.label} {tr(t.list.remove)}{" "}
                <span className="text-ink-soft">({num(p.n, lang)})</span>
              </button>
            ))}
          </div>
        </>
      )}
      {otherTabs.length > 0 && (
        <div className="mt-6">
          <p className="text-ink-soft">{tr(t.list.tryOther)}:</p>
          <div className="mt-3 flex flex-wrap justify-center gap-3">
            {otherTabs.map(({ s, n }) => (
              <button
                key={s}
                type="button"
                onClick={() => set({ status: s })}
                className="min-h-12 rounded-full bg-indigo px-5 font-semibold text-white hover:bg-indigo-ink"
              >
                {tr(t.list.status[s])} ({num(n, lang)})
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
