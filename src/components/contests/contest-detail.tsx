"use client";

import { Accordion } from "@base-ui/react/accordion";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ContestCard } from "@/components/home/contest-card";
import { PosterArt } from "@/components/home/poster-art";
import { aboutCopy, ages, contestAbout, contestFacts, contestPage as cp, contests, dateLabel, detail, formats, num, roundInfo, statusOf, formatGuides, submit as submitCopy, t, type Contest, type L } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { BookIcon, CalendarIcon, ClockIcon, DocIcon, FormatIcon, HandshakeIcon, HeadphonesIcon, LayersIcon, PlayIcon, TeamIcon, TrophyIcon } from "@/components/icons";
import { JoinDialog, joinLabel } from "./join-dialog";
import { Scorecard } from "./scorecard";
import { Winners } from "./winner-entry";

export function ContestDetail({ id }: { id: string }) {
  const { tr, lang } = useHome();
  const c = contests.find((x) => x.id === id)!;
  const status = statusOf(c);
  const guide = formatGuides[c.format];
  const [joinOpen, setJoinOpen] = useState(false);
  const [reminded, setReminded] = useState(false);

  const ageLabel = c.ages.map((a) => ages.find((x) => x.key === a)!.label[lang]).join(", ");
  const fee = c.fee === 0 ? tr(t.contests.free) : `৳${num(c.fee, lang)}`;
  const urgent = status === "open" && c.daysLeft <= 2;
  const daysText = (d: number) => (d <= 1 && status === "open" ? tr(t.contests.lastDay) : `${num(d, lang)} ${tr(t.contests.daysLeft)}`);

  const deadline =
    status === "open"
      ? { label: tr(detail.facts.deadline), value: daysText(c.daysLeft) }
      : status === "upcoming"
        ? { label: tr(detail.facts.opens), value: `${num(c.startsIn ?? 0, lang)} ${tr(detail.inDays)}` }
        : { label: tr(detail.facts.deadline), value: tr(detail.facts.ended) };

  const facts: { label: string; value: string; tone?: string; sub?: string }[] = [
    { label: tr(detail.facts.age), value: ageLabel },
    {
      label: tr(detail.facts.fee),
      value: fee,
      tone: c.fee === 0 ? "free" : undefined,
      // Free because a sponsor pays; say who (trust: "free" shouldn't read like a catch)
      sub: c.sponsor ? `${tr(detail.sponsor.by)} ${tr(c.sponsor)}` : undefined,
    },
    { ...deadline, tone: urgent ? "urgent" : undefined },
    { label: tr(detail.facts.prize), value: tr(c.prize) },
  ];

  const ended = status === "ended";
  const sections: (keyof typeof detail.sections)[] = [
    ...(ended ? (["winners"] as const) : []),
    "overview",
    "eligibility",
    "rounds",
    "details",
    "rules",
    "judging",
  ];
  const active = useActiveSection(sections);
  const tabRow = useRef<HTMLUListElement>(null);
  // On a phone the row scrolls sideways; keep the marked tab in view
  useEffect(() => {
    const row = tabRow.current;
    const tab = row?.querySelector<HTMLElement>("[aria-current]");
    if (!row || !tab) return;
    const offset = tab.getBoundingClientRect().left - row.getBoundingClientRect().left;
    row.scrollTo({ left: row.scrollLeft + offset - (row.clientWidth - tab.offsetWidth) / 2 });
  }, [active]);

  const primary =
    status === "open" ? (
      <button
        type="button"
        onClick={() => setJoinOpen(true)}
        className="min-h-13 w-full rounded-full bg-indigo px-6 text-lg font-semibold text-white hover:bg-indigo-ink"
      >
        {joinLabel(c, tr, lang)}
      </button>
    ) : status === "upcoming" ? (
      <button
        type="button"
        onClick={() => setReminded(true)}
        aria-pressed={reminded}
        className="min-h-13 w-full rounded-full border-2 border-indigo px-6 text-lg font-semibold text-indigo-ink hover:bg-indigo-wash aria-pressed:border-leaf aria-pressed:text-leaf-ink"
      >
        {reminded ? `✓ ${tr(detail.cta.reminded)}` : tr(detail.cta.remind)}
      </button>
    ) : null;

  const similar = contests
    .filter((x) => x.id !== c.id && statusOf(x) === "open" && (x.cat === c.cat || x.ages.some((a) => c.ages.includes(a))))
    .sort((a, b) => Number(b.cat === c.cat) - Number(a.cat === c.cat))
    .slice(0, 4);

  return (
    <main className={ended ? "pb-16" : "pb-28 lg:pb-16"}>
      {/* ---------- Top: poster + the four answers ---------- */}
      <div className="mx-auto max-w-7xl px-4 pt-6 sm:px-6">
        <Link href="/contests" className="inline-flex min-h-11 items-center gap-1.5 font-medium text-ink-soft hover:text-ink">
          <span aria-hidden>‹</span> {tr(detail.back)}
        </Link>

        {/* grid-cols-1 = minmax(0,1fr): Safari otherwise lets the drawing widen the column past the screen */}
        <div className="mt-4 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,26rem)_1fr] lg:items-center">
          <div
            className={`relative aspect-[4/3] rounded-3xl ${status === "ended" ? "saturate-[.35]" : ""}`}
            style={{ background: c.poster.bg }}
          >
            <div className="absolute inset-10">
              <PosterArt shape={c.poster.shape} ink={c.poster.ink} />
            </div>
          </div>

          <div>
            <p className="flex flex-wrap items-center gap-2 text-ink-soft">
              <span className="grid size-8 place-items-center rounded-full bg-indigo-wash text-sm font-bold text-indigo-ink">{c.orgInitial}</span>
              <span className="font-medium text-ink">{tr(c.org)}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-leaf/10 px-2.5 py-0.5 text-xs font-semibold text-leaf-ink">
                <svg viewBox="0 0 20 20" className="size-3.5" aria-hidden>
                  <path d="M4 10l4 4 8-8" stroke="currentColor" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                {tr(detail.verified)}
              </span>
            </p>
            {c.sponsor && (
              <p className="mt-2 flex items-start gap-2 text-sm text-ink-soft">
                <HandshakeIcon className="mt-0.5 size-4 shrink-0 text-indigo-ink" />
                <span>
                  {tr(detail.sponsor.by)} <span className="font-semibold text-ink">{tr(c.sponsor)}</span>
                  {lang === "bn" ? "। " : ". "}
                  {tr(detail.sponsor.note)}
                </span>
              </p>
            )}
            <h1 className="display mt-3 text-4xl font-bold sm:text-5xl">{tr(c.title)}</h1>

            <dl className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-4">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className={`rounded-2xl border p-4 ${
                    f.tone === "free" ? "border-honey bg-honey-wash" : f.tone === "urgent" ? "border-alert/30 bg-alert/5" : "border-line bg-white"
                  }`}
                >
                  <dt className="text-sm text-ink-soft">{f.label}</dt>
                  <dd className={`mt-1 font-display text-lg leading-snug font-semibold ${f.tone === "urgent" ? "text-alert" : ""}`}>{f.value}</dd>
                  {f.sub && <dd className="mt-0.5 text-xs text-honey-ink">{f.sub}</dd>}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      {/* ---------- Section shortcuts ---------- */}
      <nav aria-label={tr(detail.sections.overview)} className="sticky top-16 z-30 mt-10 border-y border-line bg-paper/95 backdrop-blur">
        <ul ref={tabRow} className="no-scrollbar mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 sm:px-6">
          {sections.map((s) => (
            <li key={s}>
              <a
                href={`#${s}`}
                aria-current={active === s ? "true" : undefined}
                className="flex min-h-12 shrink-0 items-center border-b-[3px] border-transparent px-3 font-medium whitespace-nowrap text-ink-soft hover:text-ink aria-[current]:border-indigo aria-[current]:font-semibold aria-[current]:text-indigo-ink"
              >
                {tr(detail.sections[s])}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      {/* A finished contest has nothing left to join, so the results get the full width */}
      <div className={`mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pt-10 sm:px-6 ${ended ? "" : "lg:grid-cols-[minmax(0,1fr)_22rem]"}`}>
        <div className="min-w-0 space-y-14">
          {ended && (
            <Section id="winners" title={tr(detail.sections.winners)}>
              <Winners c={c} />
            </Section>
          )}
          {ended && (
            <Section id="scorecard" title={tr(detail.scorecard.title)}>
              <Scorecard c={c} />
            </Section>
          )}

          <Section id="overview" title={tr(detail.sections.overview)}>
            <Overview c={c} />
            <HowToSubmit c={c} join={primary} />
          </Section>

          <Section id="eligibility" title={tr(detail.sections.eligibility)}>
            <Eligibility c={c} ageLabel={ageLabel} fee={fee} />
          </Section>

          <Section id="rounds" title={tr(detail.sections.rounds)}>
            {c.round ? (
              <Rounds c={c} />
            ) : (
              <>
                <p className="mb-6 text-ink-soft">{tr(cp.singleRound)}</p>
                <Timeline c={c} />
              </>
            )}
          </Section>

          <About c={c} />

          <Section id="rules" title={tr(detail.sections.rules)}>
            <ul className="max-w-[65ch] space-y-3">
              {guide.rules.map((r, i) => (
                <li key={i} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-full bg-indigo" />
                  {tr(r)}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="judging" title={tr(detail.sections.judging)}>
            <p className="max-w-[65ch] text-ink-soft">{tr(detail.rubricNote)}</p>
            <Rubric guide={guide} />
          </Section>

          <Section id="faq" title={tr(detail.sections.faq)}>
            <Accordion.Root className="divide-y divide-line border-y border-line">
              {detail.faq.map((f, i) => (
                <Accordion.Item key={i}>
                  <Accordion.Header>
                    <Accordion.Trigger className="group flex min-h-14 w-full items-center justify-between gap-6 py-4 text-left font-semibold">
                      {tr(f.q)}
                      <span aria-hidden className="grid size-8 shrink-0 place-items-center rounded-full bg-indigo-wash text-indigo-ink transition-transform group-data-[panel-open]:rotate-45">
                        +
                      </span>
                    </Accordion.Trigger>
                  </Accordion.Header>
                  <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 data-[ending-style]:h-0 data-[starting-style]:h-0">
                    <p className="pb-4 text-ink-soft">{tr(f.a)}</p>
                  </Accordion.Panel>
                </Accordion.Item>
              ))}
            </Accordion.Root>
          </Section>
        </div>

        {/* ---------- Sticky action card (desktop) ---------- */}
        {!ended && (
          <aside className="hidden lg:block">
            <div className="sticky top-36 rounded-3xl border border-line bg-white p-6">
              <div className="flex items-baseline justify-between">
                <span className="font-display text-3xl font-bold">{fee}</span>
                {status === "open" && (
                  <span className={urgent ? "font-semibold text-alert" : "text-ink-soft"}>{daysText(c.daysLeft)}</span>
                )}
              </div>
              {c.joined > 0 && (
                <p className="mt-1 text-sm text-ink-soft">
                  {num(c.joined, lang)} {tr(detail.sidebar.joined)}
                </p>
              )}
              <div className="mt-5">{primary}</div>
              <ShareRow title={tr(c.title)} />
            </div>
          </aside>
        )}
      </div>

      {similar.length > 0 && (
        <section className="mx-auto mt-20 max-w-7xl px-4 sm:px-6">
          <h2 className="font-display text-3xl font-semibold">{tr(detail.similar)}</h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {similar.map((s) => (
              <li key={s.id}>
                <ContestCard c={s} />
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* ---------- Sticky action bar (mobile) ---------- */}
      {!ended && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur lg:hidden">
          <div className="flex items-center gap-4">
            <div className="shrink-0">
              <p className="font-display text-xl leading-none font-bold">{fee}</p>
              {status === "open" && <p className={`mt-1 text-sm ${urgent ? "font-semibold text-alert" : "text-ink-soft"}`}>{daysText(c.daysLeft)}</p>}
            </div>
            <div className="flex-1">{primary}</div>
          </div>
        </div>
      )}

      {status === "open" && <JoinDialog c={c} open={joinOpen} onOpenChange={setJoinOpen} />}
    </main>
  );
}

/** Which section is under the sticky bar, so the matching tab can be marked. */
function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(" ");
  useEffect(() => {
    const list = key.split(" ");
    const update = () => {
      let current = list[0];
      for (const id of list) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [key]);
  return active;
}

/** The contest at a glance: how far along it is, who's in, and the two date ranges. */
function Overview({ c }: { c: Contest }) {
  const { tr, lang } = useHome();
  const f = contestFacts(c);
  const counts = [
    { Icon: LayersIcon, label: cp.roundsDone, value: `${num(f.done, lang)}/${num(f.of, lang)}` },
    { Icon: TeamIcon, label: cp.enrolled, value: num(f.enrolled, lang) },
    { Icon: DocIcon, label: cp.submissions, value: num(f.submissions, lang) },
  ];
  const periods = [
    { Icon: CalendarIcon, label: cp.duration, from: dateLabel(f.start, lang, "00:00"), to: dateLabel(f.end, lang, "23:59"), extended: false },
    { Icon: ClockIcon, label: cp.enrollment, from: dateLabel(f.start, lang, "00:00"), to: dateLabel(f.enrollEnd, lang, "14:00"), extended: f.extended },
  ];
  return (
    <>
      <dl className="grid grid-cols-3 gap-3">
        {counts.map(({ Icon, label, value }) => (
          <div key={label.en} className="rounded-2xl border border-line bg-white p-3 sm:p-5">
            <Icon className="size-5 text-indigo-ink" />
            <dt className="mt-2 text-sm leading-snug text-ink-soft">{tr(label)}</dt>
            <dd className="font-display text-2xl font-bold tabular-nums sm:text-3xl">{value}</dd>
          </div>
        ))}
      </dl>
      <dl className="mt-3 grid gap-3 md:grid-cols-2">
        {periods.map(({ Icon, label, from, to, extended }) => (
          <div key={label.en} className="flex gap-3 rounded-2xl border border-line bg-white p-4 sm:p-5">
            <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-indigo-wash text-indigo-ink">
              <Icon className="size-5" />
            </span>
            <div className="min-w-0">
              <dt className="flex flex-wrap items-center gap-2 text-sm text-ink-soft">
                {tr(label)}
                {extended && <span className="rounded-full bg-indigo-wash px-2 py-0.5 text-xs font-semibold text-indigo-ink">{tr(cp.extended)}</span>}
              </dt>
              <dd className="mt-1 font-semibold">
                <span className="block">{from} –</span>
                <span className="block">{to}</span>
              </dd>
            </div>
          </div>
        ))}
      </dl>
      <p className="mt-2 text-xs text-ink-soft">{tr(cp.sample)}</p>
    </>
  );
}

/**
 * The steps, then the one button that acts on them. Upload contests open the submission form
 * (visitors log in first and come straight back to it); quizzes and debates have nothing to
 * upload, so they keep the join button.
 */
function HowToSubmit({ c, join }: { c: Contest; join: React.ReactNode }) {
  const { tr, lang, user } = useHome();
  const guide = formatGuides[c.format];
  const status = statusOf(c);
  const form = `/contests/${c.id}/submit`;
  return (
    <div className="mt-6 rounded-3xl border border-line bg-white p-5 sm:p-7">
      <h3 className="font-display text-2xl font-semibold">{tr(cp.howTitle)}</h3>
      <ol className="mt-4 grid gap-4 sm:grid-cols-3">
        {guide.steps.map((s, i) => (
          <li key={i} className="flex gap-3 sm:flex-col">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo font-display font-bold text-white">{num(i + 1, lang)}</span>
            <span className="font-medium">{tr(s)}</span>
          </li>
        ))}
      </ol>
      <div className="mt-6 border-t border-line pt-5">
        {status === "ended" ? (
          <p className="font-medium text-ink-soft">{tr(cp.closed)}</p>
        ) : status === "upcoming" ? (
          <p className="font-medium text-ink-soft">{tr(cp.opensIn).replace("{n}", num(c.startsIn ?? 0, lang))}</p>
        ) : c.format === "debate" ? (
          <div className="max-w-sm">
            <p className="mb-3 text-ink-soft">{tr(submitCopy.noUpload.debate.body)}</p>
            {join}
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Link
              href={user ? form : `/login?next=${encodeURIComponent(form)}`}
              className="flex min-h-13 w-full items-center justify-center rounded-full bg-indigo px-10 text-lg font-semibold text-white hover:bg-indigo-ink sm:w-auto"
            >
              {tr(c.format === "quiz" ? cp.quizBtn : cp.submitBtn)}
            </Link>
            {!user && <p className="text-sm text-ink-soft">{tr(cp.loginFirst)}</p>}
          </div>
        )}
      </div>
    </div>
  );
}

function Eligibility({ c, ageLabel, fee }: { c: Contest; ageLabel: string; fee: string }) {
  const { tr } = useHome();
  const young = c.ages.some((a) => a === "pre" || a === "p1");
  const older = c.ages.some((a) => a !== "pre" && a !== "p1");
  return (
    <Facts
      rows={[
        { label: cp.who, value: ageLabel },
        { label: cp.fee, value: c.sponsor ? `${fee} · ${tr(detail.sponsor.by)} ${tr(c.sponsor)}` : fee },
        { label: cp.take, value: tr(c.format === "debate" ? cp.team : cp.solo) },
        { label: cp.account, value: [young && tr(cp.parentAccount), older && tr(cp.ownAccount)].filter(Boolean).join(" · ") },
      ]}
    />
  );
}

function Facts({ rows }: { rows: { label: L; value: string }[] }) {
  const { tr } = useHome();
  return (
    <dl className="mt-5 max-w-2xl divide-y divide-line border-y border-line first:mt-0">
      {rows.map((x) => (
        <div key={x.label.en} className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]">
          <dt className="font-semibold">{tr(x.label)}</dt>
          <dd>{x.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/**
 * The organiser's full write-up in one tinted card: a few opening lines, then headed blocks.
 * It starts folded so the rules and judging below stay within reach.
 */
function About({ c }: { c: Contest }) {
  const { tr, lang } = useHome();
  const [open, setOpen] = useState(false);
  const { intro, blocks } = contestAbout(c);
  const toggle = () => {
    // folding a long text would otherwise leave the reader far below the card
    if (open) document.getElementById("details")?.scrollIntoView();
    setOpen(!open);
  };

  return (
    <section id="details" aria-labelledby="about-title" className="scroll-mt-32 rounded-3xl border border-indigo/15 bg-indigo-wash/70 p-5 sm:p-8">
      <h2 id="about-title" className="flex items-center gap-3 font-display text-2xl font-semibold sm:text-3xl">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white text-indigo-ink">
          <DocIcon className="size-5" />
        </span>
        {tr(aboutCopy.title)}
      </h2>

      <div id="about-body" className={`relative mt-5 ${open ? "" : "max-h-80 overflow-hidden [mask-image:linear-gradient(#000_60%,transparent)]"}`}>
        <p className="font-semibold">“{tr(c.title)}”</p>
        {intro.map((line, i) => (
          <p key={i} className={i === 0 ? "mt-1" : ""}>
            {tr(line)}
          </p>
        ))}

        {blocks.map((block) => (
          <div key={block.h.en} className="mt-7">
            <h3 className="font-display text-xl font-bold">{tr(block.h)}</h3>
            {block.note && <p className="mt-1">{tr(block.note)}</p>}
            <ul className={`mt-1.5 space-y-1 ${block.strong ? "font-semibold" : "pl-5 sm:pl-10"}`}>
              {block.items.map((item, i) => (
                <li key={i}>{num(tr(item), lang)}</li>
              ))}
            </ul>
          </div>
        ))}
        <p className="mt-6 text-sm text-ink-soft">{tr(cp.sample)}</p>
      </div>

      <div className="mt-3 text-center">
        <button
          type="button"
          onClick={toggle}
          aria-expanded={open}
          aria-controls="about-body"
          className="inline-flex min-h-12 items-center gap-1.5 rounded-full px-5 font-semibold text-indigo-ink hover:bg-white"
        >
          {tr(open ? aboutCopy.less : aboutCopy.more)}
          <svg viewBox="0 0 24 24" className={`size-4 ${open ? "rotate-180" : ""}`} aria-hidden>
            <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
}

/** The published 1–7 rubric: the scale once, then what a 7 means for each criterion. */
function Rubric({ guide }: { guide: (typeof formatGuides)[keyof typeof formatGuides] }) {
  const { tr, lang } = useHome();
  return (
    <div className="mt-5 max-w-2xl">
      <div aria-hidden className="grid grid-cols-7 gap-1 text-center text-sm font-semibold">
        {Array.from({ length: 7 }, (_, n) => (
          <span
            key={n}
            className={`rounded-lg py-1.5 ${n === 6 ? "bg-indigo-ink text-white" : n >= 4 ? "bg-indigo text-white" : n >= 2 ? "bg-indigo/25 text-indigo-ink" : "bg-indigo-wash text-indigo-ink"}`}
          >
            {num(n + 1, lang)}
          </span>
        ))}
      </div>
      <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-soft">
        {detail.bands.map((b, i) => (
          <span key={i}>{tr(b)}</span>
        ))}
      </p>

      <ul className="mt-6 divide-y divide-line border-y border-line">
        {guide.rubric.map((r, i) => (
          <li key={i} className="py-4">
            <div className="flex items-baseline justify-between gap-4">
              <span className="font-semibold">{tr(r.name)}</span>
              <span className="shrink-0 text-sm text-ink-soft tabular-nums">
                {tr(detail.weight)} {num(r.weight, lang)}%
              </span>
            </div>
            <div className="mt-2 h-1.5 rounded-full bg-line" aria-hidden>
              <div className="h-full rounded-full bg-indigo" style={{ width: `${r.weight}%` }} />
            </div>
            <p className="mt-2 text-sm">
              <span className="font-semibold text-indigo-ink">{tr(detail.topLabel)}</span> {tr(r.top)}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Multi-round journey: inquiry, then feedback and improvement, then the finale, read top to bottom.
 * A line joins the rounds; the one running now starts open and shows everything about it:
 * what to submit, the timeline, who moves on, learning resources and judges.
 */
function Rounds({ c }: { c: Contest }) {
  const { tr, lang } = useHome();
  const status = statusOf(c);
  const now = c.round!.now;
  const stateOf = (n: number) => (status === "ended" || n < now ? "done" : n === now && status === "open" ? "now" : "next");

  return (
    <Accordion.Root multiple defaultValue={[Math.min(now, detail.rounds.length) - 1]}>
      {detail.rounds.map((r, i) => {
        const info = roundInfo.list[i];
        const state = stateOf(i + 1);
        return (
          <Accordion.Item key={i} value={i} className="relative pb-4 pl-12 last:pb-0 sm:pl-16">
            {i < detail.rounds.length - 1 && <span aria-hidden className={`absolute top-14 bottom-0 left-[1.1rem] w-1 rounded-full sm:left-[1.35rem] ${state === "done" ? "bg-indigo" : "bg-line"}`} />}
            <span
              aria-hidden
              className={`absolute top-3 left-0 grid size-10 place-items-center rounded-full font-display text-lg font-bold sm:size-12 ${
                state === "next" ? "border-2 border-line bg-white text-ink-soft" : "bg-indigo text-white"
              }`}
            >
              {state === "done" ? "✓" : num(i + 1, lang)}
            </span>
            <div className="rounded-3xl border border-line bg-white has-[[data-panel-open]]:border-indigo/40">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-16 w-full items-center gap-3 rounded-3xl px-4 py-3 text-left sm:px-6">
                  <span className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="font-display text-lg font-semibold sm:text-xl">
                      {tr(roundInfo.round)} {num(i + 1, lang)}: {tr(r.t)}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        state === "now" ? "bg-honey text-ink" : state === "done" ? "bg-leaf/10 text-leaf-ink" : "bg-line text-ink-soft"
                      }`}
                    >
                      {tr(detail.roundState[state])}
                    </span>
                  </span>
                  <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-indigo-ink group-data-[panel-open]:rotate-180" aria-hidden>
                    <path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Panel className="h-[var(--accordion-panel-height)] overflow-hidden transition-[height] duration-200 data-[ending-style]:h-0 data-[starting-style]:h-0">
                <div className="border-t border-line px-4 py-5 sm:px-6">
                  <p className="mb-3 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-indigo-wash px-2.5 py-0.5 text-sm font-semibold text-indigo-ink">
                      <FormatIcon format={c.format} className="size-3.5" />
                      {tr(formats[c.format].label)}
                    </span>
                    <span className="rounded-full bg-paper px-2.5 py-0.5 text-sm font-semibold text-ink-soft">{tr(roundInfo.judgedHow)}</span>
                  </p>
            <p className="max-w-[65ch] text-ink-soft">{tr(r.d)}</p>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold text-ink-soft">{tr(roundInfo.submitWhat)}</p>
                  <p className="mt-1 text-lg font-medium">{tr(info.what)}</p>
                </div>
                <div className="flex items-center gap-3 rounded-2xl bg-honey-wash p-4">
                  <TrophyIcon className="size-6 shrink-0 text-honey-ink" />
                  <p>
                    <span className="block text-sm text-honey-ink">{tr(roundInfo.advance)}</span>
                    <span className="font-display text-xl font-semibold">{tr(info.advance)}</span>
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-soft">{tr(roundInfo.resources)}</p>
                  <ul className="mt-2 space-y-2">
                    {info.resources.map((res, k) => (
                      <li key={k} className="flex items-center gap-3 rounded-xl border border-line p-3">
                        <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-indigo-wash text-indigo-ink">
                          {res.kind === "video" ? <PlayIcon className="size-4" /> : <BookIcon className="size-4" />}
                        </span>
                        <span className="font-medium">{tr(res.t)}</span>
                      </li>
                    ))}
                  </ul>
                  {i === 1 && (
                    <p className="mt-3 flex gap-2 rounded-xl bg-indigo-wash p-3 text-sm text-indigo-ink">
                      <HeadphonesIcon className="mt-0.5 size-4 shrink-0" />
                      {tr(detail.clinic)}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-5">
                <div>
                  <p className="text-sm font-semibold text-ink-soft">{tr(roundInfo.timeline)}</p>
                  <ol className="mt-2 space-y-2">
                    {(
                      [
                        [roundInfo.submit, info.submit],
                        [roundInfo.judging, info.judging],
                        [roundInfo.results, info.results],
                      ] as const
                    ).map(([k, v], j) => (
                      <li
                        key={j}
                        className={`flex items-center gap-3 rounded-xl border-l-4 bg-paper px-3 py-2.5 ${
                          state === "done" || (state === "now" && j === 0) ? "border-indigo" : "border-line"
                        }`}
                      >
                        <ClockIcon className="size-4 shrink-0 text-indigo-ink" />
                        <span>
                          <span className="block text-xs text-ink-soft">{tr(k)}</span>
                          <span className="font-semibold">{tr(v)}</span>
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink-soft">{tr(roundInfo.judges)}</p>
                  <ul className="mt-2 space-y-2">
                    {info.judges.map((j, k) => (
                      <li key={k} className="flex items-center gap-3">
                        <span className="grid size-10 shrink-0 place-items-center rounded-full bg-indigo-wash font-display font-bold text-indigo-ink">
                          {tr(j.name).slice(0, 1)}
                        </span>
                        <span>
                          <span className="block font-semibold">{tr(j.name)}</span>
                          <span className="block text-sm text-ink-soft">{tr(j.role)}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <p className="mt-5 text-xs text-ink-soft">{tr(roundInfo.sample)}</p>
                </div>
              </Accordion.Panel>
            </div>
          </Accordion.Item>
        );
      })}
    </Accordion.Root>
  );
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-32">
      <h2 className="mb-5 font-display text-3xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

/** A real sequence, so it is numbered. Offsets are relative to today. */
function Timeline({ c }: { c: Contest }) {
  const { tr, lang } = useHome();
  const status = statusOf(c);
  const start = status === "upcoming" ? (c.startsIn ?? 0) : 0;
  const end = status === "upcoming" ? start + c.daysLeft : c.daysLeft;
  const offsets = [start, end, end + 1, end + 7, end + 10];
  const current = status === "ended" ? 5 : status === "upcoming" ? 0 : 1;

  return (
    <ol className="relative max-w-xl">
      {detail.timeline.map((label, i) => {
        const done = i < current;
        const now = i === current && status === "open";
        const when =
          status === "ended" || done
            ? tr(detail.when.done)
            : now
              ? `${tr(detail.when.now)}: ${c.daysLeft <= 1 ? tr(t.contests.lastDay) : `${num(c.daysLeft, lang)} ${tr(t.contests.daysLeft)}`}`
              : `${num(offsets[i], lang)} ${tr(detail.when.days)}`;
        return (
          <li key={i} className="relative flex gap-4 pb-7 last:pb-0">
            {i < detail.timeline.length - 1 && <span aria-hidden className={`absolute top-10 left-5 h-[calc(100%-2.5rem)] w-0.5 ${done ? "bg-indigo" : "bg-line"}`} />}
            <span
              className={`grid size-10 shrink-0 place-items-center rounded-full font-display font-bold ${
                done ? "bg-indigo text-white" : now ? "bg-honey text-ink ring-4 ring-honey/30" : "border-2 border-line bg-white text-ink-soft"
              }`}
            >
              {done ? "✓" : num(i + 1, lang)}
            </span>
            <div className="pt-1.5">
              <p className={`font-semibold ${!done && !now ? "text-ink-soft" : ""}`}>{tr(label)}</p>
              <p className={`text-sm ${now ? "font-semibold text-alert" : "text-ink-soft"}`}>{when}</p>
            </div>
          </li>
        );
      })}
    </ol>
  );
}

function ShareRow({ title }: { title: string }) {
  const { tr } = useHome();
  const [url, setUrl] = useState("");
  const [copied, setCopied] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL is only known in the browser
  useEffect(() => setUrl(window.location.href), []);

  return (
    <div className="mt-4 grid grid-cols-2 gap-2">
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="col-span-2 flex min-h-11 items-center justify-center rounded-full bg-[#1877F2]/10 text-sm font-semibold text-[#0B5FCC] hover:bg-[#1877F2]/20"
      >
        {tr(detail.sidebar.facebook)}
      </a>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[#25D366]/10 text-sm font-semibold text-[#128C4A] hover:bg-[#25D366]/20"
      >
        {tr(detail.sidebar.whatsapp)}
      </a>
      <button
        type="button"
        onClick={async () => {
          await navigator.clipboard?.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        }}
        className="min-h-11 rounded-full border border-line text-sm font-semibold hover:border-ink/40"
        aria-live="polite"
      >
        {copied ? `✓ ${tr(detail.sidebar.copied)}` : tr(detail.sidebar.copy)}
      </button>
    </div>
  );
}
