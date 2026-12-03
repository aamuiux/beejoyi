import type { CSSProperties } from "react";

/**
 * Three rising steps: care for a seedling, take part, then grow and celebrate.
 * The words are HTML placed over the steps, so they follow the language toggle.
 * Positions are percentages of the 480 x 400 drawing, which the box matches exactly.
 */
export function MissionArt({ label, steps }: { label: string; steps: string[] }) {
  const words = [
    { left: "5%", top: "77%", color: "text-indigo-ink" },
    { left: "35%", top: "72%", color: "text-white" },
    { left: "65%", top: "66%", color: "text-white" },
  ];
  return (
    <div className="relative mx-auto aspect-[6/5] w-full max-w-xl overflow-hidden rounded-[2rem] bg-indigo-wash">
      <div className="absolute inset-0">
        <svg viewBox="0 0 480 400" role="img" aria-label={label} className="h-full w-full">
          <circle cx="386" cy="104" r="92" fill="#fff" opacity=".7" />
          {/* Steps */}
          <path d="M24 400V294a14 14 0 0 1 14-14H168V400Z" fill="#B9B8FA" />
          <path d="M168 400V258a14 14 0 0 1 14-14H312V400Z" fill="#6563F1" />
          <path d="M312 400V232a14 14 0 0 1 14-14H442a14 14 0 0 1 14 14V400Z" fill="#4846D2" />

          {/* 1. A seedling being watered */}
          <path d="M78 246H122L115 280H85Z" fill="#E0457B" />
          <rect x="74" y="239" width="52" height="11" rx="4" fill="#F28AA8" />
          <path d="M100 240V204" stroke="#1F8A5B" strokeWidth="6" strokeLinecap="round" />
          <path d="M100 216Q74 214 70 192Q96 190 100 216Z" fill="#1F8A5B" />
          <path d="M100 208Q124 206 132 182Q104 180 100 208Z" fill="#7CC59A" />
          <g className="bob" style={{ "--d": "3.6s", "--bob": "-7px" } as CSSProperties}>
            <path d="M44 126H84L80 160H48Z" fill="#6563F1" />
            <path d="M82 134L106 150" stroke="#6563F1" strokeWidth="8" strokeLinecap="round" />
            <path d="M46 132Q26 140 46 154" fill="none" stroke="#6563F1" strokeWidth="6" />
            <circle cx="110" cy="165" r="3.5" fill="#4DA3FF" />
            <circle cx="102" cy="175" r="3.5" fill="#4DA3FF" />
            <circle cx="116" cy="180" r="3" fill="#4DA3FF" />
          </g>

          {/* 2. A child taking part, pencil in hand */}
          <path d="M228 244V224M252 244V224" stroke="#1E1E2E" strokeWidth="10" strokeLinecap="round" />
          <path d="M212 228V196a28 28 0 0 1 56 0V228Z" fill="#1F8A5B" />
          <path d="M262 192L286 168" stroke="#F2C29B" strokeWidth="10" strokeLinecap="round" />
          <path d="M218 192L206 214" stroke="#F2C29B" strokeWidth="10" strokeLinecap="round" />
          <g transform="rotate(38 292 148)">
            <rect x="286" y="124" width="12" height="46" rx="2" fill="#E0457B" />
            <path d="M286 124L292 108L298 124Z" fill="#F2C29B" />
            <path d="M290 113L292 108L294 113Z" fill="#1E1E2E" />
          </g>
          <circle cx="240" cy="144" r="27" fill="#F2C29B" />
          <path d="M212 144a28 28 0 0 1 56 0c-10-10-18-13-28-13s-20 4-28 13Z" fill="#1E1E2E" />
          <circle cx="231" cy="148" r="3.5" fill="#1E1E2E" />
          <circle cx="249" cy="148" r="3.5" fill="#1E1E2E" />
          <path d="M232 157Q240 165 248 157" fill="none" stroke="#1E1E2E" strokeWidth="3" strokeLinecap="round" />

          {/* 3. Grown, and lifting the trophy */}
          <path d="M372 218V198M396 218V198" stroke="#1E1E2E" strokeWidth="10" strokeLinecap="round" />
          <path d="M354 204V162a30 30 0 0 1 60 0V204Z" fill="#E0457B" />
          <path d="M358 162L346 78M410 162L422 78" stroke="#F2C29B" strokeWidth="10" strokeLinecap="round" />
          <circle cx="384" cy="110" r="27" fill="#F2C29B" />
          <path d="M356 112a28 28 0 0 1 56 0c-6-4-8-12-12-14c-10 9-30 12-44 14Z" fill="#1E1E2E" />
          <path d="M373 114q4-5 8 0M389 114q4-5 8 0" fill="none" stroke="#1E1E2E" strokeWidth="3" strokeLinecap="round" />
          <path d="M373 122Q384 136 395 122Z" fill="#1E1E2E" />
          <g transform="translate(0 -14)">
          <g className="bob" style={{ "--d": "3.2s", "--delay": "-1s", "--bob": "-6px" } as CSSProperties}>
            <path d="M356 30H412V52a28 28 0 0 1-56 0Z" fill="#FFC329" />
            <path d="M356 38H342a12 12 0 0 0 16 22M412 38H426a12 12 0 0 1-16 22" fill="none" stroke="#FFC329" strokeWidth="6" />
            <rect x="378" y="78" width="12" height="9" fill="#E0A100" />
            <rect x="344" y="85" width="80" height="10" rx="4" fill="#FFC329" />
          </g>
          </g>

          {/* Stars and confetti */}
          <g className="bob" style={{ "--d": "4s", "--delay": "-2s" } as CSSProperties}>
            <path d="M178 62L184 76L199 77L187 87L191 102L178 94L165 102L169 87L157 77L172 76Z" fill="#FFC329" />
          </g>
          <rect x="120" y="76" width="12" height="12" rx="3" fill="#B9B8FA" transform="rotate(24 126 82)" />
          <rect x="296" y="64" width="12" height="12" rx="3" fill="#F28AA8" transform="rotate(-18 302 70)" />
          <rect x="444" y="164" width="11" height="11" rx="3" fill="#6563F1" transform="rotate(30 449 169)" />
        </svg>
      </div>
      <ol aria-hidden>
        {steps.map((s, i) => (
          <li
            key={s}
            className={`display absolute w-[30%] text-center text-base font-bold sm:text-2xl ${words[i].color}`}
            style={{ left: words[i].left, top: words[i].top, fontVariationSettings: '"wdth" 100' }}
          >
            {s}
          </li>
        ))}
      </ol>
    </div>
  );
}
