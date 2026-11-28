"use client";

import { Dialog } from "@base-ui/react/dialog";
import Link from "next/link";
import { useState } from "react";
import { BotIcon, ClockIcon, SoloIcon, TeamIcon, TrophyIcon } from "@/components/icons";
import { GameArt, ModeChips } from "@/components/home/sections";
import { gamesPage as p, leaderboard, num, t } from "@/lib/content";
import { useHome } from "@/lib/home-state";

export function GamesPage() {
  const { tr, lang, user } = useHome();
  const [open, setOpen] = useState<string | null>(null);
  const [mode, setMode] = useState<string | null>(null);
  const game = t.games.list.find((g) => g.key === open);

  return (
    <main className="pb-20">
      <header className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 sm:pt-14">
        <h1 className="display text-5xl font-bold sm:text-6xl">{tr(p.title)}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink-soft">{tr(p.sub)}</p>
      </header>

      {/* This week's challenge: one game in the spotlight */}
      <section aria-labelledby="challenge-title" className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <div className="grid items-center gap-8 overflow-hidden rounded-[2rem] bg-night p-6 text-white sm:p-10 lg:grid-cols-[1fr_22rem]">
          <div>
            <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold">
              <TrophyIcon className="size-4 text-honey" />
              {tr(p.challenge)}
            </p>
            <h2 id="challenge-title" className="display mt-4 text-4xl font-bold sm:text-5xl">
              {tr(t.games.list[0].name)}
            </h2>
            <p className="mt-3 max-w-lg text-lg text-white/80">{tr(p.challengeBody)}</p>
            <button
              type="button"
              onClick={() => setOpen("2048")}
              className="mt-6 min-h-13 rounded-full bg-white px-8 text-lg font-semibold text-night hover:bg-indigo-wash"
            >
              {tr(t.games.play)}
            </button>
          </div>
          <div className="mx-auto w-full max-w-[18rem] rotate-2 rounded-3xl bg-white p-4 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)]">
            <GameArt k="2048" />
          </div>
        </div>
      </section>

      <section aria-labelledby="modes-title" className="mx-auto mt-10 max-w-7xl px-4 sm:px-6">
        <h2 id="modes-title" className="sr-only">
          {tr(p.modesTitle)}
        </h2>
        <ul className="grid gap-4 md:grid-cols-2">
          {(["bot", "friends"] as const).map((m) => {
            const I = m === "bot" ? BotIcon : TeamIcon;
            return (
              <li key={m} className="flex gap-4 rounded-3xl bg-indigo-wash p-5 sm:p-6">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-indigo text-white">
                  <I className="size-7" />
                </span>
                <span>
                  <span className="block font-display text-xl font-semibold">{tr(p.modes[m].t)}</span>
                  <span className="mt-1 block text-ink/80">{tr(p.modes[m].d)}</span>
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <div className="mx-auto mt-14 grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_22rem]">
        {/* All games */}
        <section aria-labelledby="all-title">
          <h2 id="all-title" className="font-display text-3xl font-semibold">
            {tr(t.games.all)}
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2">
            {t.games.list.map((g) => (
              <li key={g.key} className="flex gap-4 rounded-3xl border border-line bg-white p-4 hover:border-indigo">
                <div className="grid w-28 shrink-0 place-items-center self-start rounded-2xl bg-paper p-3 sm:w-32">
                  <div className="w-full">
                    <GameArt k={g.key} />
                  </div>
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h3 className="font-display text-xl font-semibold">{tr(g.name)}</h3>
                  <p className="text-sm text-ink-soft">{tr(g.d)}</p>
                  <ModeChips k={g.key} />
                  <p className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-soft">
                    <span className="rounded-full bg-indigo-wash px-2 py-0.5 font-semibold text-indigo-ink">{tr(p.skills[g.key])}</span>
                    <span className="inline-flex items-center gap-1">
                      <ClockIcon className="size-3.5" />
                      {num(p.length[g.key], lang)} {tr(p.minutes)}
                    </span>
                    <span>
                      {num(p.played[g.key], lang)} {tr(p.playedToday)}
                    </span>
                  </p>
                  <button
                    type="button"
                    onClick={() => setOpen(g.key)}
                    className="mt-3 min-h-11 self-start rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink"
                  >
                    {tr(t.games.play)}
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Weekly leaderboard, with the one reason to sign up */}
        <aside aria-labelledby="board-title" className="self-start rounded-3xl bg-ink p-6 text-white">
          <h2 id="board-title" className="font-display text-xl font-semibold">
            {tr(t.games.board)}
          </h2>
          <p className="text-sm text-white/60">{tr(t.games.resets)}</p>
          <ol className="mt-5 space-y-3">
            {leaderboard.map((r, i) => (
              <li key={i} className="flex items-center gap-3">
                <span className={`grid size-9 shrink-0 place-items-center rounded-full font-bold ${i === 0 ? "bg-honey text-ink" : "bg-white/10"}`}>
                  {num(i + 1, lang)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{tr(r.name)}</span>
                  <span className="block text-xs text-white/60">{tr(r.cls)}</span>
                </span>
                <span className="font-display font-semibold tabular-nums">{num(r.score, lang)}</span>
              </li>
            ))}
          </ol>
          {!user && (
            <div className="mt-6 rounded-2xl bg-white/10 p-4">
              <p className="font-semibold">{tr(p.saveTitle)}</p>
              <p className="mt-1 text-sm text-white/70">{tr(p.saveBody)}</p>
              <Link href="/signup" className="mt-3 inline-flex min-h-11 items-center rounded-full bg-white px-5 font-semibold text-ink hover:bg-indigo-wash">
                {tr(t.nav.join)}
              </Link>
            </div>
          )}
        </aside>
      </div>

      {/* From play to a real contest */}
      <section className="mx-auto mt-16 max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-start gap-6 rounded-[2rem] bg-indigo-wash p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12">
          <div>
            <h2 className="display text-3xl font-bold">{tr(p.bridgeTitle)}</h2>
            <p className="mt-2 max-w-xl text-ink-soft">{tr(p.bridgeBody)}</p>
          </div>
          <Link href="/contests" className="inline-flex min-h-13 shrink-0 items-center rounded-full bg-indigo px-7 text-lg font-semibold text-white hover:bg-indigo-ink">
            {tr(p.bridgeBtn)}
          </Link>
        </div>
      </section>

      {/* Honest placeholder until the game screens are built */}
      <Dialog.Root
        open={!!open}
        onOpenChange={(o) => {
          if (!o) {
            setOpen(null);
            setTimeout(() => setMode(null), 200);
          }
        }}
      >
        <Dialog.Portal>
          <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/50 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
          <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[min(24rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6 text-center transition-all data-[ending-style]:scale-95 data-[ending-style]:opacity-0 data-[starting-style]:scale-95 data-[starting-style]:opacity-0">
            {game && (
              <>
                <div className="mx-auto w-40 rounded-2xl bg-paper p-3">
                  <GameArt k={game.key} />
                </div>
                {!mode && p.gameModes[game.key].length > 1 ? (
                  <>
                    <Dialog.Title className="mt-4 font-display text-2xl font-semibold">{tr(game.name)}</Dialog.Title>
                    <Dialog.Description className="mt-1 text-ink-soft">{tr(p.pick)}</Dialog.Description>
                    <div className="mt-5 grid gap-2">
                      {p.gameModes[game.key].map((m) => {
                        const I = m === "bot" ? BotIcon : m === "friends" ? TeamIcon : SoloIcon;
                        return (
                          <button
                            key={m}
                            type="button"
                            onClick={() => setMode(m)}
                            className="flex min-h-14 items-center gap-3 rounded-2xl border-2 border-line px-4 text-left font-semibold hover:border-indigo hover:bg-indigo-wash"
                          >
                            <I className="size-6 text-indigo-ink" />
                            {m === "solo" ? tr(t.games.modes.solo) : tr(p.modes[m].t)}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : (
                  <>
                    <Dialog.Title className="mt-4 font-display text-2xl font-semibold">{tr(p.soonTitle)}</Dialog.Title>
                    <Dialog.Description className="mt-2 text-ink-soft">
                      {tr(game.name)}: {tr(p.soonBody)}
                    </Dialog.Description>
                    <Dialog.Close className="mt-6 min-h-12 w-full rounded-full bg-indigo font-semibold text-white hover:bg-indigo-ink">{tr(p.ok)}</Dialog.Close>
                  </>
                )}
              </>
            )}
          </Dialog.Popup>
        </Dialog.Portal>
      </Dialog.Root>
    </main>
  );
}
