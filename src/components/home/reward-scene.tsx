import type { CSSProperties } from "react";

/**
 * The closing scene: rewards float around a phone and a child peeks out of it.
 * Drawn so the middle 600 units carry the story; on a phone the sides are cropped, not squashed.
 * Honey is only used for rewards (trophy, coins, medal, star).
 */
export function RewardScene({ label }: { label: string }) {
  return (
    <svg viewBox="0 0 1200 360" preserveAspectRatio="xMidYMax slice" role="img" aria-label={label} className="absolute inset-0 h-full w-full">
      {/* Hills */}
      <path d="M0 360V244C100 244 180 226 290 244Q420 268 480 360Z" fill="#6563F1" />
      <path d="M1200 360V244C1100 244 1020 226 910 244Q780 268 720 360Z" fill="#6563F1" />
      <path d="M0 360V288C80 288 150 282 220 296Q330 318 380 360Z" fill="#4846D2" />
      <path d="M1200 360V288C1120 288 1050 282 980 296Q870 318 820 360Z" fill="#4846D2" />
      <ellipse cx="170" cy="286" rx="46" ry="9" fill="#4846D2" opacity=".35" />
      <ellipse cx="1030" cy="286" rx="46" ry="9" fill="#4846D2" opacity=".35" />

      {/* Confetti */}
      <g>
        <rect x="318" y="96" width="14" height="14" rx="3" fill="#B9B8FA" transform="rotate(20 325 103)" />
        <rect x="880" y="86" width="14" height="14" rx="3" fill="#F28AA8" transform="rotate(-18 887 93)" />
        <rect x="452" y="64" width="12" height="12" rx="3" fill="#6563F1" transform="rotate(32 458 70)" />
        <rect x="690" y="46" width="12" height="12" rx="3" fill="#B9B8FA" transform="rotate(-24 696 52)" />
        <rect x="262" y="190" width="12" height="12" rx="3" fill="#F28AA8" transform="rotate(12 268 196)" />
        <rect x="946" y="206" width="12" height="12" rx="3" fill="#B9B8FA" transform="rotate(40 952 212)" />
        <circle cx="508" cy="132" r="6" fill="#FFC329" />
        <circle cx="698" cy="116" r="6" fill="#6563F1" />
      </g>

      {/* Left: trophy, gem, coins. Each sits in its own outer <g> (position) and bobs in the inner one */}
      <g transform="translate(340 168) rotate(-12)">
        <g className="bob" style={{ "--d": "3.6s", "--delay": "-0.4s" } as CSSProperties}>
          <path d="M-32 -42H32V-6a32 32 0 0 1-64 0Z" fill="#FFC329" />
          <path d="M-32 -32H-50a15 15 0 0 0 17 26M32 -32H50a15 15 0 0 1-17 26" fill="none" stroke="#FFC329" strokeWidth="8" strokeLinecap="round" />
          <path d="M-19 -32V-8" stroke="#FFE08A" strokeWidth="7" strokeLinecap="round" />
          <rect x="-7" y="24" width="14" height="18" fill="#E0A100" />
          <rect x="-26" y="42" width="52" height="13" rx="4" fill="#FFC329" />
        </g>
      </g>
      <g transform="translate(258 270)">
        <g className="bob" style={{ "--d": "3s", "--delay": "-1.6s", "--bob": "-10px" } as CSSProperties}>
          <path d="M0-24L21-12V12L0 24L-21 12V-12Z" fill="#4DA3FF" />
          <path d="M0-24L21-12L0 0L-21-12Z" fill="#9CCDFF" />
        </g>
      </g>
      <g transform="translate(436 240)">
        <g className="bob" style={{ "--d": "3.2s", "--delay": "-2.2s", "--bob": "-9px" } as CSSProperties}>
          <ellipse cy="8" rx="38" ry="13" fill="#E0A100" />
          <ellipse rx="38" ry="13" fill="#FFC329" />
          <ellipse rx="24" ry="7.5" fill="#FFD766" />
        </g>
      </g>
      <g transform="translate(452 112) rotate(-8)">
        <g className="bob" style={{ "--d": "4s", "--delay": "-0.9s", "--bob": "-13px" } as CSSProperties}>
          <ellipse cy="7" rx="30" ry="11" fill="#E0A100" />
          <ellipse rx="30" ry="11" fill="#FFC329" />
          <ellipse rx="19" ry="6.5" fill="#FFD766" />
        </g>
      </g>

      {/* Right: medal, star, heart, certificate */}
      <g transform="translate(836 190)">
        <g className="bob" style={{ "--d": "3.8s", "--delay": "-1.2s" } as CSSProperties}>
          <path d="M-16 -44L-6 -8H6L16 -44Z" fill="#E0457B" />
          <circle cy="14" r="30" fill="#FFC329" />
          <circle cy="14" r="20" fill="#FFD766" />
          <path d="M0 2L4 11L14 12L7 19L9 29L0 24L-9 29L-7 19L-14 12L-4 11Z" fill="#FFC329" />
        </g>
      </g>
      <g transform="translate(752 96) rotate(14)">
        <g className="bob" style={{ "--d": "3.1s", "--delay": "-0.2s", "--bob": "-14px" } as CSSProperties}>
          <path d="M0-26L7.6-8.4L26-7L12 5L16.5 23.5L0 13.5L-16.5 23.5L-12 5L-26-7L-7.6-8.4Z" fill="#FFC329" />
        </g>
      </g>
      <g transform="translate(930 112) rotate(12)">
        <g className="bob" style={{ "--d": "3.4s", "--delay": "-2.6s", "--bob": "-11px" } as CSSProperties}>
          <path d="M0 24C-36-2-26-30-7-26C-2-25 0-20 0-17C0-20 2-25 7-26C26-30 36-2 0 24Z" fill="#F28AA8" />
        </g>
      </g>
      <g transform="translate(962 258) rotate(-10)">
        <g className="bob" style={{ "--d": "4.2s", "--delay": "-1.9s", "--bob": "-9px" } as CSSProperties}>
          <rect x="-38" y="-26" width="76" height="52" rx="6" fill="#fff" />
          <rect x="-30" y="-18" width="60" height="6" rx="3" fill="#B9B8FA" />
          <rect x="-30" y="-6" width="40" height="5" rx="2.5" fill="#E4E6EE" />
          <rect x="-30" y="4" width="48" height="5" rx="2.5" fill="#E4E6EE" />
          <circle cx="22" cy="12" r="8" fill="#FFC329" />
        </g>
      </g>

      {/* The phone, with a child peeking out of it */}
      <rect x="506" y="138" width="188" height="300" rx="38" fill="#fff" stroke="#6563F1" strokeWidth="9" />
      <rect x="534" y="166" width="132" height="24" rx="12" fill="#B9B8FA" />
      <rect x="534" y="166" width="78" height="24" rx="12" fill="#6563F1" />
      <g>
        <path d="M542 360V330a58 58 0 0 1 116 0V360Z" fill="#6563F1" />
        <circle cx="600" cy="298" r="46" fill="#F2C29B" />
        <path d="M553 292a47 47 0 0 1 94 0c-14-14-32-20-47-20s-33 6-47 20Z" fill="#1E1E2E" />
        <rect x="552" y="284" width="96" height="9" rx="4.5" fill="#FFC329" />
        <ellipse cx="582" cy="306" rx="8" ry="10" fill="#fff" />
        <ellipse cx="618" cy="306" rx="8" ry="10" fill="#fff" />
        <circle cx="584" cy="308" r="4.5" fill="#1E1E2E" />
        <circle cx="620" cy="308" r="4.5" fill="#1E1E2E" />
        <path d="M588 326Q600 336 612 326" fill="none" stroke="#1E1E2E" strokeWidth="4" strokeLinecap="round" />
        <circle cx="570" cy="322" r="6" fill="#F28AA8" opacity=".55" />
        <circle cx="630" cy="322" r="6" fill="#F28AA8" opacity=".55" />
        {/* Hands holding the phone's edge */}
        <circle cx="548" cy="348" r="13" fill="#F2C29B" />
        <circle cx="652" cy="348" r="13" fill="#F2C29B" />
      </g>
    </svg>
  );
}
