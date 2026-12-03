import type { CSSProperties } from "react";

/**
 * A looping preview of each game, drawn in SVG so it stays sharp and light on mobile data.
 * It plays like a GIF; swap in recorded GIFs or video once the game screens exist.
 * The motion lives in globals.css (.g-*).
 */
const v = (o: Record<string, string>) => o as CSSProperties;

function Frame({ bg, children }: { bg: string; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" aria-hidden className="h-full w-full" style={{ background: bg }}>
      {children}
    </svg>
  );
}

function Tile({ x, y, n, fill, ink = "#1E1E2E" }: { x: number; y: number; n: number; fill: string; ink?: string }) {
  return (
    <>
      <rect x={x} y={y} width="52" height="52" rx="9" fill={fill} />
      <text x={x + 26} y={y + 33} textAnchor="middle" fontSize="20" fontWeight="700" fill={ink}>
        {n}
      </text>
    </>
  );
}

function Merge2048() {
  const cell = (c: number, r: number) => ({ x: 70 + c * 62, y: 30 + r * 62 });
  return (
    <Frame bg="#ECEBFE">
      <rect x="60" y="20" width="196" height="196" rx="16" fill="#fff" />
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <rect key={`${r}${c}`} {...cell(c, r)} width="52" height="52" rx="9" fill="#F4F4FA" />))}
      <Tile {...cell(0, 2)} n={64} fill="#6563F1" ink="#fff" />
      <Tile {...cell(1, 2)} n={512} fill="#FFC329" />
      {/* Two pairs slide together and double */}
      {[
        { r: 0, n: 2, sum: 4, fill: "#DCDBFD", to: "#B9B8FA", delay: "0s" },
        { r: 1, n: 8, sum: 16, fill: "#B9B8FA", to: "#6563F1", delay: "-1.8s" },
      ].map((m) => (
        <g key={m.r}>
          <g className="g-slide" style={v({ "--dx": "124px", "--delay": m.delay })}>
            <Tile {...cell(0, m.r)} n={m.n} fill={m.fill} />
          </g>
          <g className="g-slide" style={v({ "--dx": "62px", "--delay": m.delay })}>
            <Tile {...cell(1, m.r)} n={m.n} fill={m.fill} />
          </g>
          <g className="g-merge" style={v({ "--delay": m.delay })}>
            <Tile {...cell(2, m.r)} n={m.sum} fill={m.to} ink={m.r ? "#fff" : "#1E1E2E"} />
          </g>
        </g>
      ))}
    </Frame>
  );
}

function Gomoku() {
  const at = (n: number) => 40 + n * 40;
  const y = (n: number) => 40 + n * 32;
  const moves: [number, number, boolean][] = [
    [1, 4, true], [2, 4, false], [2, 3, true], [4, 2, false], [3, 2, true], [3, 4, false], [4, 1, true], [1, 2, false], [5, 0, true],
  ];
  return (
    <Frame bg="#F2D9A6">
      {Array.from({ length: 7 }, (_, i) => (
        <path key={`v${i}`} d={`M${at(i)} ${y(0)}V${y(5)}`} stroke="#8A5A33" strokeWidth="1.5" opacity=".55" />
      ))}
      {Array.from({ length: 6 }, (_, i) => (
        <path key={`h${i}`} d={`M${at(0)} ${y(i)}H${at(6)}`} stroke="#8A5A33" strokeWidth="1.5" opacity=".55" />
      ))}
      {moves.map(([c, r, dark], i) => (
        <circle key={i} className="g-appear" style={v({ "--delay": `${i * 0.28}s` })} cx={at(c)} cy={y(r)} r="13" fill={dark ? "#1E1E2E" : "#fff"} stroke="#1E1E2E" strokeOpacity=".3" />
      ))}
      {/* Five in a row */}
      <path className="g-line" pathLength={1} d={`M${at(1)} ${y(4)}L${at(5)} ${y(0)}`} stroke="#6563F1" strokeWidth="7" strokeLinecap="round" fill="none" />
    </Frame>
  );
}

function Mancala() {
  const px = (i: number) => 92 + i * 46;
  const colors = ["#FFC329", "#6563F1", "#fff"];
  return (
    <Frame bg="#E8F2EC">
      <rect x="16" y="54" width="288" height="132" rx="40" fill="#8A5A33" />
      <ellipse cx="46" cy="120" rx="17" ry="48" fill="#6B4426" />
      <ellipse cx="274" cy="120" rx="17" ry="48" fill="#6B4426" />
      {[0, 1, 2, 3].flatMap((i) => [94, 146].map((cy) => <circle key={`${i}${cy}`} cx={px(i)} cy={cy} r="20" fill="#6B4426" />))}
      {[0, 1, 2, 3].flatMap((i) =>
        [[-6, -4], [7, 3]].map(([dx, dy], j) => <circle key={`s${i}${j}`} cx={px(i) + dx} cy={146 + dy} r="6" fill={colors[(i + j) % 3]} />),
      )}
      {/* Seeds are sown from the first pit into the ones after it */}
      {[1, 2, 3].map((step) => (
        <circle key={step} className="g-hop" style={v({ "--dx": `${step * 46}px`, "--delay": `${step * 0.22}s` })} cx={px(0) + (step - 2) * 7} cy={94 + (step % 2) * 6} r="6.5" fill={colors[step % 3]} />
      ))}
      <circle cx="274" cy="104" r="6" fill="#FFC329" />
      <circle cx="270" cy="130" r="6" fill="#fff" />
      <circle cx="46" cy="124" r="6" fill="#6563F1" />
    </Frame>
  );
}

/** A drawn hand: 0 = rock, 1 = paper, 2 = scissors */
function Hand({ shape }: { shape: number }) {
  const skin = "#F2C29B";
  return (
    <g>
      <rect x="-14" y="16" width="28" height="40" rx="10" fill={skin} />
      <circle r="27" fill={skin} />
      {shape === 0 && <path d="M-16 -14V-2M-5 -18V-4M6 -18V-4M17 -14V-2" stroke="#D99E73" strokeWidth="3" strokeLinecap="round" />}
      {shape === 1 && <path d="M-18 -8L-24 -46M-6 -14L-8 -56M7 -14L9 -56M19 -8L25 -46" stroke={skin} strokeWidth="11" strokeLinecap="round" />}
      {shape === 2 && <path d="M-7 -12L-22 -56M7 -12L22 -56" stroke={skin} strokeWidth="12" strokeLinecap="round" />}
    </g>
  );
}

function RockPaperScissors() {
  return (
    <Frame bg="#FFE3EA">
      {[
        { x: 88, turn: 62, offset: 0, sleeve: "#6563F1" },
        { x: 232, turn: -62, offset: 1, sleeve: "#1F8A5B" },
      ].map((side) => (
        <g key={side.x} transform={`translate(${side.x} 124)`}>
          <g className="g-shake">
            <g transform={`rotate(${side.turn})`}>
              {[0, 1, 2].map((i) => (
                <g key={i} className={`g-frame ${i ? "g-later" : ""}`} style={v({ "--delay": `${i - 3}s` })}>
                  <Hand shape={(i + side.offset) % 3} />
                </g>
              ))}
              <rect x="-18" y="48" width="36" height="22" rx="7" fill={side.sleeve} />
            </g>
          </g>
        </g>
      ))}
      <path d="M164 82L148 122H161L155 158L176 112H162L174 82Z" fill="#6563F1" />
    </Frame>
  );
}

export function GameMotion({ k }: { k: string }) {
  if (k === "2048") return <Merge2048 />;
  if (k === "gomoku") return <Gomoku />;
  if (k === "mancala") return <Mancala />;
  return <RockPaperScissors />;
}
