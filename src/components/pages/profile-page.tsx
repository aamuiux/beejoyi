"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { Select } from "@base-ui/react/select";
import { Switch } from "@base-ui/react/switch";
import { Tabs } from "@base-ui/react/tabs";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Scorecard } from "@/components/contests/scorecard";
import { CheckIcon, LockIcon, ScorecardIcon, TrophyIcon } from "@/components/icons";
import { LangToggle } from "@/components/home/site-header";
import {
  cats,
  classes,
  contests,
  districts,
  myCertificates,
  num,
  places,
  profilePage as p,
  type CatKey,
  type L,
  type ProfileTab,
  type Result,
} from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { AccountNav } from "@/components/account/account-bits";
import { Field, phoneOk } from "./form-bits";
import { PhoneOtp } from "./phone-otp";

/* ---------- Profile data (prototype: kept in this browser) ---------- */
type Profile = {
  photo: string;
  name: string;
  dob: string;
  gender: "girl" | "boy" | "other";
  district: number;
  email: string;
  guardian: string;
  school: string;
  cls: number;
  group: "" | "science" | "humanities" | "business";
  roll: string;
  interests: CatKey[];
  hasPassword: boolean;
};

const sampleProfile = (lang: "bn" | "en", name?: string): Profile => ({
  photo: "",
  name: name && name !== "Google" && name !== "Facebook" ? name : lang === "bn" ? "আরিয়ান রহমান" : "Ariyan Rahman",
  dob: "2012-03-14",
  gender: "boy",
  district: 0,
  email: "",
  guardian: "",
  school: lang === "bn" ? "সবুজপাতা স্কুল (নমুনা)" : "Sabujpata School (sample)",
  cls: 2,
  group: "",
  roll: "",
  interests: ["sci", "writing"],
  hasPassword: false,
});

const KEY = "bj-profile";
const TABS: ProfileTab[] = ["overview", "certificates", "personal", "academic", "account"];

/** What still needs adding, in the order it helps most. Each item knows where to send you. */
function missingOf(pr: Profile) {
  const m: { key: string; tab: ProfileTab; field: string }[] = [];
  if (!pr.photo) m.push({ key: "photo", tab: "personal", field: "pf-photo" });
  if (!pr.dob) m.push({ key: "dob", tab: "personal", field: "pf-dob" });
  if (!pr.email) m.push({ key: "email", tab: "personal", field: "pf-email" });
  if (!pr.guardian) m.push({ key: "guardian", tab: "personal", field: "pf-guardian" });
  if (!pr.school) m.push({ key: "school", tab: "academic", field: "pf-school" });
  if (!pr.interests.length) m.push({ key: "interests", tab: "academic", field: "pf-interests" });
  if (!pr.hasPassword) m.push({ key: "password", tab: "account", field: "pf-password" });
  return m;
}
const TOTAL_CHECKS = 9; // name + class are always set, plus the seven above

const emailOk = (v: string) => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export function ProfilePage() {
  const { tr, lang, user, signOut } = useHome();
  const sp = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const tab: ProfileTab = TABS.includes(sp.get("tab") as ProfileTab) ? (sp.get("tab") as ProfileTab) : "overview";
  const setTab = (t: ProfileTab) => router.replace(t === "overview" ? pathname : `${pathname}?tab=${t}`, { scroll: false });

  const [pr, setPr] = useState<Profile | null>(null);
  const [toast, setToast] = useState("");
  // "Still to add" shortcuts: which field to open next (with a nonce so the same one can repeat)
  const [want, setWant] = useState("");

  // Load the saved profile once we know who is signed in
  useEffect(() => {
    if (!user) return;
    let saved: Profile | null = null;
    try {
      saved = JSON.parse(localStorage.getItem(KEY) ?? "null");
    } catch {
      saved = null;
    }
    // eslint-disable-next-line react-hooks/set-state-in-effect -- restoring the saved profile after hydration
    setPr(saved ?? sampleProfile(lang, user.name));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const save = (patch: Partial<Profile>, message = tr(p.saved)) => {
    setPr((cur) => {
      const next = { ...(cur as Profile), ...patch };
      try {
        localStorage.setItem(KEY, JSON.stringify(next));
        window.dispatchEvent(new Event("bj-profile")); // the header avatar and menu pick it up
      } catch {
        /* storage blocked: the change still shows for this visit */
      }
      return next;
    });
    setToast(message);
  };
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 2500);
    return () => clearTimeout(id);
  }, [toast]);

  // Phones: the section row scrolls sideways, so keep the open section's tab in view
  const tabRow = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabRow.current;
    const active = row?.querySelector<HTMLElement>("[data-active]");
    if (!row || !active || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: active.offsetLeft - row.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" });
  }, [tab, pr]);

  // Jump from a "still to add" item straight to the right field
  const goFix = (t: ProfileTab, field: string) => {
    setTab(t);
    setWant(`${field}#${Date.now()}`);
    setTimeout(() => setWant(""), 1000); // used once; coming back to the tab later shows the summary
    setTimeout(() => {
      const el = document.getElementById(field);
      el?.scrollIntoView({ behavior: "smooth", block: "center" });
      el?.focus({ preventScroll: true });
    }, 250);
  };

  if (!user)
    return (
      <main className="mx-auto max-w-md px-4 py-20 text-center">
        <span className="mx-auto grid size-16 place-items-center rounded-full bg-indigo-wash text-indigo-ink">
          <LockIcon className="size-7" />
        </span>
        <h1 className="display mt-5 text-3xl font-bold">{tr(p.signInTitle)}</h1>
        <p className="mt-2 text-ink-soft">{tr(p.signInBody)}</p>
        <Link href="/login?next=/me" className="mt-6 inline-flex min-h-13 items-center rounded-full bg-indigo px-8 text-lg font-semibold text-white hover:bg-indigo-ink">
          {lang === "bn" ? "লগ ইন" : "Log in"}
        </Link>
      </main>
    );
  if (!pr) return <main className="min-h-[60vh]" />;

  const missing = missingOf(pr);
  const pct = Math.round(((TOTAL_CHECKS - missing.length) / TOTAL_CHECKS) * 100);

  return (
    <main className="mx-auto max-w-6xl px-4 pt-6 pb-20 sm:px-6 sm:pt-8">
      <AccountNav />
      {/* Who you are, at a glance, with the one number that asks for action */}
      <header className="mt-6 flex flex-col gap-6 rounded-[2rem] bg-white p-5 ring-1 ring-line sm:flex-row sm:items-center sm:p-7">
        <Avatar pr={pr} size="size-20 sm:size-24" />
        <div className="min-w-0 flex-1">
          <p className="text-ink-soft">{tr(p.hello)}</p>
          <h1 className="display text-3xl leading-tight font-bold sm:text-4xl">{pr.name}</h1>
          <p className="mt-1 text-ink-soft">
            {tr(classes[pr.cls])} · {pr.school || tr(p.notSet)}
          </p>
          <p className="mt-1 text-sm text-ink-soft">
            {tr(p.memberSince)} · <span className="rounded-full bg-paper px-2 py-0.5">{tr(p.sample)}</span>
          </p>
        </div>
        <button type="button" onClick={() => setTab("overview")} className="flex items-center gap-3 self-start rounded-2xl p-1 text-left sm:self-center">
          <Ring pct={pct} />
          <span className="sm:hidden lg:block">
            <span className="block font-semibold">{tr(p.completion.title)}</span>
            <span className="block text-sm text-ink-soft">
              {num(TOTAL_CHECKS - missing.length, lang)}/{num(TOTAL_CHECKS, lang)}
            </span>
          </span>
        </button>
      </header>

      <Tabs.Root value={tab} onValueChange={(v) => setTab(v as ProfileTab)} className="mt-4 lg:mt-6 lg:grid lg:grid-cols-[15rem_1fr] lg:gap-6">
        {/* Sidebar on desktop; on phones an underlined tab bar that stays under the header */}
        <Tabs.List
          ref={tabRow}
          aria-label={lang === "bn" ? "প্রোফাইলের অংশ" : "Profile sections"}
          className="no-scrollbar sticky top-16 z-20 -mx-4 flex gap-6 overflow-x-auto border-b border-line bg-paper/95 px-4 backdrop-blur sm:-mx-6 sm:px-6 lg:top-24 lg:mx-0 lg:flex-col lg:gap-2 lg:self-start lg:overflow-visible lg:border-0 lg:bg-transparent lg:px-0"
        >
          {TABS.map((k) => (
            <Tabs.Tab
              key={k}
              value={k}
              className="flex min-h-12 shrink-0 items-center justify-between gap-2 border-b-[3px] border-transparent font-semibold whitespace-nowrap text-ink-soft hover:text-ink focus-visible:-outline-offset-3 data-[active]:border-indigo data-[active]:text-ink lg:gap-3 lg:rounded-2xl lg:border-0 lg:bg-white lg:px-4 lg:text-left lg:ring-1 lg:ring-line lg:data-[active]:bg-indigo lg:data-[active]:text-white lg:data-[active]:ring-indigo"
            >
              {tr(p.tabs[k])}
              {k === "certificates" && (
                <span className="rounded-full bg-indigo-wash px-2 text-xs text-indigo-ink">{num(myCertificates.length, lang)}</span>
              )}
              {k !== "overview" && k !== "certificates" && missing.some((m) => m.tab === k) && (
                <span className="size-2 rounded-full bg-honey" aria-label={tr(p.completion.next)} />
              )}
            </Tabs.Tab>
          ))}
        </Tabs.List>

        <div className="mt-5 min-w-0 lg:mt-0">
          <Tabs.Panel value="overview">
            <Overview pct={pct} missing={missing} goFix={goFix} setTab={setTab} />
          </Tabs.Panel>
          <Tabs.Panel value="certificates">
            <Certificates />
          </Tabs.Panel>
          <Tabs.Panel value="personal">
            <Personal pr={pr} save={save} want={want} />
          </Tabs.Panel>
          <Tabs.Panel value="academic">
            <Academic pr={pr} save={save} want={want} />
          </Tabs.Panel>
          <Tabs.Panel value="account">
            <Account pr={pr} save={save} phone={user.phone} signOut={signOut} />
          </Tabs.Panel>
        </div>
      </Tabs.Root>

      {/* Confirmation after every save */}
      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-24 z-50 flex justify-center lg:bottom-8">
        {toast && (
          <p className="flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-semibold text-white shadow-lg">
            <CheckIcon className="size-4 text-honey" />
            {toast}
          </p>
        )}
      </div>
    </main>
  );
}

/* ---------- Pieces ---------- */
function Avatar({ pr, size }: { pr: Profile; size: string }) {
  return pr.photo ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={pr.photo} alt="" className={`${size} shrink-0 rounded-full object-cover ring-4 ring-indigo-wash`} />
  ) : (
    <span className={`${size} display grid shrink-0 place-items-center rounded-full bg-indigo text-3xl font-bold text-white ring-4 ring-indigo-wash`}>
      {pr.name.slice(0, 1)}
    </span>
  );
}

function Ring({ pct }: { pct: number }) {
  const { lang } = useHome();
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <span className="relative grid size-16 shrink-0 place-items-center">
      <svg viewBox="0 0 64 64" className="absolute inset-0 -rotate-90" aria-hidden>
        <circle cx="32" cy="32" r={r} fill="none" stroke="#ECEBFE" strokeWidth="7" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={pct === 100 ? "#1F8A5B" : "#6563F1"} strokeWidth="7" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} className="transition-[stroke-dashoffset] duration-500" />
      </svg>
      <span className="font-display text-sm font-bold">{num(pct, lang)}%</span>
    </span>
  );
}

function Card({ title, sub, action, children }: { title: string; sub?: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-semibold">{title}</h2>
          {sub && <p className="mt-0.5 text-ink-soft">{sub}</p>}
        </div>
        {action}
      </div>
      <div className="mt-5">{children}</div>
    </section>
  );
}

const btn = {
  primary: "inline-flex min-h-12 items-center justify-center rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink",
  ghost: "inline-flex min-h-12 items-center justify-center rounded-full px-5 font-semibold text-ink-soft hover:text-ink",
  outline: "inline-flex min-h-11 items-center justify-center rounded-full border-2 border-indigo px-5 font-semibold text-indigo-ink hover:bg-indigo-wash",
};

/* ---------- Overview ---------- */
function Overview({
  pct,
  missing,
  goFix,
  setTab,
}: {
  pct: number;
  missing: ReturnType<typeof missingOf>;
  goFix: (t: ProfileTab, f: string) => void;
  setTab: (t: ProfileTab) => void;
}) {
  const { tr, lang } = useHome();
  const awards = myCertificates.filter((c) => c.result === "winner").length;
  const best = Math.max(...myCertificates.map((c) => c.score));
  const stats = [
    { l: p.stats.contests, v: num(myCertificates.length, lang) },
    { l: p.stats.certificates, v: num(myCertificates.length, lang) },
    { l: p.stats.awards, v: num(awards, lang) },
    { l: p.stats.best, v: `${num(best, lang)}/${num(100, lang)}` },
  ];
  return (
    <div className="space-y-6">
      <Card title={tr(p.completion.title)} sub={pct === 100 ? tr(p.completion.done) : tr(p.completion.why)}>
        <div className="h-3 overflow-hidden rounded-full bg-indigo-wash" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={tr(p.completion.title)}>
          <div className={`h-full rounded-full transition-all duration-500 ${pct === 100 ? "bg-leaf-ink" : "bg-indigo"}`} style={{ width: `${pct}%` }} />
        </div>
        {missing.length > 0 && (
          <>
            <p className="mt-5 text-sm font-semibold text-ink-soft">{tr(p.completion.next)}</p>
            <ul className="mt-2 grid gap-2 sm:grid-cols-2">
              {missing.map((m) => (
                <li key={m.key}>
                  <button
                    type="button"
                    onClick={() => goFix(m.tab, m.field)}
                    className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-line px-4 text-left font-medium hover:border-indigo hover:bg-indigo-wash"
                  >
                    {tr(p.missing[m.key])}
                    <span aria-hidden className="text-indigo-ink">+</span>
                  </button>
                </li>
              ))}
            </ul>
          </>
        )}
      </Card>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className="rounded-3xl bg-white p-5 ring-1 ring-line">
            <dt className="text-sm text-ink-soft">{tr(s.l)}</dt>
            <dd className="display mt-1 text-3xl font-bold">{s.v}</dd>
          </div>
        ))}
      </dl>

      <Card
        title={tr(p.recent)}
        action={
          <button type="button" onClick={() => setTab("certificates")} className={btn.outline}>
            {tr(p.seeAll)}
          </button>
        }
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {myCertificates.slice(0, 2).map((c) => (
            <li key={c.code}>
              <CertificateCard c={c} />
            </li>
          ))}
        </ul>
      </Card>

      <div className="flex flex-wrap gap-3">
        <Link href="/contests" className={btn.primary}>
          {tr(p.findContest)}
        </Link>
        <button type="button" onClick={() => setTab("personal")} className={btn.outline}>
          {tr(p.tabs.personal)}: {tr(p.edit)}
        </button>
      </div>
    </div>
  );
}

/* ---------- Certificates ---------- */
const resultStyle: Record<Result, { band: string; chip: string }> = {
  winner: { band: "bg-honey", chip: "bg-honey text-ink" },
  finalist: { band: "bg-indigo", chip: "bg-indigo text-white" },
  participant: { band: "bg-leaf-ink", chip: "bg-leaf/15 text-leaf-ink" },
};

function Certificates() {
  const { tr, lang } = useHome();
  const [filter, setFilter] = useState<"all" | Result>("all");
  const list = myCertificates.filter((c) => filter === "all" || c.result === filter);
  const keys: ("all" | Result)[] = ["all", "winner", "finalist", "participant"];
  return (
    <Card title={tr(p.tabs.certificates)} sub={tr(p.certs.sub)}>
      <ToggleGroup
        value={[filter]}
        onValueChange={(v) => setFilter((v[0] as "all" | Result) ?? "all")}
        aria-label={tr(p.tabs.certificates)}
        className="no-scrollbar flex gap-2 overflow-x-auto pb-1"
      >
        {keys.map((k) => (
          <Toggle
            key={k}
            value={k}
            className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-ink/40 data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
          >
            {k === "all" ? tr(p.certs.all) : tr(p.certs.results[k])}
            <span className="text-xs opacity-60">{num(myCertificates.filter((c) => k === "all" || c.result === k).length, lang)}</span>
          </Toggle>
        ))}
      </ToggleGroup>
      {list.length ? (
        <ul className="mt-5 grid gap-4 md:grid-cols-2">
          {list.map((c) => (
            <li key={c.code}>
              <CertificateCard c={c} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-5 rounded-3xl border-2 border-dashed border-line px-6 py-10 text-center">
          <p className="font-display text-xl font-semibold">{tr(p.certs.empty)}</p>
          <p className="mt-1 text-ink-soft">{tr(p.certs.emptyBody)}</p>
        </div>
      )}
    </Card>
  );
}

function CertificateCard({ c }: { c: (typeof myCertificates)[number] }) {
  const { tr, lang } = useHome();
  const contest = contests.find((x) => x.id === c.contest)!;
  const style = resultStyle[c.result];
  const [note, setNote] = useState("");
  const flash = (m: string) => {
    setNote(m);
    setTimeout(() => setNote(""), 2000);
  };
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-3xl bg-white ring-1 ring-line">
      <div className={`h-2 ${style.band}`} />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold ${style.chip}`}>
            <TrophyIcon className="size-4" />
            {tr(p.certs.results[c.result])}
            {c.place && ` · ${tr(places[c.place])}`}
          </span>
          <span className="text-right font-display leading-none font-bold text-indigo-ink">
            <span className="text-2xl">{num(c.score, lang)}</span>
            <span className="text-sm text-ink-soft">/{num(100, lang)}</span>
          </span>
        </div>
        <h3 className="mt-3 font-display text-lg leading-snug font-semibold">{tr(contest.title)}</h3>
        <p className="text-sm text-ink-soft">
          {tr(contest.org)} · {tr(c.date)}
        </p>
        <p className="mt-3 text-xs text-ink-soft">
          {tr(p.certs.code)}: <span className="font-mono font-semibold text-ink">{c.code}</span>
        </p>
        <div className="mt-auto flex flex-wrap gap-2 pt-4">
          <button type="button" onClick={() => flash(tr(p.certs.downloaded))} className="min-h-11 rounded-full bg-indigo px-4 text-sm font-semibold text-white hover:bg-indigo-ink">
            {tr(p.certs.download)}
          </button>
          <button
            type="button"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(`https://beejoyi.com/v/${c.code}`);
              } catch {
                /* clipboard blocked: the code is still on the card */
              }
              flash(tr(p.certs.copied));
            }}
            className="min-h-11 rounded-full border border-line px-4 text-sm font-semibold hover:border-ink/40"
          >
            {tr(p.certs.share)}
          </button>
          <Dialog.Root>
            <Dialog.Trigger className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line px-4 text-sm font-semibold hover:border-ink/40">
              <ScorecardIcon className="size-4" />
              {tr(p.certs.scorecard)}
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/50 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
              <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 max-h-[90dvh] overflow-y-auto rounded-t-3xl bg-paper p-5 transition-all data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[min(44rem,calc(100vw-2rem))] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-[ending-style]:translate-y-[-45%] sm:data-[ending-style]:opacity-0 sm:data-[starting-style]:translate-y-[-45%] sm:data-[starting-style]:opacity-0">
                <div className="flex items-center justify-between gap-4">
                  <Dialog.Title className="font-display text-2xl font-semibold">{tr(p.certs.scorecard)}</Dialog.Title>
                  <Dialog.Close className="min-h-11 rounded-full px-4 font-semibold text-ink-soft hover:text-ink">{tr(p.certs.close)}</Dialog.Close>
                </div>
                <div className="mt-2">
                  <Scorecard c={contest} />
                </div>
              </Dialog.Popup>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
        <p aria-live="polite" className="mt-2 min-h-5 text-sm font-semibold text-leaf-ink">
          {note}
        </p>
      </div>
    </article>
  );
}

/* ---------- Personal info ---------- */
function InfoList({ rows }: { rows: [string, string | undefined][] }) {
  const { tr } = useHome();
  return (
    <dl className="divide-y divide-line">
      {rows.map(([k, v], i) => (
        <div key={i} className="grid gap-1 py-3 sm:grid-cols-[12rem_1fr]">
          <dt className="text-ink-soft">{k}</dt>
          <dd className={v ? "font-medium" : "text-ink-soft italic"}>{v || tr(p.notSet)}</dd>
        </div>
      ))}
    </dl>
  );
}

const fmtDate = (iso: string, lang: "bn" | "en") =>
  iso ? new Date(`${iso}T00:00:00`).toLocaleDateString(lang === "bn" ? "bn-BD" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : "";

function Personal({ pr, save, want }: { pr: Profile; save: (p: Partial<Profile>) => void; want: string }) {
  const { tr, lang } = useHome();
  const t = p.personal;
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState(pr);
  const [tried, setTried] = useState(false);
  useEffect(() => {
    if (["pf-name", "pf-dob", "pf-email", "pf-guardian"].includes(want.split("#")[0])) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- a shortcut opened this form
      setF(pr);
      setEditing(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [want]);
  const fileRef = useRef<HTMLInputElement>(null);
  const errs = { name: !f.name.trim(), email: !emailOk(f.email), guardian: !!f.guardian && !phoneOk(f.guardian) };

  const startEdit = () => {
    setF(pr);
    setTried(false);
    setEditing(true);
  };

  return (
    <div className="space-y-6">
      {/* The photo saves straight away; no form needed for one picture */}
      <Card title={t.photo[lang]} sub={tr(t.photoHint)}>
        <div className="flex flex-wrap items-center gap-5">
          <Avatar pr={pr} size="size-20" />
          <input
            ref={fileRef}
            type="file"
            accept="image/png,image/jpeg"
            className="sr-only"
            id="pf-photo-input"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (!file || file.size > 5 * 1024 * 1024) return;
              const reader = new FileReader();
              reader.onload = () => save({ photo: String(reader.result) });
              reader.readAsDataURL(file);
            }}
          />
          <button id="pf-photo" type="button" onClick={() => fileRef.current?.click()} className={btn.outline}>
            {tr(t.upload)}
          </button>
          {pr.photo && (
            <button type="button" onClick={() => save({ photo: "" })} className={btn.ghost}>
              {tr(t.remove)}
            </button>
          )}
        </div>
      </Card>

      <Card
        title={tr(p.tabs.personal)}
        sub={tr(t.sub)}
        action={
          !editing && (
            <button type="button" onClick={startEdit} className={btn.outline}>
              {tr(p.edit)}
            </button>
          )
        }
      >
        {!editing ? (
          <InfoList
            rows={[
              [tr(t.name), pr.name],
              [tr(t.dob), fmtDate(pr.dob, lang)],
              [tr(t.gender), tr(t.genders[pr.gender])],
              [tr(t.district), tr(districts[pr.district])],
              [tr(t.email), pr.email],
              [tr(t.guardian), pr.guardian],
            ]}
          />
        ) : (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setTried(true);
              const bad = (["name", "email", "guardian"] as const).find((k) => errs[k]);
              if (bad) return document.getElementById(`pf-${bad}`)?.focus();
              save({ name: f.name.trim(), dob: f.dob, gender: f.gender, district: f.district, email: f.email.trim(), guardian: f.guardian.trim() });
              setEditing(false);
            }}
            className="space-y-5"
          >
            <Field id="pf-name" label={tr(t.name)} value={f.name} onChange={(v) => setF({ ...f, name: v })} autoComplete="name" error={tried && errs.name ? tr(t.errName) : undefined} />
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="pf-dob" className="font-semibold">
                  {tr(t.dob)}
                </label>
                <input
                  id="pf-dob"
                  type="date"
                  value={f.dob}
                  max="2023-12-31"
                  onChange={(e) => setF({ ...f, dob: e.target.value })}
                  className="mt-1 min-h-12 w-full rounded-xl border border-line bg-white px-3 text-base outline-none focus:border-indigo"
                />
              </div>
              <div>
                <span id="pf-district-label" className="font-semibold">
                  {tr(t.district)}
                </span>
                <Pick id="pf-district" labelledBy="pf-district-label" value={f.district} items={districts} onChange={(v) => setF({ ...f, district: v })} />
              </div>
            </div>
            <fieldset>
              <legend className="font-semibold">{tr(t.gender)}</legend>
              <RadioGroup value={f.gender} onValueChange={(v) => setF({ ...f, gender: v as Profile["gender"] })} className="mt-2 flex flex-wrap gap-2">
                {(["girl", "boy", "other"] as const).map((g) => (
                  <label key={g} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-medium has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash has-[[data-checked]]:text-indigo-ink">
                    <Radio.Root value={g} className="grid size-5 place-items-center rounded-full border-2 border-ink/25 data-[checked]:border-indigo">
                      <Radio.Indicator className="size-2.5 rounded-full bg-indigo" />
                    </Radio.Root>
                    {tr(t.genders[g])}
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="pf-email" label={tr(t.email)} type="email" value={f.email} onChange={(v) => setF({ ...f, email: v })} autoComplete="email" placeholder="name@email.com" error={tried && errs.email ? tr(t.errEmail) : undefined} />
              <Field id="pf-guardian" label={tr(t.guardian)} hint={tr(t.guardianHint)} type="tel" value={f.guardian} onChange={(v) => setF({ ...f, guardian: v })} placeholder="01XXXXXXXXX" error={tried && errs.guardian ? tr(t.errPhone) : undefined} />
            </div>
            <FormButtons onCancel={() => setEditing(false)} />
          </form>
        )}
      </Card>
    </div>
  );
}

function FormButtons({ onCancel }: { onCancel: () => void }) {
  const { tr } = useHome();
  return (
    <div className="flex flex-wrap gap-3 pt-1">
      <button type="submit" className={btn.primary}>
        {tr(p.save)}
      </button>
      <button type="button" onClick={onCancel} className={btn.ghost}>
        {tr(p.cancel)}
      </button>
    </div>
  );
}

/** A Base UI select over a list of labels, keyed by index. */
function Pick({ id, labelledBy, value, items, onChange }: { id: string; labelledBy: string; value: number; items: readonly L[]; onChange: (v: number) => void }) {
  const { tr } = useHome();
  const opts = items.map((it, i) => ({ value: i, label: tr(it) }));
  return (
    <Select.Root items={opts} value={value} onValueChange={(v) => v !== null && onChange(v as number)}>
      <Select.Trigger id={id} aria-labelledby={labelledBy} className="mt-1 flex min-h-12 w-full items-center justify-between gap-2 rounded-xl border border-line bg-white px-3 text-left text-base outline-none focus:border-indigo data-[popup-open]:border-indigo">
        <Select.Value />
        <Select.Icon className="text-ink-soft">
          <svg viewBox="0 0 12 12" className="size-3" aria-hidden>
            <path d="M3 4.5l3 3 3-3" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round" />
          </svg>
        </Select.Icon>
      </Select.Trigger>
      <Select.Portal>
        <Select.Positioner sideOffset={6} alignItemWithTrigger={false} className="z-50">
          <Select.Popup className="max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-[0_16px_40px_-16px_rgba(30,30,46,0.35)]">
            <Select.List>
              {opts.map((o) => (
                <Select.Item key={o.value} value={o.value} className="flex min-h-11 cursor-pointer items-center justify-between gap-4 rounded-xl px-3 outline-none data-[highlighted]:bg-indigo-wash">
                  <Select.ItemText>{o.label}</Select.ItemText>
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

/* ---------- Academic ---------- */
function Academic({ pr, save, want }: { pr: Profile; save: (p: Partial<Profile>) => void; want: string }) {
  const { tr } = useHome();
  const t = p.academic;
  const [editing, setEditing] = useState(false);
  const [f, setF] = useState(pr);
  const [tried, setTried] = useState(false);
  useEffect(() => {
    if (["pf-school", "pf-interests"].includes(want.split("#")[0])) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- a shortcut opened this form
      setF(pr);
      setEditing(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [want]);
  const needsGroup = f.cls >= 3; // Class 9 and up
  const subjects = cats.filter((c) => c.key !== "all");

  return (
    <Card
      title={tr(p.tabs.academic)}
      sub={tr(t.sub)}
      action={
        !editing && (
          <button type="button" onClick={() => (setF(pr), setTried(false), setEditing(true))} className={btn.outline}>
            {tr(p.edit)}
          </button>
        )
      }
    >
      {!editing ? (
        <>
          <InfoList
            rows={[
              [tr(t.school), pr.school],
              [tr(t.cls), tr(classes[pr.cls])],
              ...(pr.cls >= 3 ? ([[tr(t.group), pr.group ? tr(t.groups[pr.group]) : ""]] as [string, string][]) : []),
              [`${tr(t.roll)} ${tr(p.optional)}`, pr.roll],
            ]}
          />
          <div className="mt-4">
            <p className="text-ink-soft">{tr(t.interests)}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {pr.interests.length ? (
                pr.interests.map((k) => (
                  <span key={k} className="rounded-full bg-indigo-wash px-3 py-1 text-sm font-semibold text-indigo-ink">
                    {tr(cats.find((c) => c.key === k)!.label)}
                  </span>
                ))
              ) : (
                <span className="text-ink-soft italic">{tr(p.notSet)}</span>
              )}
            </div>
          </div>
        </>
      ) : (
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            setTried(true);
            if (!f.school.trim()) return document.getElementById("pf-school")?.focus();
            save({ school: f.school.trim(), cls: f.cls, group: f.cls >= 3 ? f.group : "", roll: f.roll.trim(), interests: f.interests });
            setEditing(false);
          }}
          className="space-y-5"
        >
          <Field id="pf-school" label={tr(t.school)} value={f.school} onChange={(v) => setF({ ...f, school: v })} autoComplete="organization" error={tried && !f.school.trim() ? tr(t.errSchool) : undefined} />
          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <span id="pf-class-label" className="font-semibold">
                {tr(t.cls)}
              </span>
              <Pick id="pf-class" labelledBy="pf-class-label" value={f.cls} items={classes} onChange={(v) => setF({ ...f, cls: v })} />
            </div>
            <Field id="pf-roll" label={`${tr(t.roll)} ${tr(p.optional)}`} value={f.roll} onChange={(v) => setF({ ...f, roll: v })} inputMode="numeric" />
          </div>
          {needsGroup && (
            <fieldset>
              <legend className="font-semibold">
                {tr(t.group)} <span className="font-normal text-ink-soft">({tr(t.groupHint)})</span>
              </legend>
              <RadioGroup value={f.group} onValueChange={(v) => setF({ ...f, group: v as Profile["group"] })} className="mt-2 flex flex-wrap gap-2">
                {(["science", "humanities", "business"] as const).map((g) => (
                  <label key={g} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-medium has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash has-[[data-checked]]:text-indigo-ink">
                    <Radio.Root value={g} className="grid size-5 place-items-center rounded-full border-2 border-ink/25 data-[checked]:border-indigo">
                      <Radio.Indicator className="size-2.5 rounded-full bg-indigo" />
                    </Radio.Root>
                    {tr(t.groups[g])}
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
          )}
          <fieldset>
            <legend className="font-semibold">{tr(t.interests)}</legend>
            <p className="text-sm text-ink-soft">{tr(t.interestsHint)}</p>
            <ToggleGroup
              id="pf-interests"
              multiple
              value={f.interests}
              onValueChange={(v) => setF({ ...f, interests: v as CatKey[] })}
              className="mt-2 flex flex-wrap gap-2"
            >
              {subjects.map((c) => (
                <Toggle
                  key={c.key}
                  value={c.key}
                  className="min-h-11 rounded-full border border-line bg-white px-4 text-sm font-medium hover:border-ink/40 data-[pressed]:border-indigo data-[pressed]:bg-indigo data-[pressed]:text-white"
                >
                  {tr(c.label)}
                </Toggle>
              ))}
            </ToggleGroup>
          </fieldset>
          <FormButtons onCancel={() => setEditing(false)} />
        </form>
      )}
    </Card>
  );
}

/* ---------- Account & security ---------- */
const pwRules = [(v: string) => v.length >= 8, (v: string) => /\d/.test(v), (v: string) => /[A-Z]/.test(v)];

function Account({ pr, save, phone, signOut }: { pr: Profile; save: (p: Partial<Profile>, m?: string) => void; phone: string; signOut: () => void }) {
  const { tr, signIn, user } = useHome();
  const router = useRouter();
  const t = p.account;
  const [changingPhone, setChangingPhone] = useState(false);
  const [pwOpen, setPwOpen] = useState(false);
  const [pw, setPw] = useState({ current: "", next: "", confirm: "" });
  const [show, setShow] = useState(false);
  const [tried, setTried] = useState(false);
  const [notify, setNotify] = useState({ deadline: true, results: true, newContests: false });
  const [delWord, setDelWord] = useState("");

  const rulesOk = pwRules.every((r) => r(pw.next));
  const errs = { current: pr.hasPassword && !pw.current, next: !rulesOk, confirm: pw.confirm !== pw.next || !pw.confirm };

  return (
    <div className="space-y-6">
      {/* Phone */}
      <Card title={tr(t.phone)}>
        {!changingPhone ? (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-display text-xl font-semibold tabular-nums">{phone}</p>
            <button type="button" onClick={() => setChangingPhone(true)} className={btn.outline}>
              {tr(t.changePhone)}
            </button>
          </div>
        ) : (
          <div className="max-w-md">
            <PhoneOtp
              idPrefix="newphone"
              submitLabel={tr(p.save)}
              onVerified={(np) => {
                if (user) signIn({ ...user, phone: np });
                setChangingPhone(false);
                save({}, tr(t.phoneChanged));
              }}
            />
            <button type="button" onClick={() => setChangingPhone(false)} className={`${btn.ghost} mt-2`}>
              {tr(p.cancel)}
            </button>
          </div>
        )}
      </Card>

      {/* Password */}
      <Card
        title={tr(t.password)}
        sub={pr.hasPassword ? tr(t.passwordSet) : tr(t.passwordNone)}
        action={
          !pwOpen && (
            <button id="pf-password" type="button" onClick={() => (setPw({ current: "", next: "", confirm: "" }), setTried(false), setPwOpen(true))} className={btn.outline}>
              {pr.hasPassword ? tr(t.changePassword) : tr(t.setPassword)}
            </button>
          )
        }
      >
        {pwOpen ? (
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setTried(true);
              const bad = (["current", "next", "confirm"] as const).find((k) => errs[k]);
              if (bad) return document.getElementById(`pw-${bad}`)?.focus();
              save({ hasPassword: true }, tr(t.passwordSaved));
              setPwOpen(false);
            }}
            className="max-w-md space-y-4"
          >
            {pr.hasPassword && (
              <Field id="pw-current" label={tr(t.current)} type={show ? "text" : "password"} value={pw.current} onChange={(v) => setPw({ ...pw, current: v })} autoComplete="current-password" error={tried && errs.current ? tr(t.errCurrent) : undefined} />
            )}
            <Field id="pw-next" label={tr(t.next)} type={show ? "text" : "password"} value={pw.next} onChange={(v) => setPw({ ...pw, next: v })} autoComplete="new-password" error={tried && errs.next ? tr(t.errRules) : undefined} />
            {/* Rules tick off live as you type */}
            <ul className="space-y-1 text-sm">
              {t.rules.map((r, i) => {
                const ok = pwRules[i](pw.next);
                return (
                  <li key={i} className={`flex items-center gap-2 ${ok ? "text-leaf-ink" : "text-ink-soft"}`}>
                    <span className={`grid size-5 place-items-center rounded-full ${ok ? "bg-leaf-ink text-white" : "border border-line"}`}>{ok && <CheckIcon className="size-3" />}</span>
                    {tr(r)}
                  </li>
                );
              })}
            </ul>
            <Field id="pw-confirm" label={tr(t.confirm)} type={show ? "text" : "password"} value={pw.confirm} onChange={(v) => setPw({ ...pw, confirm: v })} autoComplete="new-password" error={tried && errs.confirm ? tr(t.errMatch) : undefined} />
            <label className="flex min-h-11 cursor-pointer items-center gap-3">
              <Switch.Root checked={show} onCheckedChange={setShow} className="relative flex h-7 w-12 rounded-full bg-line p-0.5 transition-colors data-[checked]:bg-indigo">
                <Switch.Thumb className="size-6 rounded-full bg-white shadow transition-transform data-[checked]:translate-x-5" />
              </Switch.Root>
              {show ? tr(t.hide) : tr(t.show)}
            </label>
            <FormButtons onCancel={() => setPwOpen(false)} />
          </form>
        ) : null}
      </Card>

      {/* Notifications and language */}
      <Card title={tr(t.notify)} sub={tr(t.via)}>
        <ul className="divide-y divide-line">
          {(Object.keys(notify) as (keyof typeof notify)[]).map((k) => (
            <li key={k}>
              <label className="flex min-h-14 cursor-pointer items-center justify-between gap-4">
                <span className="font-medium">{tr(t.notifyItems[k])}</span>
                <Switch.Root
                  checked={notify[k]}
                  onCheckedChange={(v) => {
                    setNotify((n) => ({ ...n, [k]: v }));
                    save({});
                  }}
                  className="relative flex h-7 w-12 shrink-0 rounded-full bg-line p-0.5 transition-colors data-[checked]:bg-indigo"
                >
                  <Switch.Thumb className="size-6 rounded-full bg-white shadow transition-transform data-[checked]:translate-x-5" />
                </Switch.Root>
              </label>
            </li>
          ))}
          <li className="flex min-h-14 items-center justify-between gap-4 pt-2">
            <span className="font-medium">{tr(t.language)}</span>
            <LangToggle />
          </li>
        </ul>
      </Card>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-3xl bg-white p-5 ring-1 ring-line">
        <span className="font-semibold">{phone}</span>
        <button
          type="button"
          onClick={() => {
            signOut();
            router.push("/");
          }}
          className={btn.outline}
        >
          {tr(t.logout)}
        </button>
      </div>

      {/* Danger zone: separated, explained, and confirmed by typing */}
      <section className="rounded-3xl border-2 border-alert/30 bg-white p-5 sm:p-7">
        <h2 className="font-display text-xl font-semibold text-alert">{tr(t.danger)}</h2>
        <p className="mt-1 text-ink-soft">{tr(t.dangerBody)}</p>
        <Dialog.Root onOpenChange={(o) => !o && setDelWord("")}>
          <Dialog.Trigger className="mt-4 min-h-11 rounded-full border-2 border-alert px-5 font-semibold text-alert hover:bg-alert/5">{tr(t.deleteBtn)}</Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/50" />
            <Dialog.Popup className="fixed top-1/2 left-1/2 z-50 w-[min(26rem,calc(100vw-2rem))] -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-white p-6">
              <Dialog.Title className="font-display text-2xl font-semibold">{tr(t.danger)}</Dialog.Title>
              <Dialog.Description className="mt-2 text-ink-soft">{tr(t.dangerBody)}</Dialog.Description>
              <div className="mt-4">
                <Field id="del-word" label={tr(t.deleteConfirm)} value={delWord} onChange={setDelWord} />
              </div>
              <p className="mt-2 text-xs text-ink-soft">{tr(t.deleteNote)}</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  disabled={delWord.trim() !== tr(t.deleteWord)}
                  onClick={() => {
                    try {
                      localStorage.removeItem(KEY);
                    } catch {
                      /* nothing saved */
                    }
                    signOut();
                    router.push("/");
                  }}
                  className="min-h-12 rounded-full bg-alert px-6 font-semibold text-white disabled:opacity-40"
                >
                  {tr(t.deleteFinal)}
                </button>
                <Dialog.Close className={btn.ghost}>{tr(p.cancel)}</Dialog.Close>
              </div>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </section>
    </div>
  );
}
