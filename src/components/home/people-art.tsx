import type { Portrait } from "@/lib/content";

/**
 * Drawn portraits and family scenes, in the same flat style as the step art.
 * Placeholders until real, consented photos arrive (same round / 4:3 frames).
 */

const INK = "#1E1E2E";
const HONEY = "#FFC329";

export function MentorPortrait({ look }: { look: Portrait }) {
  const { skin, hair, top, glasses } = look;
  return (
    <svg viewBox="0 0 120 120" className="h-full w-full" aria-hidden>
      <rect width="120" height="120" fill="#ECEBFE" />
      {/* things behind the head */}
      {hair === "long" && <path d="M36 56 Q34 24 60 24 Q86 24 84 56 L88 100 Q60 108 32 100Z" fill={INK} />}
      {hair === "hijab" && <path d="M30 62 Q28 20 60 20 Q92 20 90 62 L98 112 Q60 124 22 112Z" fill="#B58DB6" />}
      {hair === "bun" && <circle cx="60" cy="27" r="10" fill={INK} />}
      {/* shoulders and neck */}
      <path d="M14 120 Q16 88 60 86 Q104 88 106 120Z" fill={top} />
      {hair !== "hijab" && <rect x="52" y="70" width="16" height="20" rx="4" fill={skin} />}
      {hair === "hijab" && <path d="M40 84 Q60 98 80 84 L84 100 Q60 110 36 100Z" fill="#B58DB6" />}
      {/* head */}
      <ellipse cx="60" cy="56" rx={hair === "hijab" ? 17 : 20} ry={hair === "hijab" ? 20 : 23} fill={skin} />
      {/* hair in front */}
      {hair === "short" && <path d="M39 54 Q37 30 60 30 Q83 30 81 54 Q77 40 60 40 Q43 40 39 54Z" fill={INK} />}
      {(hair === "long" || hair === "bun") && <path d="M39 52 Q41 32 60 32 Q79 32 81 52 Q73 39 60 39 Q47 39 39 52Z" fill={INK} />}
      {hair === "hijab" && <path d="M41 52 Q42 34 60 34 Q78 34 79 52 Q72 42 60 42 Q48 42 41 52Z" fill="#9C6F9E" />}
      {/* face */}
      <circle cx="52" cy="58" r="2.3" fill={INK} />
      <circle cx="68" cy="58" r="2.3" fill={INK} />
      <circle cx="47" cy="65" r="3.5" fill="#F28AA8" opacity="0.35" />
      <circle cx="73" cy="65" r="3.5" fill="#F28AA8" opacity="0.35" />
      <path d="M52 67 Q60 74 68 67" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {glasses && (
        <g stroke={INK} strokeWidth="1.8" fill="none">
          <circle cx="52" cy="58" r="6" />
          <circle cx="68" cy="58" r="6" />
          <path d="M58 58 H62" />
        </g>
      )}
    </svg>
  );
}

/** A parent with a hand on their child's shoulder; the child holds up a certificate. */
export function FamilyArt({ tone, label }: { tone: { bg: string; adult: string; kid: string }; label: string }) {
  return (
    <svg viewBox="0 0 320 300" className="h-full w-full" role="img" aria-label={label}>
      <circle cx="170" cy="176" r="124" fill={tone.bg} />
      {[
        [62, 70, 20],
        [268, 60, -25],
        [286, 150, 40],
        [48, 170, -15],
      ].map(([x, y, r], i) => (
        <rect key={i} x={x} y={y} width="8" height="16" rx="2" fill={i % 2 ? HONEY : "#FFFFFF"} transform={`rotate(${r} ${x + 4} ${y + 8})`} />
      ))}
      {/* parent */}
      <path d="M152 300 V196 Q152 164 190 164 Q228 164 228 196 V300Z" fill={tone.adult} />
      <rect x="181" y="138" width="18" height="30" rx="5" fill="#B9825A" />
      <circle cx="190" cy="126" r="26" fill="#B9825A" />
      <path d="M164 124 Q164 96 190 96 Q216 96 216 124 Q208 108 190 108 Q172 108 164 124Z" fill={INK} />
      <circle cx="181" cy="128" r="2.6" fill={INK} />
      <circle cx="199" cy="128" r="2.6" fill={INK} />
      <path d="M181 139 Q190 146 199 139" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* child */}
      <path d="M92 300 V236 Q92 214 120 214 Q148 214 148 236 V300Z" fill={tone.kid} />
      <rect x="113" y="196" width="14" height="22" rx="4" fill="#C68E62" />
      <circle cx="120" cy="186" r="21" fill="#C68E62" />
      <path d="M99 184 Q99 162 120 162 Q141 162 141 184 Q134 172 120 172 Q106 172 99 184Z" fill={INK} />
      <circle cx="113" cy="188" r="2.2" fill={INK} />
      <circle cx="127" cy="188" r="2.2" fill={INK} />
      <path d="M113 197 Q120 203 127 197" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />
      {/* parent's arm round the child's shoulder */}
      <path d="M160 206 Q146 214 138 222" stroke={tone.adult} strokeWidth="13" fill="none" strokeLinecap="round" />
      <circle cx="137" cy="223" r="7" fill="#B9825A" />
      {/* the certificate */}
      <g transform="rotate(-7 128 262)">
        <rect x="88" y="236" width="80" height="54" rx="4" fill="#FFFFFF" stroke={HONEY} strokeWidth="4" />
        <rect x="100" y="248" width="44" height="5" rx="2.5" fill="#6563F1" />
        <rect x="100" y="259" width="56" height="4" rx="2" fill="#E3E2F0" />
        <rect x="100" y="268" width="36" height="4" rx="2" fill="#E3E2F0" />
        <circle cx="152" cy="276" r="9" fill={HONEY} stroke="#C99400" strokeWidth="2" />
      </g>
      <circle cx="94" cy="262" r="7" fill="#C68E62" />
      <circle cx="160" cy="254" r="7" fill="#C68E62" />
    </svg>
  );
}
