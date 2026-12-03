"use client";

import { Dialog } from "@base-ui/react/dialog";
import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { ages, cats, num, t, type AgeKey, type CatKey } from "@/lib/content";
import { useHome } from "@/lib/home-state";

/* Search and filter controls shared by /contests and /showcase, so both pages work the same way. */

export function SearchBox({ id, label, value, onChange }: { id: string; label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div role="search" className="mt-6 flex max-w-2xl items-center gap-2 rounded-full border border-line bg-white px-4 focus-within:border-indigo">
      <svg viewBox="0 0 24 24" className="size-5 shrink-0 text-ink-soft" aria-hidden>
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" fill="none" />
        <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <label htmlFor={id} className="sr-only">
        {label}
      </label>
      <input
        id={id}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={label}
        className="min-h-13 min-w-0 flex-1 bg-transparent text-base outline-none placeholder:text-ink-soft"
      />
    </div>
  );
}

export const chipClass =
  "min-h-11 rounded-full border border-line bg-white px-3.5 text-sm font-medium hover:border-indigo data-[pressed]:border-indigo data-[pressed]:bg-indigo data-[pressed]:text-white";

export function AgeChips({
  value,
  onChange,
}: {
  value: AgeKey[];
  onChange: (v: AgeKey[]) => void;
}) {
  const { tr, lang } = useHome();
  return (
    <ToggleGroup
      multiple
      value={value}
      onValueChange={(v) => onChange(v as AgeKey[])}
      aria-label={tr(t.list.age)}
      className="flex flex-wrap gap-2"
    >
      {ages.map((a) => (
        <Toggle
          key={a.key}
          value={a.key}
          className="min-h-10 rounded-full border border-line bg-white px-3.5 text-sm font-medium hover:border-indigo data-[pressed]:border-indigo data-[pressed]:bg-indigo data-[pressed]:text-white"
        >
          {a.label[lang]}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

export function SubjectChips({
  value,
  onChange,
}: {
  value: CatKey;
  onChange: (v: CatKey) => void;
}) {
  const { tr, lang } = useHome();
  return (
    <ToggleGroup
      value={[value]}
      onValueChange={(v) => onChange((v[0] as CatKey) ?? "all")}
      aria-label={tr(t.list.subject)}
      className="flex flex-wrap gap-2"
    >
      {cats.map((c) => (
        <Toggle
          key={c.key}
          value={c.key}
          className="min-h-10 rounded-full border border-line bg-white px-3.5 text-sm font-medium hover:border-ink/40 data-[pressed]:border-ink data-[pressed]:bg-ink data-[pressed]:text-white"
        >
          {c.label[lang]}
        </Toggle>
      ))}
    </ToggleGroup>
  );
}

/** The Filter button and its drawer: a bottom sheet on phones (thumb reach), a right-side drawer on desktop */
export function FilterDrawer({
  activeCount,
  countLabel,
  onClear,
  children,
}: {
  activeCount: number;
  countLabel: string;
  onClear: () => void;
  children: React.ReactNode;
}) {
  const { tr, lang } = useHome();
  return (
    <Dialog.Root>
      <Dialog.Trigger className="flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-ink/20 bg-white px-4 text-sm font-semibold">
        <svg viewBox="0 0 24 24" className="size-4" aria-hidden>
          <path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        {tr(t.list.filters)}
        {activeCount > 0 && (
          <span className="grid size-5 place-items-center rounded-full bg-indigo text-xs text-white">{num(activeCount, lang)}</span>
        )}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/40 transition-opacity data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup className="fixed inset-x-0 bottom-0 z-50 flex max-h-[85dvh] flex-col rounded-t-3xl bg-white transition-transform data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full lg:inset-y-0 lg:right-0 lg:left-auto lg:max-h-none lg:w-[26rem] lg:rounded-none lg:rounded-l-3xl lg:data-[ending-style]:translate-x-full lg:data-[ending-style]:translate-y-0 lg:data-[starting-style]:translate-x-full lg:data-[starting-style]:translate-y-0">
          <div className="flex items-center justify-between px-5 pt-5">
            <Dialog.Title className="font-display text-2xl font-semibold">{tr(t.list.filters)}</Dialog.Title>
            <Dialog.Close aria-label="Close" className="grid size-11 place-items-center rounded-full hover:bg-indigo-wash">
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </Dialog.Close>
          </div>
          <div className="flex-1 space-y-7 overflow-y-auto px-5 py-5">{children}</div>
          <div className="flex gap-3 border-t border-line p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
            <button type="button" onClick={onClear} className="min-h-12 rounded-full px-4 font-semibold text-ink-soft hover:text-ink">
              {tr(t.list.clearAll)}
            </button>
            {/* Says the outcome, not "Apply" */}
            <Dialog.Close className="min-h-12 flex-1 rounded-full bg-indigo font-semibold text-white hover:bg-indigo-ink">
              {countLabel} {tr(t.list.show)}
            </Dialog.Close>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
