"use client";

import { useEffect, useState } from "react";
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
      <Field
        id={codeId}
        label={tr(auth.code)}
        value={code}
        onChange={(v) => setCode(digitsOnly(v).slice(0, 6))}
        inputMode="numeric"
        autoComplete="one-time-code"
        placeholder="••••••"
        hint={tr(auth.demo)}
        error={tried && !codeOk ? tr(auth.errCode) : undefined}
        big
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

/** Prototype: signs in straight away, as a Google account would after its own consent screen. */
export function GoogleButton({ onClick }: { onClick: () => void }) {
  const { tr } = useHome();
  return (
    <button
      type="button"
      onClick={onClick}
      className="flex min-h-13 w-full items-center justify-center gap-3 rounded-full border border-line bg-white font-semibold hover:border-ink/40"
    >
      <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
        <path fill="#4285F4" d="M22.5 12.3c0-.8-.1-1.5-.2-2.2H12v4.2h5.9a5 5 0 0 1-2.2 3.3v2.7h3.6c2.1-1.9 3.2-4.8 3.2-8Z" />
        <path fill="#34A853" d="M12 23c3 0 5.5-1 7.3-2.7l-3.6-2.7c-1 .7-2.2 1-3.7 1-2.9 0-5.3-1.9-6.2-4.5H2.1v2.8A11 11 0 0 0 12 23Z" />
        <path fill="#FBBC05" d="M5.8 14.1a6.6 6.6 0 0 1 0-4.2V7.1H2.1a11 11 0 0 0 0 9.8l3.7-2.8Z" />
        <path fill="#EA4335" d="M12 5.4c1.6 0 3.1.6 4.2 1.6l3.2-3.2A11 11 0 0 0 2.1 7.1l3.7 2.8C6.7 7.3 9.1 5.4 12 5.4Z" />
      </svg>
      {tr(auth.google)}
    </button>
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
