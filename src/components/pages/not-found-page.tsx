"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { notFoundPage as p } from "@/lib/content";
import { useHome } from "@/lib/home-state";

/** "404" with the zero played by a puzzled medal. Drawn, so it stays sharp and needs no image. */
function LostMedal({ label }: { label: string }) {
  const four = "M92 18 L22 132 H128 M96 74 V186";
  return (
    <svg viewBox="0 0 520 240" role="img" aria-label={label} className="mx-auto w-full max-w-xl">
      <ellipse cx="260" cy="222" rx="215" ry="11" fill="#24226e" opacity="0.08" />
      <g fill="none" stroke="#6563f1" strokeWidth="34" strokeLinecap="round" strokeLinejoin="round">
        <path d={four} transform="translate(12 18)" />
        <path d={four} transform="translate(372 18)" />
      </g>
      <g className="bob" style={{ "--bob": "-10px" } as React.CSSProperties}>
        {/* ribbon */}
        <path d="M222 6h30l20 52-27 12ZM298 6h-30l-20 52 27 12Z" fill="#4846d2" />
        <circle cx="260" cy="128" r="76" fill="#ffc329" />
        <circle cx="260" cy="128" r="58" fill="#fff4d6" />
        {/* one raised eyebrow, a round mouth: "where did it go?" */}
        <circle cx="238" cy="118" r="7" fill="#1e1e2e" />
        <circle cx="282" cy="118" r="7" fill="#1e1e2e" />
        <path d="M227 102q10-6 21-1M271 93q11-8 22-1" fill="none" stroke="#1e1e2e" strokeWidth="4" strokeLinecap="round" />
        <circle cx="261" cy="150" r="9" fill="#1e1e2e" />
      </g>
      <g className="bob" style={{ "--d": "2.8s", "--delay": "0.4s" } as React.CSSProperties}>
        <path d="M338 20c2-14 24-14 24 1 0 10-12 9-12 20" fill="none" stroke="#1e1e2e" strokeWidth="7" strokeLinecap="round" />
        <circle cx="350" cy="56" r="4.5" fill="#1e1e2e" />
      </g>
    </svg>
  );
}

export function NotFoundPage() {
  const { tr } = useHome();
  const router = useRouter();
  const [q, setQ] = useState("");

  return (
    <main className="bg-indigo-wash">
      <div className="mx-auto max-w-3xl px-4 py-12 text-center sm:px-6 sm:py-20">
        <LostMedal label={tr(p.artAlt)} />
        <h1 className="display mt-6 text-4xl font-bold text-balance sm:text-5xl">{tr(p.title)}</h1>
        <p className="mx-auto mt-3 max-w-md text-lg text-ink-soft">{tr(p.body)}</p>

        <form
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            router.push(q.trim() ? `/contests?q=${encodeURIComponent(q.trim())}` : "/contests");
          }}
          className="mx-auto mt-8 flex max-w-md gap-2 rounded-full bg-white p-1.5 ring-1 ring-line focus-within:ring-2 focus-within:ring-indigo"
        >
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            aria-label={tr(p.search)}
            placeholder={tr(p.searchPh)}
            className="min-h-12 w-full min-w-0 rounded-full bg-transparent px-4 text-base outline-none"
          />
          <button type="submit" className="min-h-12 shrink-0 rounded-full bg-indigo px-6 font-semibold text-white hover:bg-indigo-ink">
            {tr(p.searchBtn)}
          </button>
        </form>

        <Link href="/" className="mt-4 inline-flex min-h-12 items-center rounded-full border-2 border-indigo bg-white px-7 font-semibold text-indigo-ink">
          {tr(p.home)}
        </Link>

        <p className="mt-10 font-semibold">{tr(p.or)}</p>
        <ul className="mt-3 flex flex-wrap justify-center gap-2">
          {p.links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-12 items-center rounded-full bg-white px-5 font-medium ring-1 ring-line hover:text-indigo-ink hover:ring-indigo">
                {tr(l.l)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
