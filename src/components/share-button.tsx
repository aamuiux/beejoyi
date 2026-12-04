"use client";

import { useState } from "react";
import { CheckIcon, ShareIcon } from "@/components/icons";
import { entryPage as p } from "@/lib/content";
import { useHome } from "@/lib/home-state";

/** The phone's own share sheet where there is one (WhatsApp, Messenger); otherwise copy the link. */
export function ShareButton({ path, title, compact = false }: { path: string; title: string; compact?: boolean }) {
  const { tr } = useHome();
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = `${window.location.origin}${path}`;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      /* the visitor closed the share sheet, or copying isn't allowed */
    }
  };
  return (
    <button
      type="button"
      onClick={share}
      aria-label={compact ? `${tr(p.share)}: ${title}` : undefined}
      title={compact ? tr(p.share) : undefined}
      className={
        compact
          ? "relative z-10 grid size-11 shrink-0 place-items-center rounded-full text-indigo-ink hover:bg-indigo-wash"
          : "inline-flex min-h-12 items-center gap-2 rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink"
      }
    >
      {copied && compact ? <CheckIcon className="size-5 text-leaf-ink" /> : <ShareIcon className="size-5" />}
      <span aria-live="polite" className={compact ? "sr-only" : ""}>
        {copied ? tr(p.copied) : compact ? "" : tr(p.share)}
      </span>
    </button>
  );
}
