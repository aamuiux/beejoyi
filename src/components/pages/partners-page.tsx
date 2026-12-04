"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { BookIcon, CheckIcon, HandshakeIcon, TrophyIcon } from "@/components/icons";
import { partnersPage as p, type Interest } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { Field, phoneOk } from "./form-bits";

const wayIcons = [HandshakeIcon, TrophyIcon, BookIcon];
const INTERESTS: Interest[] = ["sponsor", "prize", "learning", "host"];

export function PartnersPage() {
  const { tr, lang } = useHome();
  const sp = useSearchParams();
  const pre = sp.get("interest") as Interest;

  const [form, setForm] = useState({ name: "", org: "", phone: "", email: "", message: "" });
  const [interest, setInterest] = useState<Interest>(INTERESTS.includes(pre) ? pre : "sponsor");
  const [tried, setTried] = useState(false);
  const [sent, setSent] = useState(false);
  const errs = { name: !form.name.trim(), org: !form.org.trim(), phone: !phoneOk(form.phone) };
  const set = (k: keyof typeof form) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <main className="pb-20">
      {/* Hero: the promise on the left, proof (a sample CSR report) on the right */}
      <section className="bg-night text-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <h1 className="display text-5xl font-bold sm:text-6xl">{tr(p.title)}</h1>
            <p className="mt-4 max-w-xl text-lg text-white/80">{tr(p.sub)}</p>
            <a href="#form" className="mt-8 inline-flex min-h-13 items-center rounded-full bg-honey px-7 text-lg font-semibold text-ink hover:bg-[#ffb800]">
              {tr(p.cta)}
            </a>
            <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3 sm:gap-6">
              {p.stats.map((s, i) => (
                <div key={i}>
                  <dt className="sr-only">{tr(s.l)}</dt>
                  <dd className="display text-2xl font-bold sm:text-4xl">{tr(s.n)}</dd>
                  <dd className="text-sm text-white/70">{tr(s.l)}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-2 text-xs text-white/50">{tr(p.statsNote)}</p>
          </div>

          <figure className="rounded-[1.75rem] bg-white p-6 text-ink shadow-[0_40px_80px_-30px_rgba(0,0,0,0.6)] sm:p-8">
            <figcaption>
              <p className="font-display text-xl font-semibold">{tr(p.reportTitle)}</p>
              <p className="text-sm text-ink-soft">{tr(p.reportOf)}</p>
            </figcaption>
            <div className="mt-5 grid grid-cols-3 gap-3">
              {p.report.map((r, i) => (
                <div key={i} className="rounded-2xl bg-paper p-2.5 sm:p-3">
                  <p className="display text-xl font-bold whitespace-nowrap text-indigo-ink sm:text-2xl">{tr(r.n)}</p>
                  <p className="text-xs leading-snug text-ink-soft">{tr(r.l)}</p>
                </div>
              ))}
            </div>
            <ul className="mt-6 space-y-3" aria-label={tr(p.get[0])}>
              {p.bars.map((b, i) => (
                <li key={i} className="grid grid-cols-[5.5rem_1fr_2.5rem] items-center gap-3 text-sm">
                  <span className="truncate">{tr(b.l)}</span>
                  <span className="h-2.5 rounded-full bg-indigo-wash">
                    <span className="block h-full rounded-full bg-indigo" style={{ width: `${b.v}%` }} />
                  </span>
                  <span className="text-right text-ink-soft tabular-nums">{lang === "bn" ? `${b.v}`.replace(/\d/g, (d) => "০১২৩৪৫৬৭৮৯"[+d]) : b.v}%</span>
                </li>
              ))}
            </ul>
          </figure>
        </div>
      </section>

      {/* Ways to partner */}
      <section aria-labelledby="ways-title" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 id="ways-title" className="display text-4xl font-bold sm:text-5xl">
          {tr(p.waysTitle)}
        </h2>
        <ul className="mt-10 grid gap-5 md:grid-cols-3">
          {p.ways.map((w, i) => {
            const Icon = wayIcons[i];
            return (
              <li key={i} className="flex flex-col rounded-3xl bg-white p-6 ring-1 ring-line sm:p-8">
                <span className="grid size-14 place-items-center rounded-2xl bg-indigo-wash text-indigo-ink">
                  <Icon className="size-7" />
                </span>
                <h3 className="mt-5 font-display text-2xl font-semibold">{tr(w.t)}</h3>
                <p className="mt-2 text-ink-soft">{tr(w.d)}</p>
              </li>
            );
          })}
        </ul>

        <div className="mt-12 grid gap-10 rounded-[2rem] bg-indigo-wash p-6 sm:p-10 lg:grid-cols-2">
          <div>
            <h2 className="display text-3xl font-bold">{tr(p.getTitle)}</h2>
            <ul className="mt-6 space-y-3">
              {p.get.map((g, i) => (
                <li key={i} className="flex gap-3 text-lg">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-leaf-ink text-white">
                    <CheckIcon className="size-3.5" />
                  </span>
                  {tr(g)}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="display text-3xl font-bold">{tr(p.stepsTitle)}</h2>
            <ol className="mt-6 space-y-4">
              {p.steps.map((s, i) => (
                <li key={i} className="flex gap-4">
                  <span className="display grid size-10 shrink-0 place-items-center rounded-full bg-indigo font-bold text-white">
                    {lang === "bn" ? "১২৩৪"[i] : i + 1}
                  </span>
                  <span>
                    <span className="block font-display text-lg font-semibold">{tr(s.t)}</span>
                    <span className="block text-ink-soft">{tr(s.d)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section id="form" aria-labelledby="form-title" className="mx-auto max-w-3xl scroll-mt-24 px-4 sm:px-6">
        <div className="rounded-[2rem] bg-white p-6 ring-1 ring-line sm:p-10">
          {sent ? (
            <div className="py-6 text-center" role="status">
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-leaf-ink text-white">
                <CheckIcon className="size-8" />
              </span>
              <h2 className="display mt-5 text-3xl font-bold">{tr(p.form.doneTitle)}</h2>
              <p className="mt-2 text-ink-soft">{tr(p.form.doneBody)}</p>
              <button
                type="button"
                onClick={() => (setSent(false), setTried(false), setForm({ name: "", org: "", phone: "", email: "", message: "" }))}
                className="mt-6 min-h-12 rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash"
              >
                {tr(p.form.again)}
              </button>
            </div>
          ) : (
            <form
              noValidate
              onSubmit={(e) => {
                e.preventDefault();
                setTried(true);
                const bad = (["name", "org", "phone"] as const).find((k) => errs[k]);
                if (bad) document.getElementById(`pf-${bad}`)?.focus();
                else setSent(true);
              }}
            >
              <h2 id="form-title" className="display text-3xl font-bold">
                {tr(p.form.title)}
              </h2>
              <p className="mt-1 text-ink-soft">{tr(p.form.sub)}</p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <Field id="pf-name" label={tr(p.form.name)} value={form.name} onChange={set("name")} error={tried && errs.name ? tr(p.form.errName) : undefined} autoComplete="name" />
                <Field id="pf-org" label={tr(p.form.org)} value={form.org} onChange={set("org")} error={tried && errs.org ? tr(p.form.errOrg) : undefined} autoComplete="organization" />
                <Field id="pf-phone" label={tr(p.form.phone)} value={form.phone} onChange={set("phone")} type="tel" placeholder="01XXXXXXXXX" error={tried && errs.phone ? tr(p.form.errPhone) : undefined} />
                <Field id="pf-email" label={tr(p.form.email)} value={form.email} onChange={set("email")} type="email" autoComplete="email" />
              </div>
              <fieldset className="mt-5">
                <legend className="font-semibold">{tr(p.form.interest)}</legend>
                <RadioGroup value={interest} onValueChange={(v) => setInterest(v as Interest)} className="mt-2 flex flex-wrap gap-2">
                  {INTERESTS.map((k) => (
                    <label
                      key={k}
                      className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-4 font-medium has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash has-[[data-checked]]:text-indigo-ink"
                    >
                      <Radio.Root value={k} className="grid size-5 place-items-center rounded-full border-2 border-ink/25 data-[checked]:border-indigo">
                        <Radio.Indicator className="size-2.5 rounded-full bg-indigo" />
                      </Radio.Root>
                      {tr(p.form.interests[k])}
                    </label>
                  ))}
                </RadioGroup>
              </fieldset>
              <div className="mt-5">
                <label htmlFor="pf-msg" className="font-semibold">
                  {tr(p.form.message)}
                </label>
                <textarea
                  id="pf-msg"
                  rows={4}
                  value={form.message}
                  onChange={(e) => set("message")(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base outline-none focus:border-indigo"
                />
              </div>
              <button type="submit" className="mt-6 min-h-13 w-full rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink sm:w-auto sm:px-10">
                {tr(p.form.send)}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}
