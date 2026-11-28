"use client";

import { Tabs } from "@base-ui/react/tabs";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { CheckIcon } from "@/components/icons";
import { FaqList } from "@/components/home/sections";
import { pricingPage as p, type L } from "@/lib/content";
import { useHome } from "@/lib/home-state";

type Tab = "families" | "institutions";

export function PricingPage() {
  const { tr } = useHome();
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  // "See plans for institutions" lands here with ?for=institutions, so the right tab is already open
  const tab: Tab = sp.get("for") === "institutions" ? "institutions" : "families";

  return (
    <main className="pb-20">
      <header className="mx-auto max-w-3xl px-4 pt-10 text-center sm:px-6 sm:pt-14">
        <h1 className="display text-5xl font-bold sm:text-6xl">{tr(p.title)}</h1>
        <p className="mx-auto mt-3 max-w-xl text-lg text-ink-soft">{tr(p.sub)}</p>
      </header>

      <Tabs.Root
        value={tab}
        onValueChange={(v) => router.replace(v === "institutions" ? `${pathname}?for=institutions` : pathname, { scroll: false })}
        className="mx-auto mt-8 max-w-6xl px-4 sm:px-6"
      >
        <Tabs.List className="relative mx-auto flex w-fit rounded-full bg-indigo-wash p-1">
          {(["families", "institutions"] as const).map((k) => (
            <Tabs.Tab
              key={k}
              value={k}
              className="relative z-10 min-h-12 rounded-full px-5 font-semibold text-ink-soft transition-colors data-[active]:text-white sm:px-7"
            >
              {tr(p.tabs[k])}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator className="absolute top-1 left-[var(--active-tab-left)] h-[calc(100%-0.5rem)] w-[var(--active-tab-width)] rounded-full bg-indigo transition-all duration-200" />
        </Tabs.List>

        <Tabs.Panel value="families" className="mt-10">
          <ul className="mx-auto grid max-w-4xl gap-5 md:grid-cols-2">
            {p.families.map((f, i) => (
              <li key={i}>
                <PlanCard
                  name={f.name}
                  price={f.price}
                  unit={f.unit}
                  d={f.d}
                  points={f.points}
                  cta={f.cta}
                  href={f.href}
                  highlight={i === 0}
                />
              </li>
            ))}
          </ul>
        </Tabs.Panel>

        <Tabs.Panel value="institutions" className="mt-10">
          <ul className="grid gap-5 lg:grid-cols-3">
            {p.plans.map((pl) => (
              <li key={pl.key}>
                <PlanCard
                  name={pl.name}
                  price={pl.price}
                  unit={pl.unit}
                  d={pl.d}
                  points={pl.points}
                  cta={pl.cta}
                  href={pl.href}
                  highlight={pl.key === "school"}
                  badge={pl.key === "school" ? p.popular : undefined}
                />
              </li>
            ))}
          </ul>
          <p className="mt-6 text-center text-sm text-ink-soft">{tr(p.sample)}</p>
        </Tabs.Panel>
      </Tabs.Root>

      <section aria-labelledby="pricing-faq" className="mx-auto mt-20 grid max-w-6xl gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
        <h2 id="pricing-faq" className="display self-start text-4xl font-bold lg:sticky lg:top-24">
          {tr(p.faqTitle)}
        </h2>
        <FaqList items={p.faq} />
      </section>
    </main>
  );
}

function PlanCard({
  name,
  price,
  unit,
  d,
  points,
  cta,
  href,
  highlight,
  badge,
}: {
  name: L;
  price: L;
  unit: L;
  d: L;
  points: readonly L[];
  cta: L;
  href: string;
  highlight?: boolean;
  badge?: L;
}) {
  const { tr } = useHome();
  return (
    <div
      className={`relative flex h-full flex-col rounded-[1.75rem] p-6 sm:p-8 ${
        highlight ? "bg-white shadow-[0_30px_60px_-30px_rgba(72,70,210,0.55)] ring-2 ring-indigo" : "bg-white ring-1 ring-line"
      }`}
    >
      {badge && (
        <span className="absolute -top-3.5 left-6 rounded-full bg-indigo px-3 py-1 text-sm font-semibold text-white">{tr(badge)}</span>
      )}
      <h3 className="font-display text-2xl font-semibold">{tr(name)}</h3>
      <p className="mt-1 text-ink-soft">{tr(d)}</p>
      <p className="mt-6 flex flex-wrap items-baseline gap-x-1.5">
        <span className="display text-5xl font-bold">{tr(price)}</span>
        {tr(unit) && <span className="text-ink-soft">{tr(unit)}</span>}
      </p>
      <ul className="mt-6 flex-1 space-y-3">
        {points.map((pt, i) => (
          <li key={i} className="flex gap-2.5">
            <CheckIcon className="mt-1 size-4 shrink-0 text-leaf-ink" />
            <span>{tr(pt)}</span>
          </li>
        ))}
      </ul>
      <Link
        href={href}
        className={`mt-8 flex min-h-13 items-center justify-center rounded-full px-6 text-lg font-semibold ${
          highlight ? "bg-indigo text-white hover:bg-indigo-ink" : "border-2 border-indigo text-indigo-ink hover:bg-indigo-wash"
        }`}
      >
        {tr(cta)}
      </Link>
    </div>
  );
}
