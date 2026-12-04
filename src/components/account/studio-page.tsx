"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useState } from "react";
import { CheckIcon, FormatIcon } from "@/components/icons";
import { Field } from "@/components/pages/form-bits";
import {
  detail,
  formats,
  num,
  studioContests,
  studioJudges,
  studioPage as p,
  studioPayments,
  type Format,
  type StudioStatus,
} from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { AccountPage, useToast } from "./account-bits";

const statusChip: Record<StudioStatus, string> = {
  draft: "bg-paper text-ink-soft ring-1 ring-line",
  live: "bg-leaf/15 text-leaf-ink",
  judging: "bg-indigo-wash text-indigo-ink",
  ended: "bg-line text-ink-soft",
};
const methodStyle = { bkash: "bg-[#E2136E] text-white", nagad: "bg-[#F6921E] text-white" };
const FORMATS: Format[] = ["quiz", "photo", "video", "audio", "debate"];

export function StudioPage() {
  const { tr, lang } = useHome();
  const toast = useToast();
  const [list, setList] = useState(studioContests);
  const [pay, setPay] = useState<Record<string, "approved" | "rejected" | undefined>>({});
  const approvedNow = Object.values(pay).filter((x) => x === "approved").length;
  const toJudge = list.reduce((n, c) => n + (c.status === "judging" ? c.entries - c.judged : 0), 0);
  const fees = 18600 + approvedNow * 50;
  const open = studioPayments.filter((x) => !pay[x.trx]);

  const stats = [
    { l: p.stats.live, v: num(list.filter((c) => c.status === "live").length, lang) },
    { l: p.stats.entries, v: num(list.reduce((n, c) => n + c.entries, 0), lang) },
    { l: p.stats.toJudge, v: num(toJudge, lang) },
    { l: p.stats.fees, v: `৳${num(fees, lang)}` },
  ];

  return (
    <AccountPage title={p.title} sub={p.sub} action={<NewContest onCreate={(title, format) => {
      setList((l) => [{ id: `new-${Date.now()}`, title: { bn: title, en: title }, format, status: "draft", entries: 0, deadline: { bn: "এখনো প্রকাশ হয়নি", en: "Not published yet" }, judged: 0 }, ...l]);
      toast.show(tr(p.newDone));
    }} />}>
      <p className="-mt-4 mb-6 inline-flex rounded-full bg-white px-3 py-1 text-sm font-semibold ring-1 ring-line">{tr(p.org)}</p>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map((s, i) => (
          <div key={i} className="rounded-3xl bg-white p-4 ring-1 ring-line sm:p-5">
            <dt className="text-sm text-ink-soft">{tr(s.l)}</dt>
            <dd className="display mt-1 text-2xl font-bold whitespace-nowrap sm:text-3xl">{s.v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        {/* Payments waiting for a human check: the other side of the join flow */}
        <section aria-labelledby="verify-title" className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-6">
          <p className="text-sm font-semibold text-indigo-ink">{tr(p.todo)}</p>
          <h2 id="verify-title" className="font-display text-2xl font-semibold">
            {tr(p.verifyTitle)} {open.length > 0 && <span className="text-ink-soft">({num(open.length, lang)})</span>}
          </h2>
          <p className="mt-1 text-sm text-ink-soft">{tr(p.verifySub)}</p>
          <ul className="mt-4 space-y-3">
            {studioPayments.map((x) => {
              const st = pay[x.trx];
              return (
                <li key={x.trx} className={`flex flex-col gap-3 rounded-2xl border p-3 sm:flex-row sm:items-center ${st ? "border-line bg-paper" : "border-line"}`}>
                  <span className={`grid h-8 min-w-16 place-items-center self-start rounded-lg px-2 text-sm font-bold sm:self-center ${methodStyle[x.method]}`}>
                    {tr(detail.join.methods[x.method])}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      {tr(x.name)} · ৳{num(x.amount, lang)}
                    </p>
                    <p className="text-sm text-ink-soft">
                      TrxID <span className="font-mono font-semibold text-ink">{x.trx}</span> · {tr(p.from)} {x.sender}
                    </p>
                  </div>
                  {st ? (
                    <span className={`inline-flex items-center gap-1 self-start rounded-full px-3 py-1 text-sm font-bold sm:self-center ${st === "approved" ? "bg-leaf/15 text-leaf-ink" : "bg-line text-ink-soft"}`}>
                      {st === "approved" && <CheckIcon className="size-3.5" />}
                      {tr(st === "approved" ? p.approved : p.rejected)}
                    </span>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setPay((s) => ({ ...s, [x.trx]: "approved" }));
                          toast.show(`${tr(x.name)}: ${tr(p.approved)}`, () => setPay((s) => ({ ...s, [x.trx]: undefined })), lang === "bn" ? "ফিরিয়ে আনো" : "Undo");
                        }}
                        className="min-h-11 rounded-full bg-leaf-ink px-4 font-semibold text-white hover:bg-[#10543a]"
                      >
                        {tr(p.approve)}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPay((s) => ({ ...s, [x.trx]: "rejected" }));
                          toast.show(`${tr(x.name)}: ${tr(p.rejected)}`, () => setPay((s) => ({ ...s, [x.trx]: undefined })), lang === "bn" ? "ফিরিয়ে আনো" : "Undo");
                        }}
                        className="min-h-11 rounded-full px-4 font-semibold text-ink-soft hover:bg-paper hover:text-ink"
                      >
                        {tr(p.reject)}
                      </button>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
          {open.length === 0 && (
            <p className="mt-4 flex items-center gap-2 font-semibold text-leaf-ink">
              <CheckIcon className="size-4" />
              {tr(p.allClear)}
            </p>
          )}
        </section>

        <section aria-labelledby="judges-title" className="rounded-3xl bg-white p-5 ring-1 ring-line sm:p-6">
          <h2 id="judges-title" className="font-display text-2xl font-semibold">
            {tr(p.judgesTitle)}
          </h2>
          <p className="text-sm text-ink-soft">{tr(p.judgesOf)}</p>
          <ul className="mt-5 space-y-4">
            {studioJudges.map((j, i) => (
              <li key={i}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="font-semibold">{tr(j.name)}</span>
                  <span className="text-sm text-ink-soft tabular-nums">
                    {num(j.done, lang)}/{num(j.of, lang)}
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 rounded-full bg-indigo-wash">
                  <div className={`h-full rounded-full ${j.done === j.of ? "bg-leaf-ink" : "bg-indigo"}`} style={{ width: `${(j.done / j.of) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Every contest this organiser runs, newest first, each with its one next action */}
      <section aria-labelledby="contests-title" className="mt-6 rounded-3xl bg-white p-5 ring-1 ring-line sm:p-6">
        <h2 id="contests-title" className="font-display text-2xl font-semibold">
          {tr(p.contestsTitle)}
        </h2>
        <ul className="mt-4 divide-y divide-line">
          {list.map((c) => (
            <li key={c.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-indigo-wash text-indigo-ink">
                <FormatIcon format={c.format} className="size-5" />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${statusChip[c.status]}`}>{tr(p.status[c.status])}</span>
                  <span className="text-xs text-ink-soft">{tr(formats[c.format].label)}</span>
                </div>
                <h3 className="mt-1 font-display text-lg font-semibold">{tr(c.title)}</h3>
                <p className="text-sm text-ink-soft">
                  {num(c.entries, lang)} {tr(p.entries)} · {tr(c.deadline)}
                </p>
                {c.status === "judging" && (
                  <div className="mt-2 flex items-center gap-3">
                    <div className="h-2 w-40 rounded-full bg-indigo-wash">
                      <div className="h-full rounded-full bg-indigo" style={{ width: `${(c.judged / c.entries) * 100}%` }} />
                    </div>
                    <span className="text-xs text-ink-soft">
                      {num(c.judged, lang)}/{num(c.entries, lang)} {tr(p.judgedOf)}
                    </span>
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={() => toast.show(tr(p.soon))}
                className={`inline-flex min-h-11 shrink-0 items-center justify-center rounded-full px-5 font-semibold ${
                  c.status === "draft" ? "bg-indigo text-white hover:bg-indigo-ink" : "border-2 border-indigo text-indigo-ink hover:bg-indigo-wash"
                }`}
              >
                {tr(p.actions[c.status])}
              </button>
            </li>
          ))}
        </ul>
      </section>
      {toast.view}
    </AccountPage>
  );
}

/** Two questions only (name and format); the rest comes in the full wizard. */
function NewContest({ onCreate }: { onCreate: (title: string, format: Format) => void }) {
  const { tr } = useHome();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [format, setFormat] = useState<Format>("quiz");
  const [tried, setTried] = useState(false);
  return (
    <Dialog.Root
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setTimeout(() => (setTitle(""), setTried(false), setFormat("quiz")), 200);
      }}
    >
      <Dialog.Trigger className="inline-flex min-h-13 items-center gap-2 rounded-full bg-indigo px-6 text-lg font-semibold text-white hover:bg-indigo-ink">
        <span aria-hidden className="text-2xl leading-none">+</span>
        {tr(p.create)}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/50 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 max-h-[90dvh] overflow-y-auto rounded-t-3xl bg-white p-6 transition-all data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full sm:inset-x-auto sm:top-1/2 sm:bottom-auto sm:left-1/2 sm:w-[30rem] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-3xl sm:data-[ending-style]:translate-y-[-45%] sm:data-[ending-style]:opacity-0 sm:data-[starting-style]:translate-y-[-45%] sm:data-[starting-style]:opacity-0">
          <Dialog.Title className="font-display text-2xl font-semibold">{tr(p.newTitle)}</Dialog.Title>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault();
              setTried(true);
              if (!title.trim()) return document.getElementById("new-title")?.focus();
              onCreate(title.trim(), format);
              setOpen(false);
            }}
            className="mt-5 space-y-5"
          >
            <Field id="new-title" label={tr(p.newName)} value={title} onChange={setTitle} error={tried && !title.trim() ? tr(p.newErr) : undefined} />
            <fieldset>
              <legend className="font-semibold">{tr(p.newFormat)}</legend>
              <RadioGroup value={format} onValueChange={(v) => setFormat(v as Format)} className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {FORMATS.map((f) => (
                  <label
                    key={f}
                    className="flex min-h-14 cursor-pointer items-center gap-2 rounded-2xl border-2 border-line px-3 font-medium has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash has-[[data-checked]]:text-indigo-ink"
                  >
                    <Radio.Root value={f} className="sr-only">
                      <Radio.Indicator />
                    </Radio.Root>
                    <FormatIcon format={f} className="size-5" />
                    {tr(formats[f].label)}
                  </label>
                ))}
              </RadioGroup>
            </fieldset>
            <p className="text-sm text-ink-soft">{tr(p.newHint)}</p>
            <div className="flex gap-3">
              <button type="submit" className="min-h-13 flex-1 rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink">
                {tr(p.newCreate)}
              </button>
              <Dialog.Close className="min-h-13 rounded-full px-5 font-semibold text-ink-soft hover:text-ink">{tr(p.cancel)}</Dialog.Close>
            </div>
          </form>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
