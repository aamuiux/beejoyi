"use client";

const BN = "০১২৩৪৫৬৭৮৯";

/** Accept Bangla digits, spaces, dashes and +880 (Postel), then normalise to 01XXXXXXXXX. */
export const normalPhone = (v: string) => {
  const d = v.replace(/[০-৯]/g, (x) => String(BN.indexOf(x))).replace(/\D/g, "");
  return d.startsWith("880") ? `0${d.slice(3)}` : d;
};
export const phoneOk = (v: string) => /^01[3-9]\d{8}$/.test(normalPhone(v));
export const digitsOnly = (v: string) => v.replace(/[০-৯]/g, (x) => String(BN.indexOf(x))).replace(/\D/g, "");

/** A labelled text input with its hint and error tied to it for screen readers. */
export function Field({
  id,
  label,
  value,
  onChange,
  error,
  hint,
  type = "text",
  placeholder,
  autoComplete,
  inputMode,
  maxLength,
  big,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  hint?: string;
  type?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: "tel" | "numeric" | "text" | "email";
  maxLength?: number;
  big?: boolean;
}) {
  const describedBy = [hint && `${id}-hint`, error && `${id}-err`].filter(Boolean).join(" ") || undefined;
  return (
    <div>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="text-sm text-ink-soft">
          {hint}
        </p>
      )}
      <input
        id={id}
        type={type}
        inputMode={inputMode ?? (type === "tel" ? "tel" : undefined)}
        autoComplete={autoComplete ?? (type === "tel" ? "tel" : "off")}
        value={value}
        placeholder={placeholder}
        maxLength={maxLength}
        onChange={(e) => onChange(e.target.value)}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={`mt-1 w-full rounded-xl border border-line bg-white px-3 outline-none focus:border-indigo aria-[invalid=true]:border-alert ${
          big ? "min-h-14 text-xl tracking-wide" : "min-h-12 text-base"
        }`}
      />
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm font-semibold text-alert">
          {error}
        </p>
      )}
    </div>
  );
}
