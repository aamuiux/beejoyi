"use client";

import { useEffect, useRef, useState } from "react";
import { auth, num } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { digitsOnly, Field, normalPhone, phoneOk } from "./form-bits";

/**
 * Phone number, then a one-time code. Used by log in, sign up and the join flow.
 * `extra` renders above the phone field (e.g. a name), and `canSend` validates it first.
 * Prototype: any 6 digits verify.
 */
export function PhoneOtp({
  idPrefix,
  submitLabel,
  onVerified,
  extra,
  canSend = () => true,
}: {
  idPrefix: string;
  submitLabel: string;
  onVerified: (phone: string) => void;
  extra?: React.ReactNode;
  canSend?: () => boolean;
}) {
  const { tr, lang } = useHome();
  const [stage, setStage] = useState<"phone" | "code">("phone");
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [tried, setTried] = useState(false);
  const [wait, setWait] = useState(0);

  useEffect(() => {
    if (wait <= 0) return;
    const id = setTimeout(() => setWait((w) => w - 1), 1000);
    return () => clearTimeout(id);
  }, [wait]);

  const phoneId = `${idPrefix}-phone`;
  const codeId = `${idPrefix}-code`;
  const codeOk = digitsOnly(code).length === 6;

  if (stage === "phone")
    return (
      <form
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          setTried(true);
          const extraOk = canSend();
          if (!extraOk) return;
          if (!phoneOk(phone)) return document.getElementById(phoneId)?.focus();
          setTried(false);
          setStage("code");
          setWait(30);
          setTimeout(() => document.getElementById(codeId)?.focus(), 50);
        }}
        className="space-y-4"
      >
        {extra}
        <Field
          id={phoneId}
          label={tr(auth.phone)}
          value={phone}
          onChange={setPhone}
          type="tel"
          placeholder="01XXXXXXXXX"
          error={tried && !phoneOk(phone) ? tr(auth.errPhone) : undefined}
          big
        />
        <button type="submit" className="min-h-13 w-full rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink">
          {tr(auth.sendCode)}
        </button>
      </form>
    );

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        setTried(true);
        if (!codeOk) return document.getElementById(codeId)?.focus();
        onVerified(normalPhone(phone));
      }}
      className="space-y-4"
    >
      <p className="text-ink-soft">
        {tr(auth.codeSent)} <strong className="text-ink tabular-nums">{normalPhone(phone)}</strong>{" "}
        <button type="button" onClick={() => (setStage("phone"), setCode(""), setTried(false))} className="min-h-11 font-semibold text-indigo-ink underline underline-offset-4">
          {tr(auth.change)}
        </button>
      </p>
      <OtpBoxes
        id={codeId}
        label={tr(auth.code)}
        hint={tr(auth.demo)}
        value={code}
        onChange={setCode}
        // all six typed: carry on without an extra tap
        onComplete={() => onVerified(normalPhone(phone))}
        error={tried && !codeOk ? tr(auth.errCode) : undefined}
      />
      <button type="submit" className="min-h-13 w-full rounded-full bg-indigo text-lg font-semibold text-white hover:bg-indigo-ink">
        {submitLabel}
      </button>
      <p className="text-center text-sm text-ink-soft">
        {wait > 0 ? (
          tr(auth.resendIn).replace("{s}", num(wait, lang))
        ) : (
          <button type="button" onClick={() => setWait(30)} className="min-h-11 font-semibold text-indigo-ink underline underline-offset-4">
            {tr(auth.resend)}
          </button>
        )}
      </p>
    </form>
  );
}

/**
 * Google and Facebook, side by side. Prototype: each signs in straight away, as the provider
 * would after its own consent screen.
 */
export function SocialButtons({ onSignIn }: { onSignIn: (provider: "google" | "facebook") => void }) {
  const { tr } = useHome();
  const base = "flex min-h-13 w-full items-center justify-center gap-2.5 rounded-full border font-semibold";
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button type="button" onClick={() => onSignIn("google")} className={`${base} border-line bg-white hover:border-ink/40`}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.2-4.8 3.2-8Z" />
          <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23Z" />
          <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8Z" />
          <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4Z" />
        </svg>
        {tr(auth.google)}
      </button>
      <button type="button" onClick={() => onSignIn("facebook")} className={`${base} border-[#1877F2] bg-[#1877F2] text-white hover:bg-[#0F66D8]`}>
        <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
          <path fill="currentColor" d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12Z" />
        </svg>
        {tr(auth.facebook)}
      </button>
    </div>
  );
}

export function OrLine() {
  const { tr } = useHome();
  return (
    <p className="flex items-center gap-3 text-sm text-ink-soft">
      <span className="h-px flex-1 bg-line" />
      {tr(auth.or)}
      <span className="h-px flex-1 bg-line" />
    </p>
  );
}

/**
 * Six boxes, one digit each. Typing moves forward, Backspace moves back, arrows move freely,
 * and pasting (or the phone's SMS autofill) fills every box at once. Bangla digits are accepted.
 */
export function OtpBoxes({
  id,
  label,
  hint,
  value,
  onChange,
  onComplete,
  error,
}: {
  id: string;
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  onComplete?: (v: string) => void;
  error?: string;
}) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  // Each box keeps its own slot, and a ref holds the latest digits so fast typing
  // (or a keyboard that fires several keys before React re-renders) never loses one.
  const [digits, setDigits] = useState<string[]>(() => Array.from({ length: 6 }, (_, i) => value[i] ?? ""));
  const latest = useRef(digits);
  const focus = (i: number) => refs.current[Math.max(0, Math.min(5, i))]?.focus();

  const commit = (next: string[]) => {
    latest.current = next;
    setDigits(next);
    const v = next.join("");
    onChange(v);
    return v;
  };

  const put = (from: number, raw: string) => {
    const incoming = digitsOnly(raw);
    if (!incoming) return;
    const next = [...latest.current];
    let i = from;
    for (const d of incoming) {
      if (i > 5) break;
      next[i++] = d;
    }
    const v = commit(next);
    focus(i);
    if (v.length === 6) onComplete?.(v);
  };

  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <fieldset aria-describedby={describedBy}>
      <legend className="font-semibold">{label}</legend>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-ink-soft">
          {hint}
        </p>
      )}
      <div className="mt-2 flex gap-2 sm:gap-3">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={i === 0 ? id : `${id}-${i}`}
            aria-label={`${label} ${i + 1}`}
            inputMode="numeric"
            autoComplete={i === 0 ? "one-time-code" : "off"}
            maxLength={i === 0 ? 6 : 1}
            value={d}
            aria-invalid={error ? true : undefined}
            onFocus={(e) => e.target.select()}
            onChange={(e) => {
              const v = e.target.value;
              if (!v) {
                const next = [...latest.current];
                next[i] = "";
                commit(next);
                return;
              }
              put(i, v.length > 1 ? v : v.slice(-1));
            }}
            onPaste={(e) => {
              e.preventDefault();
              put(i, e.clipboardData.getData("text"));
            }}
            onKeyDown={(e) => {
              if (e.key === "Backspace" && !latest.current[i] && i > 0) {
                e.preventDefault();
                const next = [...latest.current];
                next[i - 1] = "";
                commit(next);
                focus(i - 1);
              } else if (e.key === "ArrowLeft") {
                e.preventDefault();
                focus(i - 1);
              } else if (e.key === "ArrowRight") {
                e.preventDefault();
                focus(i + 1);
              }
            }}
            className={`aspect-square w-full min-w-0 max-w-14 rounded-xl border-2 bg-white text-center font-display text-2xl font-semibold outline-none transition-colors focus:border-indigo focus:bg-indigo-wash ${
              error ? "border-alert" : d ? "border-indigo/50" : "border-line"
            }`}
          />
        ))}
      </div>
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-alert">
          {error}
        </p>
      )}
    </fieldset>
  );
}
