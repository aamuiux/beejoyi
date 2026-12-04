"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ClockIcon, LockIcon } from "@/components/icons";
import { formatGuides, num, quiz as q, quizSets, submit as s, type Contest, type Lang } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { Check, LearnCard, Step } from "./submit-parts";

type State = {
  learned: boolean;
  /** when the clock started; 0 until the quiz is opened */
  startedAt: number;
  answers: (number | null)[];
  own: boolean;
  rules: boolean;
  receipt: string;
};

const clock = (secs: number, lang: Lang) => num(`${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`, lang);

/**
 * A quiz has nothing to upload: step 2 is the quiz itself. One question on screen,
 * a numbered map to jump around, and a clock that keeps running through a refresh.
 */
export function QuizEntry({ c }: { c: Contest }) {
  const { tr, lang } = useHome();
  const questions = quizSets[c.cat] ?? quizSets.all!;
  const total = questions.length;
  const key = `bj-quiz-${c.id}`;
  const blank: State = { learned: false, startedAt: 0, answers: Array(total).fill(null), own: false, rules: false, receipt: "" };

  const [st, setSt] = useState<State>(blank);
  const [loaded, setLoaded] = useState(false);
  const [at, setAt] = useState(0);
  const [now, setNow] = useState(0);
  const workRef = useRef<HTMLDivElement>(null);
  const set = (patch: Partial<State>) => setSt((p) => ({ ...p, ...patch }));

  useEffect(() => {
    const saved = localStorage.getItem(key);
    /* eslint-disable react-hooks/set-state-in-effect -- restoring browser-only state after hydration */
    if (saved) setSt((p) => ({ ...p, ...JSON.parse(saved) }));
    setNow(Date.now());
    setLoaded(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [key]);

  useEffect(() => {
    if (loaded) localStorage.setItem(key, JSON.stringify(st));
  }, [st, loaded, key]);

  const running = st.startedAt > 0 && !st.receipt;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setNow(Date.now()), 500);
    return () => clearInterval(id);
  }, [running]);

  const limit = q.minutes * 60;
  const left = st.startedAt ? Math.max(0, limit - Math.max(0, Math.floor((now - st.startedAt) / 1000))) : limit;
  const timeUp = running && left === 0;
  const answered = st.answers.filter((a) => a !== null).length;
  const blocker = !st.learned ? tr(s.needs.learn) : !st.startedAt ? tr(q.needStart) : !st.own || !st.rules ? tr(s.needs.checks) : null;

  if (st.receipt) {
    return (
      <div className="rounded-3xl border border-line bg-white p-6 text-center sm:p-10">
        <div aria-hidden className="mx-auto grid size-20 place-items-center rounded-full bg-leaf-ink text-4xl text-white">
          ✓
        </div>
        <h2 className="display mt-5 text-4xl font-bold">{tr(q.doneTitle)}</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">{tr(q.doneBody)}</p>
        <p className="mt-4 font-semibold">
          {tr(q.answered)}: {num(answered, lang)} / {num(total, lang)}
        </p>
        <p className="mt-2 text-sm">
          {tr(s.receipt)}: <span className="font-mono font-semibold">{st.receipt}</span>
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/contests" className="inline-flex min-h-12 items-center justify-center rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink">
            {tr(s.more)}
          </Link>
          <button
            type="button"
            onClick={() => {
              setSt(blank);
              setAt(0);
            }}
            className="min-h-12 rounded-full border border-ink/15 px-6 font-semibold hover:border-ink"
          >
            {tr(q.again)}
          </button>
        </div>
      </div>
    );
  }

  const question = questions[at];

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!blocker) {
          set({ receipt: `BJ-${c.id.toUpperCase()}-${Math.floor(1000 + Math.random() * 9000)}` });
          window.scrollTo({ top: 0 });
        }
      }}
      className="space-y-6"
    >
      <Step n={1} title={tr(s.learn.title)} done={st.learned}>
        <LearnCard
          points={formatGuides.quiz.learn.map((l) => tr(l))}
          learned={st.learned}
          onDone={() => {
            set({ learned: true });
            setTimeout(() => workRef.current?.scrollIntoView({ block: "start" }), 50);
          }}
        />
      </Step>

      <div ref={workRef} className="scroll-mt-24">
        <Step n={2} title={tr(q.title)} locked={!st.learned}>
          {!st.learned ? (
            <p className="flex items-center gap-3 rounded-2xl bg-paper p-4 text-ink-soft">
              <LockIcon className="size-5 shrink-0" />
              {tr(q.locked)}
            </p>
          ) : !st.startedAt ? (
            <div className="rounded-2xl bg-indigo-wash p-5 text-center sm:p-8">
              <dl className="mx-auto grid max-w-sm grid-cols-2 gap-3">
                {[
                  [q.questions, num(total, lang)],
                  [q.time, `${num(q.minutes, lang)} ${tr(q.min)}`],
                ].map(([label, value], i) => (
                  <div key={i} className="rounded-2xl bg-white p-3">
                    <dt className="text-sm text-ink-soft">{tr(label as typeof q.time)}</dt>
                    <dd className="display text-3xl font-bold text-indigo-ink">{value as string}</dd>
                  </div>
                ))}
              </dl>
              <p className="mx-auto mt-4 max-w-md">{tr(q.startNote)}</p>
              <button
                type="button"
                onClick={() => {
                  setNow(Date.now());
                  set({ startedAt: Date.now() });
                }}
                className="mt-5 min-h-13 w-full rounded-full bg-indigo px-10 text-lg font-semibold text-white hover:bg-indigo-ink sm:w-auto"
              >
                {tr(q.start)}
              </button>
              <p className="mt-3 text-sm text-ink-soft">{tr(q.sample)}</p>
            </div>
          ) : (
            <div>
              {/* The clock and progress stay above the question */}
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold">
                  {tr(q.question)} {num(at + 1, lang)} / {num(total, lang)}
                </p>
                <p
                  role="timer"
                  aria-label={tr(q.timeLeft)}
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-semibold tabular-nums ${left <= 60 ? "bg-alert/10 text-alert" : "bg-indigo-wash text-indigo-ink"}`}
                >
                  <ClockIcon className="size-4" />
                  {clock(left, lang)}
                </p>
              </div>
              <div className="mt-3 h-2 rounded-full bg-line" aria-hidden>
                <div className="h-full rounded-full bg-indigo transition-all" style={{ width: `${(answered / total) * 100}%` }} />
              </div>

              <p id="quiz-q" className="mt-5 font-display text-xl font-semibold sm:text-2xl">
                {tr(question.q)}
              </p>
              <RadioGroup
                key={at}
                aria-labelledby="quiz-q"
                value={st.answers[at]}
                disabled={timeUp}
                onValueChange={(v) => set({ answers: st.answers.map((a, i) => (i === at ? (v as number) : a)) })}
                className="mt-4 grid gap-3 sm:grid-cols-2"
              >
                {question.options.map((o, i) => (
                  <label
                    key={i}
                    className="flex min-h-16 cursor-pointer items-center gap-3 rounded-2xl border-2 border-line bg-white px-4 py-3 font-medium has-[[data-checked]]:border-indigo has-[[data-checked]]:bg-indigo-wash has-[[data-disabled]]:cursor-default"
                  >
                    <Radio.Root value={i} className="grid size-6 shrink-0 place-items-center rounded-full border-2 border-ink/25 data-[checked]:border-indigo">
                      <Radio.Indicator className="size-3 rounded-full bg-indigo" />
                    </Radio.Root>
                    {tr(o)}
                  </label>
                ))}
              </RadioGroup>

              {timeUp && (
                <p role="alert" className="mt-4 rounded-xl bg-alert/10 p-3 font-medium text-alert">
                  {tr(q.timeUp)}
                </p>
              )}

              <div className="mt-5 flex justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setAt(at - 1)}
                  disabled={at === 0}
                  className="min-h-12 rounded-full border border-line px-6 font-semibold hover:border-ink/40 disabled:opacity-40"
                >
                  {tr(q.prev)}
                </button>
                <button
                  type="button"
                  onClick={() => setAt(at + 1)}
                  disabled={at === total - 1}
                  className="min-h-12 rounded-full border-2 border-indigo px-6 font-semibold text-indigo-ink hover:bg-indigo-wash disabled:opacity-40"
                >
                  {tr(q.next)}
                </button>
              </div>

              <div className="mt-5 border-t border-line pt-4">
                <p className="text-sm text-ink-soft">{tr(q.map)}</p>
                <ol className="mt-2 flex flex-wrap gap-2">
                  {questions.map((_, i) => (
                    <li key={i}>
                      <button
                        type="button"
                        onClick={() => setAt(i)}
                        aria-current={i === at ? "step" : undefined}
                        aria-label={`${tr(q.question)} ${num(i + 1, lang)}: ${tr(st.answers[i] === null ? q.open : q.answered)}`}
                        className={`grid size-11 place-items-center rounded-xl border-2 font-semibold ${
                          st.answers[i] === null ? "border-line bg-white text-ink-soft" : "border-indigo bg-indigo text-white"
                        } ${i === at ? "ring-2 ring-indigo ring-offset-2" : ""}`}
                      >
                        {num(i + 1, lang)}
                      </button>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          )}
        </Step>
      </div>

      <Step n={3} title={tr(s.steps.check)}>
        <div className="space-y-4">
          <Check checked={st.own} onChange={(own) => set({ own })} required>
            {tr(q.own)}
          </Check>
          <Check checked={st.rules} onChange={(rules) => set({ rules })} required>
            {tr(s.checks.rules)}{" "}
            <Link href={`/contests/${c.id}#rules`} className="font-semibold text-indigo-ink underline underline-offset-2">
              {tr(s.readRules)}
            </Link>
          </Check>
        </div>
      </Step>

      <div className="sticky bottom-0 z-20 -mx-4 border-t border-line bg-paper/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur sm:mx-0 sm:rounded-2xl sm:border sm:px-5">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p className="min-w-0 basis-full text-sm sm:flex-1 sm:basis-0" aria-live="polite">
            {blocker ? (
              <span className="text-ink-soft">{blocker}</span>
            ) : answered < total ? (
              <span className="text-ink-soft">{tr(q.unanswered).replace("{n}", num(total - answered, lang))}</span>
            ) : (
              <span className="font-semibold text-leaf-ink">✓ {tr(q.ready)}</span>
            )}
          </p>
          <button
            type="submit"
            disabled={!!blocker}
            className="min-h-13 w-full rounded-full bg-indigo px-8 text-lg font-semibold text-white hover:bg-indigo-ink disabled:cursor-not-allowed disabled:bg-ink/20 disabled:text-ink/50 sm:w-auto"
          >
            {tr(q.submit)}
          </button>
        </div>
      </div>
    </form>
  );
}
