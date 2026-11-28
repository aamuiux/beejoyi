/**
 * Illustrations for "How it works". Each shows the real moment of the step,
 * so people recognise what they'll do. Swap for real photos when available
 * (same 4:3 frame).
 */

const INK = "#1E1E2E";
const INDIGO = "#6563F1";
const HONEY = "#FFC329";
const WHITE = "#FFFFFF";
const font = { fontFamily: "var(--font-anek), sans-serif", fontWeight: 700 };

/** Step 1: a phone showing a contest, a parent and child joining together. */
export function JoinArt({ cta }: { cta: string }) {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden>
      {/* phone */}
      <g transform="rotate(-6 120 130)">
        <rect x="62" y="28" width="116" height="200" rx="18" fill={INK} />
        <rect x="70" y="40" width="100" height="176" rx="11" fill={WHITE} />
        {/* contest poster on screen */}
        <rect x="78" y="50" width="84" height="58" rx="8" fill={HONEY} />
        <circle cx="120" cy="78" r="10" fill="none" stroke={INK} strokeWidth="3.5" />
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <line key={a} x1="120" y1="61" x2="120" y2="57" stroke={INK} strokeWidth="3.5" strokeLinecap="round" transform={`rotate(${a} 120 78)`} />
        ))}
        <rect x="78" y="116" width="70" height="7" rx="3.5" fill="#D9D8EA" />
        <rect x="78" y="129" width="50" height="7" rx="3.5" fill="#D9D8EA" />
        <rect x="78" y="146" width="32" height="14" rx="7" fill="#FFF4D6" />
        {/* join button with a finger tap */}
        <rect x="78" y="176" width="84" height="26" rx="13" fill={INDIGO} />
        <text x="120" y="193.5" textAnchor="middle" fontSize="12" fill={WHITE} style={font}>
          {cta}
        </text>
        <circle cx="146" cy="194" r="13" fill={INDIGO} opacity="0.25" />
      </g>
      {/* parent */}
      <circle cx="226" cy="82" r="20" fill="#B9825A" />
      <path d="M208 74 Q226 52 246 74 Q240 62 226 62 Q212 62 208 74Z" fill={INK} />
      <path d="M196 218 V140 Q196 112 226 112 Q256 112 256 140 V218Z" fill={INDIGO} />
      {/* child */}
      <circle cx="284" cy="140" r="15" fill="#C99470" />
      <path d="M270 136 Q284 116 298 136 Q296 126 284 125 Q272 126 270 136Z" fill={INK} />
      <path d="M266 218 V180 Q266 160 284 160 Q302 160 302 180 V218Z" fill={HONEY} />
      {/* holding hands */}
      <path d="M254 170 Q262 184 270 180" stroke="#B9825A" strokeWidth="7" strokeLinecap="round" fill="none" />
      {/* check badge */}
      <circle cx="196" cy="56" r="16" fill="#1F8A5B" />
      <path d="M188 56 l6 6 l10 -11" stroke={WHITE} strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Step 2: a phone camera framing a child's drawing, ready to upload. */
export function SubmitArt({ done }: { done: string }) {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden>
      {/* the drawing on the table */}
      <g transform="rotate(5 96 118)">
        <rect x="26" y="52" width="140" height="112" rx="4" fill={WHITE} stroke="#E3E2F0" strokeWidth="2" />
        <circle cx="140" cy="76" r="11" fill={HONEY} />
        <path d="M30 140 Q70 124 110 136 T162 132 V160 H30Z" fill="#7CC59A" />
        <path d="M58 136 V112 L76 96 L94 112 V136Z" fill="#C8133F" />
        <rect x="70" y="118" width="10" height="18" fill={INK} />
      </g>
      {/* crayons */}
      <rect x="40" y="186" width="70" height="10" rx="5" fill={INDIGO} transform="rotate(-8 75 191)" />
      <rect x="56" y="204" width="60" height="10" rx="5" fill={HONEY} transform="rotate(4 86 209)" />
      {/* phone with camera view */}
      <g transform="rotate(-4 228 128)">
        <rect x="170" y="30" width="116" height="200" rx="18" fill={INK} />
        <rect x="178" y="42" width="100" height="148" rx="10" fill="#F6F6FB" />
        {/* framed drawing */}
        <rect x="188" y="62" width="80" height="64" rx="3" fill={WHITE} />
        <circle cx="252" cy="76" r="7" fill={HONEY} />
        <path d="M190 112 Q212 102 236 110 T266 108 V124 H190Z" fill="#7CC59A" />
        <path d="M204 112 V98 L215 88 L226 98 V112Z" fill="#C8133F" />
        {/* viewfinder corners */}
        {[
          "M184 66 V56 H194",
          "M262 56 H272 V66",
          "M184 122 V132 H194",
          "M262 132 H272 V122",
        ].map((d) => (
          <path key={d} d={d} stroke={HONEY} strokeWidth="3.5" fill="none" strokeLinecap="round" />
        ))}
        {/* upload done chip */}
        <rect x="184" y="146" width="88" height="24" rx="12" fill="#1F8A5B" />
        <text x="228" y="162.5" textAnchor="middle" fontSize="11.5" fill={WHITE} style={font}>
          ✓ {done}
        </text>
        {/* shutter */}
        <circle cx="228" cy="208" r="12" fill={WHITE} />
        <circle cx="228" cy="208" r="16" fill="none" stroke={WHITE} strokeWidth="2.5" opacity="0.5" />
      </g>
      {/* flash sparkle */}
      <path d="M292 46 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4 l10 -4z" fill={HONEY} />
    </svg>
  );
}

/** Step 3: a skill scorecard with the child's name, 1–7 rows and a medal. */
export function CertificateArt({ name, title }: { name: string; title: string }) {
  return (
    <svg viewBox="0 0 320 240" className="h-full w-full" aria-hidden>
      {/* confetti */}
      {[
        [34, 40, INDIGO],
        [62, 22, "#C8133F"],
        [282, 30, INDIGO],
        [300, 70, "#1F8A5B"],
        [24, 196, "#1F8A5B"],
        [292, 206, "#C8133F"],
      ].map(([x, y, c], n) => (
        <rect key={n} x={x as number} y={y as number} width="10" height="5" rx="2.5" fill={c as string} transform={`rotate(${n * 35} ${x} ${y})`} />
      ))}
      {/* certificate */}
      <g transform="rotate(-3 160 118)">
        <rect x="40" y="44" width="240" height="156" rx="6" fill={WHITE} />
        <rect x="50" y="54" width="220" height="136" rx="3" fill="none" stroke={HONEY} strokeWidth="3" />
        <text x="160" y="86" textAnchor="middle" fontSize="15" fill={INDIGO} style={font}>
          {title}
        </text>
        <rect x="104" y="96" width="112" height="5" rx="2.5" fill="#E3E2F0" />
        <text x="160" y="132" textAnchor="middle" fontSize="24" fill={INK} style={font}>
          {name}
        </text>
        <path d="M96 140 H224" stroke={INK} strokeWidth="1.5" opacity="0.3" />
        {/* three rubric rows on a 1–7 scale: it's a scorecard, not just a certificate */}
        {[6, 5, 7].map((score, row) =>
          Array.from({ length: 7 }, (_, n) => (
            <rect key={`${row}-${n}`} x={72 + n * 17} y={150 + row * 12} width="14" height="6" rx="3" fill={n < score ? INDIGO : "#E3E2F0"} />
          )),
        )}
      </g>
      {/* medal */}
      <path d="M232 150 L218 206 L232 198 L242 212 L250 160Z" fill={INDIGO} />
      <path d="M262 150 L278 204 L264 197 L255 212 L246 160Z" fill="#4846D2" />
      <circle cx="248" cy="150" r="26" fill={HONEY} stroke="#E0A800" strokeWidth="3" />
      <path d="M248 136 l4.5 9.5 l10.5 1.3 l-7.7 7.2 l2 10.3 l-9.3 -5.1 l-9.3 5.1 l2 -10.3 l-7.7 -7.2 l10.5 -1.3z" fill={WHITE} />
    </svg>
  );
}

/**
 * The final call to action: a girl in school uniform on the top step, trophy raised,
 * two friends cheering from the lower steps. Same flat style as the steps above.
 */
export function WinnerArt({ label, places }: { label: string; places: [string, string, string] }) {
  const skin = ["#B9825A", "#8D5B3C", "#C68E62"];
  const confetti: [number, number, number, string][] = [
    [70, 60, 20, INDIGO],
    [120, 30, -30, WHITE],
    [160, 90, 45, "#CDEBDA"],
    [330, 40, 15, "#FFD3DD"],
    [380, 90, -40, INDIGO],
    [420, 40, 60, WHITE],
    [300, 120, -15, "#CDEBDA"],
    [60, 140, 35, "#FFD3DD"],
    [420, 170, -20, INDIGO],
    [190, 30, 70, "#FFD3DD"],
  ];
  return (
    <svg viewBox="0 0 480 400" preserveAspectRatio="xMidYMax meet" className="h-full w-full" role="img" aria-label={label}>
      {/* spotlight on the winner */}
      <path d="M240 -10 L130 300 H350Z" fill={WHITE} opacity="0.35" />
      <ellipse cx="240" cy="200" rx="150" ry="170" fill={WHITE} opacity="0.2" />
      {confetti.map(([x, y, r, c], i) =>
        i % 3 === 0 ? (
          <circle key={i} cx={x} cy={y} r="5" fill={c} />
        ) : (
          <rect key={i} x={x} y={y} width="8" height="16" rx="2" fill={c} transform={`rotate(${r} ${x + 4} ${y + 8})`} />
        ),
      )}

      {/* podium */}
      <rect x="170" y="290" width="140" height="110" fill={WHITE} />
      <rect x="60" y="330" width="110" height="70" fill="#DCDBFD" />
      <rect x="310" y="345" width="110" height="55" fill="#DCDBFD" />
      <text x="240" y="362" textAnchor="middle" fontSize="48" fill={INDIGO} style={font}>
        {places[0]}
      </text>
      <text x="115" y="381" textAnchor="middle" fontSize="34" fill={INDIGO} style={font}>
        {places[1]}
      </text>
      <text x="365" y="388" textAnchor="middle" fontSize="30" fill={INDIGO} style={font}>
        {places[2]}
      </text>

      {/* friend on step 2, clapping */}
      <path d="M98 330 L101 266 Q115 258 129 266 L132 330Z" fill="#1F8A5B" />
      <path d="M102 274 L113 294 M128 274 L117 294" stroke="#1F8A5B" strokeWidth="9" strokeLinecap="round" />
      <circle cx="115" cy="296" r="6" fill={skin[1]} />
      <rect x="110" y="246" width="10" height="12" fill={skin[1]} />
      <circle cx="115" cy="236" r="18" fill={skin[1]} />
      <path d="M97 234 Q98 214 115 214 Q133 214 133 234 Q127 223 115 223 Q103 223 97 234Z" fill={INK} />
      <circle cx="109" cy="236" r="2" fill={INK} />
      <circle cx="121" cy="236" r="2" fill={INK} />
      <path d="M109 244 Q115 249 121 244" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* friend on step 3, waving both arms */}
      <path d="M346 345 L349 283 Q365 275 381 283 L384 345Z" fill="#F28AA8" />
      <path d="M350 290 L334 258 M380 290 L396 258" stroke="#F28AA8" strokeWidth="9" strokeLinecap="round" />
      <circle cx="333" cy="254" r="6" fill={skin[2]} />
      <circle cx="397" cy="254" r="6" fill={skin[2]} />
      <rect x="360" y="263" width="10" height="12" fill={skin[2]} />
      <path d="M347 252 Q346 280 352 284 H378 Q384 280 383 252Z" fill={INK} />
      <circle cx="365" cy="253" r="18" fill={skin[2]} />
      <path d="M347 250 Q348 231 365 231 Q382 231 383 250 Q377 240 365 240 Q353 240 347 250Z" fill={INK} />
      <path d="M349 243 Q365 229 381 243" stroke={INDIGO} strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="359" cy="254" r="2" fill={INK} />
      <circle cx="371" cy="254" r="2" fill={INK} />
      <path d="M359 262 Q365 267 371 262" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />

      {/* the winner */}
      <rect x="223" y="250" width="12" height="38" fill={skin[0]} />
      <rect x="245" y="250" width="12" height="38" fill={skin[0]} />
      <rect x="219" y="284" width="20" height="8" rx="4" fill={INK} />
      <rect x="241" y="284" width="20" height="8" rx="4" fill={INK} />
      {/* white school shirt under a navy pinafore */}
      <path d="M214 178 Q240 166 266 178 L270 214 H210Z" fill={WHITE} />
      <path d="M220 182 H260 L276 258 H204Z" fill="#24226E" />
      {/* arms up, holding the trophy */}
      <path d="M216 184 L227 108 M264 184 L253 108" stroke={WHITE} strokeWidth="14" strokeLinecap="round" />
      <circle cx="228" cy="104" r="8" fill={skin[0]} />
      <circle cx="252" cy="104" r="8" fill={skin[0]} />
      {/* trophy */}
      <path d="M222 66 q-14 0 -12 13 q2 9 14 9" stroke="#6B4D00" strokeWidth="9" fill="none" />
      <path d="M258 66 q14 0 12 13 q-2 9 -14 9" stroke="#6B4D00" strokeWidth="9" fill="none" />
      <path d="M222 66 q-14 0 -12 13 q2 9 14 9" stroke={HONEY} strokeWidth="5" fill="none" />
      <path d="M258 66 q14 0 12 13 q-2 9 -14 9" stroke={HONEY} strokeWidth="5" fill="none" />
      <path d="M220 58 H260 Q260 94 240 100 Q220 94 220 58Z" fill={HONEY} stroke="#6B4D00" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M240 68 l3.2 6.6 l7.3 1 l-5.3 5 l1.3 7.2 l-6.5 -3.5 l-6.5 3.5 l1.3 -7.2 l-5.3 -5 l7.3 -1z" fill={WHITE} />
      <rect x="236" y="99" width="8" height="6" fill="#E0A800" />
      <rect x="226" y="104" width="28" height="7" rx="2" fill="#C99400" />
      {/* sparkles around the trophy */}
      <path d="M196 52 l3 8 l8 3 l-8 3 l-3 8 l-3 -8 l-8 -3 l8 -3z" fill={INDIGO} />
      <path d="M284 40 l2 6 l6 2 l-6 2 l-2 6 l-2 -6 l-6 -2 l6 -2z" fill={WHITE} />
      {/* head, two braids with white ribbons */}
      <rect x="234" y="158" width="12" height="14" fill={skin[0]} />
      <ellipse cx="216" cy="160" rx="6" ry="14" fill={INK} />
      <ellipse cx="264" cy="160" rx="6" ry="14" fill={INK} />
      <circle cx="216" cy="174" r="4" fill={WHITE} />
      <circle cx="264" cy="174" r="4" fill={WHITE} />
      <circle cx="240" cy="140" r="22" fill={skin[0]} />
      <path d="M218 140 Q217 112 240 112 Q263 112 262 140 Q256 124 240 124 Q224 124 218 140Z" fill={INK} />
      <circle cx="232" cy="141" r="2.4" fill={INK} />
      <circle cx="248" cy="141" r="2.4" fill={INK} />
      <circle cx="226" cy="149" r="4" fill="#F28AA8" opacity="0.5" />
      <circle cx="254" cy="149" r="4" fill="#F28AA8" opacity="0.5" />
      <path d="M231 150 Q240 159 249 150" stroke={INK} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      {/* medal */}
      <path d="M232 178 L240 198 L248 178" stroke="#4DA3FF" strokeWidth="5" fill="none" strokeLinejoin="round" />
      <circle cx="240" cy="203" r="8" fill={HONEY} stroke="#6B4D00" strokeWidth="2" />
    </svg>
  );
}
