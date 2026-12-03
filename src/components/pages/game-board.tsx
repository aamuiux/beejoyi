"use client";

import { Tabs } from "@base-ui/react/tabs";
import Link from "next/link";
import { gameBoard as g, num, t, type L } from "@/lib/content";
import { useHome } from "@/lib/home-state";

/** Your own numbers on top, then the standings, split into playing the bot and playing people. */
export function GameBoard() {
  const { tr, lang, user } = useHome();
  const me = user ? g.mine.member : g.mine.guest;
  const rate = me.played ? Math.round((me.won / me.played) * 100) : 0;
  const record = (r: { w: number; l: number; d: number }) => {
    const [w, l, d] = g.record[lang];
    return `${num(r.w, lang)}${w} · ${num(r.l, lang)}${l} · ${num(r.d, lang)}${d}`;
  };

  return (
    <div>
      <div className="rounded-2xl border border-[#DCDBFD] bg-linear-to-br from-[#DFDDFB] to-[#F0EAFB] p-5">
        <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">{tr(g.vsBotTab)}</p>
        <dl className="mt-3 grid grid-cols-3 text-center">
          {[
            { label: g.played, value: num(me.played, lang) },
            { label: g.won, value: num(me.won, lang) },
            { label: g.rate, value: `${num(rate, lang)}%` },
          ].map((s) => (
            <div key={s.label.en} className="flex flex-col-reverse">
              <dt className="text-sm text-ink-soft">{tr(s.label)}</dt>
              <dd className="display text-3xl font-bold">{s.value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-4 border-t border-indigo/15 pt-3">
          <p className="text-xs font-bold tracking-wide text-ink-soft uppercase">{tr(g.pvpTab)}</p>
          <p className="mt-2 flex flex-wrap items-baseline justify-between gap-x-3">
            <span className="font-medium">{tr(t.games.list.find((x) => x.key === "gomoku")!.name)}</span>
            <span className="text-sm text-ink-soft tabular-nums">
              <strong className="text-base text-indigo-ink">{num(String(me.pvp.rating), lang)}</strong> · {record(me.pvp)}
            </span>
          </p>
        </div>
        {!user && (
          <Link href="/signup" className="mt-2 inline-flex min-h-11 items-center font-semibold text-indigo-ink underline underline-offset-4">
            {tr(g.save)}
          </Link>
        )}
      </div>

      <h2 id="board-title" className="mt-6 font-display text-2xl font-semibold">
        {tr(g.title)}
      </h2>
      <p className="text-sm text-ink-soft">{tr(g.sub)}</p>

      <Tabs.Root defaultValue="bot" className="mt-2">
        <Tabs.List aria-labelledby="board-title" className="relative flex gap-8 border-b border-line">
          {(
            [
              ["bot", g.vsBotTab],
              ["pvp", g.pvpTab],
            ] as [string, L][]
          ).map(([k, label]) => (
            <Tabs.Tab key={k} value={k} className="min-h-11 font-semibold text-ink-soft hover:text-ink data-[active]:text-indigo-ink">
              {tr(label)}
            </Tabs.Tab>
          ))}
          <Tabs.Indicator className="absolute bottom-0 left-[var(--active-tab-left)] h-[3px] w-[var(--active-tab-width)] rounded-full bg-indigo transition-all" />
        </Tabs.List>
        <Tabs.Panel value="bot">
          <Standings
            rows={g.vsBot.map((r) => ({
              name: r.name,
              strong: num(r.won, lang),
              rest: `${tr(g.rowWon)} · ${num(r.played, lang)} ${tr(g.rowPlayed)}`,
            }))}
          />
        </Tabs.Panel>
        <Tabs.Panel value="pvp">
          <Standings rows={g.pvp.map((r) => ({ name: r.name, strong: num(String(r.rating), lang), rest: `· ${record(r)}` }))} />
        </Tabs.Panel>
      </Tabs.Root>
    </div>
  );
}

function Standings({ rows }: { rows: { name: L; strong: string; rest: string }[] }) {
  const { tr, lang } = useHome();
  return (
    <ol className="mt-4 divide-y divide-line overflow-hidden rounded-2xl border border-line bg-linear-to-br from-[#F4F3FE] via-white to-[#EEF8F4]">
      {rows.map((r, i) => (
        <li key={r.name.en} className="flex min-h-13 items-center gap-3 px-4">
          <span className="grid w-7 shrink-0 place-items-center font-bold text-ink-soft">
            {i < 3 ? <RankMedal rank={i} label={num(i + 1, lang)} /> : num(i + 1, lang)}
          </span>
          <span className="min-w-0 flex-1 truncate font-medium">{tr(r.name)}</span>
          <span className="shrink-0 text-sm text-ink-soft tabular-nums">
            <strong className="text-base text-indigo-ink">{r.strong}</strong> {r.rest}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** Gold, silver, bronze on a blue ribbon */
function RankMedal({ rank, label }: { rank: number; label: string }) {
  const [fill, ink] = [
    ["#FFC329", "#5C4200"],
    ["#D5D8E4", "#3C4054"],
    ["#D9905A", "#4A2608"],
  ][rank];
  return (
    <svg viewBox="0 0 28 32" className="h-8 w-7" role="img" aria-label={label}>
      <path d="M5 1h7l5 11h-7Z" fill="#4DA3FF" />
      <path d="M23 1h-7l-5 11h7Z" fill="#6563F1" />
      <circle cx="14" cy="20" r="11" fill={fill} />
      <text x="14" y="24.5" textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>
        {label}
      </text>
    </svg>
  );
}
