"use client";

import Link from "next/link";
import { FormatIcon, TrophyIcon } from "@/components/icons";
import { formats, num, places, type Place, type ShowcaseArt, showcaseEntries } from "@/lib/content";
import { useHome } from "@/lib/home-state";
import { ShareButton } from "@/components/share-button";
import { PosterArt } from "./poster-art";

/** Background for each drawn sample artwork. */
const artBg: Record<Exclude<ShowcaseArt, object>, string> = {
  village: "#FFF4D6",
  pump: "#ECEBFE",
  story: "#E8F2EC",
  sunflower: "#FDE3E9",
};

export function ArtView({ art }: { art: ShowcaseArt }) {
  if (typeof art === "object") return <PosterArt shape={art.shape} ink={art.ink} />;
  if (art === "village")
    return (
      <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden>
        <circle cx="94" cy="20" r="10" fill="#FFC329" />
        <path d="M0 70 Q30 56 60 66 T120 62 V90 H0Z" fill="#7CC59A" />
        <path d="M22 66 V46 L36 34 L50 46 V66Z" fill="#C8133F" />
        <rect x="31" y="52" width="9" height="14" fill="#1E1E2E" />
        <path d="M70 66 V40 M62 48 Q70 30 78 48" stroke="#1F5A3E" strokeWidth="4" fill="none" />
      </svg>
    );
  if (art === "pump")
    return (
      <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden>
        <rect x="20" y="20" width="44" height="28" rx="3" fill="#6563F1" transform="rotate(-12 42 34)" />
        <path d="M30 26 L52 22 M28 36 L56 30" stroke="#fff" strokeWidth="2" />
        <path d="M44 50 V74 H80 V56" stroke="#1E1E2E" strokeWidth="5" fill="none" />
        <path d="M80 56 q6 10 0 14 q-6 -4 0 -14" fill="#4DA3FF" />
        <circle cx="98" cy="18" r="9" fill="#FFC329" />
      </svg>
    );
  if (art === "story")
    return (
      <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden>
        <rect x="24" y="10" width="72" height="72" rx="4" fill="#fff" stroke="#1F5A3E" strokeWidth="3" />
        {[24, 34, 44, 54, 64].map((y) => (
          <path key={y} d={`M34 ${y} H${y === 64 ? 66 : 86}`} stroke="#1F5A3E" strokeWidth="3" strokeLinecap="round" />
        ))}
      </svg>
    );
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full" aria-hidden>
      <path d="M60 50 V88" stroke="#1F8A5B" strokeWidth="5" />
      <path d="M60 72 Q44 62 40 72 Q50 80 60 72" fill="#1F8A5B" />
      {Array.from({ length: 12 }).map((_, i) => (
        <ellipse key={i} cx="60" cy="24" rx="6" ry="14" fill="#FFC329" transform={`rotate(${i * 30} 60 38)`} />
      ))}
      <circle cx="60" cy="38" r="11" fill="#6B4D00" />
    </svg>
  );
}

export const bgOf = (art: ShowcaseArt) => (typeof art === "object" ? art.bg : artBg[art]);

/** Medal colours: gold for 1st, silver for 2nd, bronze for 3rd, indigo for a special mention. */
export const medalClass: Record<Place, string> = {
  "1st": "bg-honey text-ink",
  "2nd": "bg-[#E4E6EE] text-ink",
  "3rd": "bg-[#F1D2B6] text-[#5A3414]",
  special: "bg-indigo text-white",
};

export function Medal({ place, className = "" }: { place: Place; className?: string }) {
  const { tr } = useHome();
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-bold shadow-[0_4px_10px_-4px_rgba(36,34,110,0.4)] ${medalClass[place]} ${className}`}
    >
      <TrophyIcon className="size-4" />
      {tr(places[place])}
    </span>
  );
}

type Entry = (typeof showcaseEntries)[number];

/** One winning entry: the work fills the card edge to edge, then who made it and for which contest. */
export function WinnerCard({ e, showScore = false, share = false }: { e: Entry; showScore?: boolean; share?: boolean }) {
  const { tr, lang } = useHome();
  return (
    <figure className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-white shadow-[0_24px_40px_-28px_rgba(36,34,110,0.45)] ring-1 ring-line transition-transform duration-200 hover:-translate-y-1">
      <div className="relative aspect-[4/3]" style={{ background: bgOf(e.art) }}>
        <Medal place={e.place} className="absolute top-3 left-3 z-10" />
        {/* Audio and video entries say so, so nobody expects a still picture */}
        {e.format !== "photo" && (
          <span className="absolute top-3 right-3 z-10 grid size-9 place-items-center rounded-full bg-white/90 text-ink shadow-sm" title={tr(formats[e.format].label)}>
            <FormatIcon format={e.format} className="size-4" />
            <span className="sr-only">{tr(formats[e.format].label)}</span>
          </span>
        )}
        <div className="absolute inset-0 px-5 pt-11 pb-4 sm:px-8 sm:pt-12 sm:pb-6">
          <ArtView art={e.art} />
        </div>
        {share && (
          <span className="absolute right-2 bottom-2 z-10 rounded-full bg-white shadow-sm">
            <ShareButton compact path={`/showcase/${e.id}`} title={`${tr(e.name)} · ${tr(e.contest)}`} />
          </span>
        )}
      </div>
      <figcaption className="flex flex-1 flex-col p-3 sm:p-5">
        <div className="mb-3 flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="font-display text-lg leading-tight font-semibold group-hover:text-indigo-ink max-sm:text-base sm:text-xl">
              {/* The whole card opens the entry (Fitts); the stretched link covers it */}
              <Link href={`/showcase/${e.id}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-3xl focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-indigo">
                {tr(e.name)}
              </Link>
            </p>
            <p className="text-sm text-ink-soft">{tr(e.cls)}</p>
          </div>
          {showScore && (
            <span className="shrink-0 rounded-2xl bg-indigo-wash px-2 py-1.5 sm:px-3 text-center font-display leading-none font-bold text-indigo-ink">
              <span className="text-xl sm:text-2xl">{num(e.score, lang)}</span>
              <span className="block text-xs font-semibold opacity-70">/{num(100, lang)}</span>
            </span>
          )}
        </div>
        <p className="mt-auto border-t border-line pt-3 text-sm font-medium">{tr(e.contest)}</p>
      </figcaption>
    </figure>
  );
}
