"use client";

import { Accordion } from "@base-ui/react/accordion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gamesPage, leaderboard, num, showcaseEntries, t, type L } from "@/lib/content";
import { BookIcon, BotIcon, CheckIcon, ClockIcon, LockIcon, ScorecardIcon, SoloIcon, TeamIcon, TrophyIcon } from "@/components/icons";
import { useHome } from "@/lib/home-state";
import { LangToggle, Logo } from "./site-header";
import { RewardScene } from "./reward-scene";
import { CertificateArt, JoinArt, SubmitArt } from "./step-art";
import { WinnerCard } from "./winner-card";

/* ---------- Trust strip ---------- */
/** Why Beejoyi exists, in one headline and one paragraph, right under the hero. */
export function MissionSection() {
  const { tr } = useHome();
  return (
    <section aria-labelledby="mission-title" className="relative overflow-hidden bg-white pt-12 pb-10 sm:pt-14 sm:pb-12">
      {/* hand-drawn doodles at the edges, purely decorative */}
      <svg aria-hidden viewBox="0 0 80 180" className="pointer-events-none absolute top-10 -left-2 hidden w-16 sm:block lg:w-20">
        <path d="M76 6 C 30 0, 50 50, 30 70 S 0 110, 30 130 S 40 172, 4 176" fill="none" stroke="#1F8A5B" strokeWidth="4" strokeLinecap="round" strokeDasharray="1 0" opacity="0.7" />
      </svg>
      <svg aria-hidden viewBox="0 0 60 60" className="pointer-events-none absolute top-8 -right-3 hidden w-14 rotate-12 sm:block lg:w-16">
        <path d="M30 4 L37 21 L56 22 L41 34 L46 53 L30 42 L14 53 L19 34 L4 22 L23 21Z" fill="#DCDBFD" stroke="#6563F1" strokeWidth="3" strokeLinejoin="round" />
      </svg>
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        <h2 id="mission-title" className="display text-balance text-4xl font-bold text-indigo-ink sm:text-5xl">
          {tr(t.mission.title)}
        </h2>
        <p className="mx-auto mt-5 max-w-5xl text-lg leading-relaxed text-ink/80 sm:text-xl">{tr(t.mission.body)}</p>
      </div>
    </section>
  );
}

/** The mission's proof: four number cards in the same white band, so they read as one story. */
const trustStyle = [
  { bg: "bg-indigo-wash", chip: "bg-indigo text-white", Icon: TeamIcon },
  { bg: "bg-[#E8F2EC]", chip: "bg-leaf-ink text-white", Icon: ScorecardIcon },
  { bg: "bg-[#FDE3E9]", chip: "bg-[#99133A] text-white", Icon: BookIcon },
  { bg: "bg-honey-wash", chip: "bg-honey text-ink", Icon: TrophyIcon },
];

export function TrustStrip() {
  const { tr, lang } = useHome();
  return (
    <section aria-label="Beejoyi in numbers" className="bg-white pb-16 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <dl className="grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-4">
          {t.trust.items.map((s, i) => {
            const { bg, chip, Icon } = trustStyle[i % trustStyle.length];
            return (
              <div key={s.nEn} className={`flex flex-col rounded-3xl p-5 sm:p-6 ${bg}`}>
                <span className={`grid size-11 place-items-center rounded-2xl ${chip}`}>
                  <Icon className="size-5" />
                </span>
                <dt className="sr-only">{tr(s.label)}</dt>
                <dd className="display mt-4 text-2xl font-bold whitespace-nowrap sm:mt-5 sm:text-4xl">{lang === "bn" ? s.n : s.nEn}</dd>
                <dd className="mt-1 text-ink/75">{tr(s.label)}</dd>
              </div>
            );
          })}
        </dl>
      </div>
    </section>
  );
}

/* ---------- How it works (a real sequence, so it is numbered) ---------- */
export function HowItWorks() {
  const { tr, lang } = useHome();
  // Three pinned notes, tilted like they were stuck up by hand. Colours follow the
  // hero stages, with honey on the last step because it is the reward.
  const notes = [
    { panel: "#DCDBFD", pin: "#6563F1", tilt: "-rotate-1 md:-rotate-2", drop: "" },
    { panel: "#CDEBDA", pin: "#1F8A5B", tilt: "rotate-1 md:rotate-2", drop: "md:mt-24" },
    { panel: "#FFE3A1", pin: "#FFC329", tilt: "-rotate-1 md:-rotate-[1.5deg]", drop: "" },
  ];
  const art = [
    <JoinArt key="join" cta={tr(t.how.art.join)} />,
    <SubmitArt key="submit" done={tr(t.how.art.uploaded)} />,
    <CertificateArt key="cert" name={tr(t.how.art.name)} title={tr(t.how.art.certificate)} />,
  ];
  return (
    <section className="bg-indigo-wash py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="display text-4xl font-bold sm:text-5xl">{tr(t.how.title)}</h2>
        <ol className="mt-16 grid gap-20 md:grid-cols-3 md:gap-10 lg:gap-16">
          {t.how.steps.map((s, i) => {
            const n = notes[i];
            return (
              <li key={i} className={`relative ${n.drop}`}>
                {/* A dashed thread to the next note: down then up on desktop, straight down on phones */}
                {i < t.how.steps.length - 1 && <NoteLink down={i === 0} />}
                <div
                  className={`relative z-10 rounded-[28px] bg-white p-3 shadow-[0_24px_48px_-24px_rgba(36,34,110,0.35),0_2px_6px_rgba(36,34,110,0.06)] ${n.tilt}`}
                >
                  <Pin color={n.pin} />
                  <div className="overflow-hidden rounded-[20px]" style={{ backgroundColor: n.panel }}>
                    <div className="relative aspect-[16/10] p-4 sm:p-6">{art[i]}</div>
                    <div className="px-5 pt-1 pb-6 sm:px-6">
                      <span
                        aria-hidden
                        className="display grid size-12 place-items-center rounded-full bg-indigo text-xl font-bold text-white shadow-[0_6px_16px_-6px_rgba(36,34,110,0.6)]"
                      >
                        {num(i + 1, lang)}
                      </span>
                      <h3 className="mt-3 font-display text-2xl font-semibold">
                        <span className="sr-only">{num(i + 1, lang)}. </span>
                        {tr(s.t)}
                      </h3>
                      <p className="mt-1.5 text-ink">{tr(s.d)}</p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/** A glossy push-pin holding the note up: head, rim highlight and a soft shadow on the paper. */
function Pin({ color }: { color: string }) {
  return (
    <svg aria-hidden viewBox="0 0 48 52" className="absolute -top-5 left-1/2 z-20 w-14 -translate-x-1/2 drop-shadow-[0_6px_8px_rgba(36,34,110,0.25)]">
      <ellipse cx="27" cy="44" rx="13" ry="4.5" fill="rgba(36,34,110,0.18)" />
      <path d="M24 30 L26 44" stroke="#9A99B8" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="24" cy="20" r="15" fill={color} />
      <ellipse cx="24" cy="26" rx="12" ry="7" fill="rgba(0,0,0,0.14)" />
      <circle cx="24" cy="18" r="11.5" fill={color} />
      <ellipse cx="19" cy="13" rx="4.5" ry="3" fill="rgba(255,255,255,0.55)" transform="rotate(-25 19 13)" />
    </svg>
  );
}

/** The dashed thread between notes, tucked behind them. */
function NoteLink({ down }: { down: boolean }) {
  const dash = {
    fill: "none",
    stroke: "#8E8DB0",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeDasharray: "7 7",
    vectorEffect: "non-scaling-stroke" as const,
  };
  return (
    <>
      {/* desktop: across the gap, sagging down to the dropped middle note or rising back up */}
      <svg
        aria-hidden
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        className={`pointer-events-none absolute left-[calc(100%-2rem)] z-0 hidden h-28 w-[6.5rem] lg:w-[8rem] md:block ${down ? "top-28" : "top-8"}`}
      >
        <path d={down ? "M0 6 C 55 2, 45 96, 100 94" : "M0 94 C 55 98, 45 6, 100 4"} {...dash} />
      </svg>
      {/* phones: a gentle S down the gap between stacked notes */}
      <svg aria-hidden viewBox="0 0 40 80" className="pointer-events-none absolute -bottom-20 left-1/2 z-0 h-20 w-10 -translate-x-1/2 md:hidden">
        <path d="M20 0 C 2 26, 38 52, 20 80" {...dash} vectorEffect={undefined} />
      </svg>
    </>
  );
}

/* ---------- Games: each tile is a tiny render of the game itself ---------- */
export function GameArt({ k }: { k: string }) {
  if (k === "2048")
    return (
      <div className="grid grid-cols-3 gap-1.5" aria-hidden>
        {[2, 4, 8, 16, 32, 64, 128, 512, 2048].map((n) => (
          <span
            key={n}
            className="grid aspect-square place-items-center rounded-md text-xs font-bold"
            style={{ background: n >= 512 ? "#FFC329" : n >= 64 ? "#6563F1" : "#ECEBFE", color: n >= 64 && n < 512 ? "#fff" : "#1E1E2E" }}
          >
            {n}
          </span>
        ))}
      </div>
    );
  if (k === "gomoku")
    return (
      <div className="grid grid-cols-5 gap-1 rounded-md bg-[#F2D9A6] p-2" aria-hidden>
        {Array.from({ length: 25 }).map((_, i) => (
          <span key={i} className="grid aspect-square place-items-center">
            {[6, 12, 18, 24].includes(i) || i === 0 ? (
              <span className="size-full rounded-full bg-ink" />
            ) : [7, 13, 3].includes(i) ? (
              <span className="size-full rounded-full border border-ink/30 bg-white" />
            ) : (
              <span className="size-1 rounded-full bg-ink/25" />
            )}
          </span>
        ))}
      </div>
    );
  if (k === "mancala")
    return (
      <div className="flex items-stretch gap-[4%] rounded-[1.25rem] bg-[#8A5A33] p-[6%]" aria-hidden>
        <span className="w-[12%] shrink-0 rounded-full bg-[#6B4426]" />
        <div className="grid min-w-0 flex-1 grid-cols-3 gap-[6%]">
          {[3, 4, 2, 4, 1, 3].map((s, i) => (
            <span key={i} className="grid aspect-square min-w-0 grid-cols-2 place-content-center gap-[8%] rounded-full bg-[#6B4426] p-[18%]">
              {Array.from({ length: s }).map((_, j) => (
                <span key={j} className="aspect-square w-full rounded-full" style={{ background: ["#FFC329", "#6563F1", "#fff"][(i + j) % 3] }} />
              ))}
            </span>
          ))}
        </div>
        <span className="w-[12%] shrink-0 rounded-full bg-[#6B4426]" />
      </div>
    );
  return (
    <div className="flex items-center justify-center gap-1 text-2xl sm:gap-2 sm:text-3xl" aria-hidden>
      <span className="-rotate-12">✊</span>
      <span>✋</span>
      <span className="rotate-12">✌️</span>
    </div>
  );
}

/** How a game can be played: solo, against the bot, or live with friends. */
export function ModeChips({ k, className = "mt-2" }: { k: string; className?: string }) {
  const { tr } = useHome();
  const icon = { solo: SoloIcon, bot: BotIcon, friends: TeamIcon };
  return (
    <span className={`flex flex-wrap gap-1.5 ${className}`}>
      {gamesPage.gameModes[k].map((m) => {
        const I = icon[m];
        return (
          <span key={m} className="inline-flex items-center gap-1 rounded-full bg-indigo-wash px-2 py-0.5 text-xs font-semibold text-indigo-ink">
            <I className="size-3.5" />
            {tr(t.games.modes[m])}
          </span>
        );
      })}
    </span>
  );
}

export function GamesSection() {
  const { tr, lang } = useHome();
  return (
    <section id="games" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_20rem]">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="display text-4xl font-bold sm:text-5xl">{tr(t.games.title)}</h2>
              <p className="mt-2 max-w-xl text-ink-soft">{tr(t.games.sub)}</p>
            </div>
            <Link
              href="/games"
              className="inline-flex min-h-12 items-center rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash"
            >
              {tr(t.games.all)}
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {t.games.list.map((g) => (
              <li key={g.key}>
                <a href={`#play-${g.key}`} className="group flex h-full flex-col rounded-3xl border border-line bg-white p-4 hover:border-indigo">
                  <div className="grid aspect-square place-items-center overflow-hidden rounded-2xl bg-paper p-3">
                    <div className="w-full">
                      <GameArt k={g.key} />
                    </div>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold">{tr(g.name)}</h3>
                  <p className="text-sm text-ink-soft">{tr(g.d)}</p>
                  <ModeChips k={g.key} />
                  <span className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full bg-honey font-semibold text-ink group-hover:bg-[#ffb800]">
                    {tr(t.games.play)}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside aria-labelledby="board-title" className="rounded-3xl bg-ink p-6 text-white">
          <h3 id="board-title" className="font-display text-xl font-semibold">
            {tr(t.games.board)}
          </h3>
          <p className="text-sm text-white/60">{tr(t.games.resets)}</p>
          <ol className="mt-5 space-y-3">
            {leaderboard.map((p, i) => (
              <li key={i} className="flex items-center gap-3">
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-full font-bold ${
                    i === 0 ? "bg-honey text-ink" : "bg-white/10"
                  }`}
                >
                  {num(i + 1, lang)}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate font-semibold">{tr(p.name)}</span>
                  <span className="block text-xs text-white/60">{tr(p.cls)}</span>
                </span>
                <span className="font-display font-semibold tabular-nums">{num(p.score, lang)}</span>
              </li>
            ))}
          </ol>
        </aside>
      </div>
    </section>
  );
}

/* ---------- Showcase ---------- */
export function ShowcaseSection() {
  const { tr } = useHome();
  return (
    <section id="showcase" className="scroll-mt-20 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="display text-4xl font-bold sm:text-5xl">{tr(t.showcase.title)}</h2>
            <p className="mt-2 max-w-2xl text-ink-soft">{tr(t.showcase.sub)}</p>
          </div>
          <Link
            href="/showcase"
            className="inline-flex min-h-12 items-center rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash"
          >
            {tr(t.showcase.all)}
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
          {showcaseEntries.slice(0, 4).map((e) => (
            <li key={e.id}>
              <WinnerCard e={e} showScore />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- Parents ---------- */
const parentIcons = [
  "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0",
  "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6l7-3Zm-3 9l2 2 4-4",
  "M6 11V8a6 6 0 1 1 12 0v3M5 11h14v10H5z",
  "M7 3h10v18l-5-3-5 3V3Zm3 6h4",
];

export function ParentsSection() {
  const { tr } = useHome();
  const m = t.parents.mock;
  return (
    <section id="parents" aria-labelledby="parents-title" className="scroll-mt-20 bg-[#E3F2E9] py-16 sm:py-24">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1fr_1.15fr] lg:items-center">
        <div>
          <h2 id="parents-title" className="display text-5xl font-bold sm:text-6xl">
            {tr(t.parents.title)}
          </h2>
          <p className="mt-4 max-w-md text-xl text-ink/80">{tr(t.parents.sub)}</p>

          {/* What a parent actually sees: their children, each with a status */}
          <div className="mt-8 max-w-md rounded-3xl bg-white p-5 shadow-[0_20px_40px_-24px_rgba(31,90,62,0.45)]">
            <p className="text-sm font-semibold text-ink-soft">{tr(m.title)}</p>
            <ul className="mt-3 divide-y divide-line">
              {m.kids.map((k, i) => (
                <li key={i} className="flex items-center gap-3 py-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-leaf/15 font-bold text-leaf-ink">
                    {tr(k.name).slice(0, 1)}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-semibold">{tr(k.name)}</span>
                    <span className="block text-sm text-ink-soft">{tr(k.cls)}</span>
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-sm font-semibold ${
                      k.done ? "bg-leaf/10 text-leaf-ink" : "bg-alert/10 text-alert"
                    }`}
                  >
                    {k.done ? <CheckIcon className="size-3.5" /> : <ClockIcon className="size-3.5" />}
                    {tr(k.status)}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-2 flex items-start gap-2 border-t border-line pt-3 text-sm text-ink-soft">
              <LockIcon className="mt-0.5 size-4 shrink-0 text-leaf-ink" />
              {tr(m.private)}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/signup?as=parent" className="inline-flex min-h-13 items-center rounded-full bg-leaf-ink px-7 text-lg font-semibold text-white hover:bg-[#10543a]">
              {tr(t.parents.cta)}
            </Link>
            <a href="#faq" className="min-h-11 content-center font-semibold text-leaf-ink underline underline-offset-4">
              {tr(t.parents.faq)}
            </a>
          </div>
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {t.parents.points.map((p, i) => (
            <li key={i} className="rounded-3xl bg-white p-6">
              <span className="grid size-14 place-items-center rounded-2xl bg-leaf/10 text-leaf-ink">
                <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
                  <path d={parentIcons[i]} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold">{tr(p.t)}</h3>
              <p className="mt-1.5 text-ink-soft">{tr(p.d)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- B2B band ---------- */
function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-honey" aria-hidden>
      <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function B2BBand() {
  const { tr } = useHome();
  return (
    <section id="for-institutions" className="scroll-mt-16 bg-night py-16 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <h2 className="display max-w-3xl text-4xl font-bold sm:text-5xl">{tr(t.b2b.title)}</h2>
        <p className="mt-4 max-w-2xl text-lg text-white/75">{tr(t.b2b.sub)}</p>

        <div className="mt-12 grid gap-6 lg:grid-cols-[3fr_2fr]">
          <div className="rounded-3xl bg-white p-7 text-ink sm:p-9">
            <h3 className="font-display text-2xl font-semibold">{tr(t.b2b.inst.t)}</h3>
            <ul className="mt-5 space-y-3">
              {t.b2b.inst.points.map((p, i) => (
                <li key={i} className="flex gap-3">
                  <svg viewBox="0 0 20 20" className="mt-1 size-5 shrink-0 text-indigo" aria-hidden>
                    <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {tr(p)}
                </li>
              ))}
            </ul>
            <Link href="/pricing?for=institutions" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink">
              {tr(t.b2b.inst.cta)}
            </Link>
          </div>

          <div className="rounded-3xl border border-white/20 p-7 sm:p-9">
            <h3 className="font-display text-2xl font-semibold">{tr(t.b2b.brand.t)}</h3>
            <ul className="mt-5 space-y-3 text-white/85">
              {t.b2b.brand.points.map((p, i) => (
                <li key={i} className="flex gap-3">
                  <Check />
                  {tr(p)}
                </li>
              ))}
            </ul>
            <Link href="/partners" className="mt-8 inline-flex min-h-12 items-center rounded-full bg-honey px-6 font-semibold text-ink hover:bg-[#ffb800]">
              {tr(t.b2b.brand.cta)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
export function FaqSection() {
  const { tr } = useHome();
  return (
    <section id="faq" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_2fr]">
        {/* The heading stays in view while you read down the questions (desktop) */}
        <h2 className="display self-start text-4xl font-bold sm:text-5xl lg:sticky lg:top-24">{tr(t.faq.title)}</h2>
        <FaqList items={t.faq.items} />
      </div>
    </section>
  );
}

/**
 * Questions as separate cards; the open one is highlighted so you always see where you are.
 * The first starts open, so the pattern is obvious at a glance.
 */
export function FaqList({ items }: { items: readonly { q: L; a: L }[] }) {
  const { tr } = useHome();
  return (
    <Accordion.Root defaultValue={[0]} className="space-y-3">
      {items.map((f, i) => (
        <Accordion.Item
          key={i}
          value={i}
          className="rounded-2xl border border-line bg-white transition-colors hover:border-indigo/40 data-[open]:border-indigo data-[open]:bg-indigo-wash"
        >
          <Accordion.Header>
            <Accordion.Trigger className="group flex w-full items-center justify-between gap-6 px-5 py-5 text-left font-display text-xl font-semibold sm:px-6">
              {tr(f.q)}
              <span
                aria-hidden
                className="grid size-9 shrink-0 place-items-center rounded-full bg-indigo-wash text-lg text-indigo-ink transition-transform group-data-[panel-open]:rotate-45 group-data-[panel-open]:bg-indigo group-data-[panel-open]:text-white"
              >
                +
              </span>
            </Accordion.Trigger>
          </Accordion.Header>
          <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 data-[ending-style]:h-0 data-[starting-style]:h-0">
            <p className="max-w-2xl px-5 pb-5 text-ink/80 sm:px-6">{tr(f.a)}</p>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}

/* ---------- Final CTA + footer ---------- */
/** One big line, one big button, then a scene of rewards with a child peeking out of a phone. */
export function FinalCta() {
  const { tr } = useHome();
  return (
    <section id="join" aria-labelledby="final-title" className="overflow-hidden bg-white pt-16 text-center sm:pt-24">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <h2 id="final-title" className="display text-5xl font-bold text-indigo sm:text-6xl lg:text-7xl">
          {tr(t.final.title)}
        </h2>
        <p className="mx-auto mt-4 max-w-md text-lg text-ink-soft">{tr(t.final.sub)}</p>
        <Link
          href="/signup"
          className="mt-8 inline-flex min-h-14 w-full max-w-xs items-center justify-center rounded-2xl bg-indigo px-10 text-lg font-bold text-white shadow-[0_5px_0_0_var(--color-indigo-ink)] transition-[transform,box-shadow] hover:bg-[#7573f3] active:translate-y-[3px] active:shadow-[0_2px_0_0_var(--color-indigo-ink)] sm:w-auto"
        >
          {tr(t.nav.join)}
        </Link>
      </div>
      {/* The scene is capped at 1280px so it is never cropped on big screens; the hills run on to the screen edges */}
      <div className="relative mt-2 h-60 sm:h-72 lg:h-80 xl:h-96">
        <div aria-hidden className="absolute bottom-0 left-0 h-[32.2%] w-[max(0px,calc((100%-1280px)/2))] bg-indigo" />
        <div aria-hidden className="absolute right-0 bottom-0 h-[32.2%] w-[max(0px,calc((100%-1280px)/2))] bg-indigo" />
        <div aria-hidden className="absolute bottom-0 left-0 h-[20%] w-[max(0px,calc((100%-1280px)/2))] bg-indigo-ink" />
        <div aria-hidden className="absolute right-0 bottom-0 h-[20%] w-[max(0px,calc((100%-1280px)/2))] bg-indigo-ink" />
        <div className="relative mx-auto h-full max-w-[1280px]">
          <RewardScene label={tr(t.final.alt)} />
        </div>
      </div>
    </section>
  );
}

const socials = [
  { name: "Facebook", href: "#", d: "M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z" },
  { name: "YouTube", href: "#", d: "M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" },
  { name: "Instagram", href: "#", d: "M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2Zm0 4.6a5.2 5.2 0 1 0 0 10.4 5.2 5.2 0 0 0 0-10.4Zm0 8.6a3.4 3.4 0 1 1 0-6.8 3.4 3.4 0 0 1 0 6.8Zm5.4-9.9a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4Z" },
  { name: "LinkedIn", href: "#", d: "M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6h.1a3.8 3.8 0 0 1 3.4-1.9c3.6 0 4.3 2.4 4.3 5.5v6.3ZM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM7.1 20.5H3.6V9h3.5v11.5Z" },
];

export function SiteFooter() {
  const { tr } = useHome();
  return (
    <footer className="border-t border-line bg-white pb-24 lg:pb-0">
      {/* Phones: brand on its own row, then the three link groups side by side */}
      <div className="mx-auto grid max-w-7xl grid-cols-3 gap-x-4 gap-y-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:gap-10">
        <div className="col-span-3 md:col-span-1">
          <Logo className="h-9" />
          <p className="mt-3 max-w-xs text-ink-soft">{tr(t.footer.tag)}</p>
          <p className="mt-5 text-sm font-semibold text-ink">{tr(t.footer.follow)}</p>
          {/* Links are placeholders until the founder shares the official pages */}
          <ul className="mt-2 flex gap-2">
            {socials.map((so) => (
              <li key={so.name}>
                <a
                  href={so.href}
                  aria-label={so.name}
                  className="grid size-11 place-items-center rounded-full bg-indigo-wash text-indigo-ink hover:bg-indigo hover:text-white"
                >
                  <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                    <path d={so.d} fill="currentColor" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </div>
        {t.footer.cols.map((c, i) => (
          <nav key={i} aria-label={tr(c.t)}>
            <h3 className="font-semibold">{tr(c.t)}</h3>
            <ul className="mt-2 space-y-1 sm:mt-3">
              {c.links.map((l, j) => (
                <li key={j}>
                  <a href="#" className="block py-1 text-sm leading-snug text-ink-soft hover:text-ink sm:text-base">
                    {tr(l)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-5 text-sm text-ink-soft sm:px-6">
          <span>{tr(t.footer.legal)}</span>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-ink">{tr(t.footer.terms)}</a>
            <a href="#" className="hover:text-ink">{tr(t.footer.privacy)}</a>
            <LangToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ---------- Mobile bottom tab bar ---------- */
export function MobileTabBar() {
  const { tr } = useHome();
  const pathname = usePathname();
  // Contest detail pages have their own sticky join bar; only one bar at the bottom.
  if (pathname.startsWith("/contests/")) return null;
  const items = [
    { href: "/", label: t.nav.home, d: "M4 11l8-7 8 7v9h-5v-6H9v6H4z" },
    { href: "/contests", label: t.nav.contests, d: "M8 4h8v4a4 4 0 0 1-8 0V4Zm-3 1h3v2a3 3 0 0 1-3-2Zm14 0h-3v2a3 3 0 0 0 3-2ZM12 12v5m-4 3h8" },
    { href: "/games", label: t.nav.games, d: "M6 8h12a3 3 0 0 1 3 3v3a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-3a3 3 0 0 1 3-3Zm2 3v3m-1.5-1.5h3M16 12h.01M18 14h.01" },
    { href: "/me", label: t.nav.profile, d: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm-7 8a7 7 0 0 1 14 0" },
  ];
  return (
    <nav aria-label="Quick" className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <ul className="grid grid-cols-4">
        {items.map((it) => (
          <li key={it.href}>
            <Link href={it.href} className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-medium text-ink-soft hover:text-indigo-ink">
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
                <path d={it.d} stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {tr(it.label)}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
