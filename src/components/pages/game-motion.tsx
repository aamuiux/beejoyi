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

type Piece = "pawn" | "rook" | "knight" | "king";

/** Simple chess pieces, drawn around (0, 0) to sit in a 40 px square */
function ChessPiece({ kind, dark }: { kind: Piece; dark?: boolean }) {
  const fill = dark ? "#1E1E2E" : "#fff";
  return (
    <g fill={fill} stroke="#1E1E2E" strokeWidth="1.5" strokeLinejoin="round">
      {kind === "pawn" && (
        <>
          <path d="M-8 11Q-3 3-4-3H4Q3 3 8 11Z" />
          <circle cy="-7" r="6" />
        </>
      )}
      {kind === "rook" && <path d="M-9 11L-7-4H-10V-14H-5V-10H-2.500V-14H2.500V-10H5V-14H10V-4H7L9 11Z" />}
      {kind === "knight" && <path d="M-8 11Q-9 1 0-4L-9-2L-11-7L-1-15L2-18L4-14Q11-9 9 11Z" />}
      {kind === "king" && <path d="M-9 11L-7 2Q-13-8-3-8H-1.500V-11H-5V-14H-1.500V-17H1.500V-14H5V-11H1.500V-8H3Q13-8 7 2L9 11Z" />}
      <rect x="-12" y="11" width="24" height="6" rx="2" />
    </g>
  );
}

function Chess() {
  const x = (col: number) => 60 + col * 40;
  const y = (row: number) => 40 + row * 40;
  const still: [number, number, Piece, boolean][] = [
    [0, 0, "rook", true], [4, 0, "king", true], [1, 1, "pawn", true], [5, 1, "pawn", true],
    [0, 3, "pawn", false], [5, 3, "pawn", false], [1, 4, "rook", false], [3, 4, "king", false],
  ];
  return (
    <Frame bg="#ECEBFE">
      <rect x="32" y="12" width="256" height="216" rx="14" fill="#6B4426" />
      {[0, 1, 2, 3, 4].flatMap((r) =>
        [0, 1, 2, 3, 4, 5].map((i) => <rect key={`${r}${i}`} x={x(i) - 20} y={y(r) - 20} width="40" height="40" fill={(r + i) % 2 ? "#B98457" : "#F2D9A6"} />),
      )}
      {still.map(([i, r, kind, dark]) => (
        <g key={`${i}${r}`} transform={`translate(${x(i)} ${y(r)})`}>
          <ChessPiece kind={kind} dark={dark} />
        </g>
      ))}
      {/* The knight jumps in an L and takes the pawn */}
      <g transform={`translate(${x(3)} ${y(1)})`}>
        <g className="g-take">
          <ChessPiece kind="pawn" dark />
        </g>
      </g>
      <g transform={`translate(${x(2)} ${y(3)})`}>
        <g className="g-hop" style={v({ "--dx": "40px", "--dy": "-80px" })}>
          <ChessPiece kind="knight" />
        </g>
      </g>
    </Frame>
  );
}

function ConnectFour() {
  const x = (col: number) => 70 + col * 30;
  const y = (row: number) => 52 + row * 30;
  // column, row (5 = bottom), mine
  const moves: [number, number, boolean][] = [
    [1, 5, true], [2, 5, false], [2, 4, true], [3, 5, false], [4, 5, false], [3, 4, true], [4, 4, false], [3, 3, false], [4, 3, true], [4, 2, true],
  ];
  const mine = "#6563F1";
  const theirs = "#E0457B";
  return (
    <Frame bg="#E6F0FF">
      <rect x="48" y="30" width="224" height="194" rx="16" fill="#2B2D5C" />
      {[0, 1, 2, 3, 4, 5].flatMap((r) => [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={`${r}${i}`} cx={x(i)} cy={y(r)} r="11.500" fill="#E6F0FF" />))}
      {moves.map(([i, r, me], n) => (
        <circle key={n} className="g-drop" style={v({ "--delay": `${n * 0.22}s`, "--from": `${-y(r)}px` })} cx={x(i)} cy={y(r)} r="11.500" fill={me ? mine : theirs} />
      ))}
      {/* Four on the diagonal */}
      <path className="g-line" pathLength={1} d={`M${x(1)} ${y(5)}L${x(4)} ${y(2)}`} stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </Frame>
  );
}

function Symbol({ kind }: { kind: number }) {
  if (kind === 0) return <circle r="13" fill="#E0457B" />;
  if (kind === 1) return <path d="M0-15L14 11H-14Z" fill="#1F8A5B" />;
  return <rect x="-12" y="-12" width="24" height="24" rx="4" fill="#6563F1" />;
}

function MemoryMatch() {
  const x = (col: number) => 76 + col * 56;
  const y = (row: number) => 52 + row * 68;
  // Two pairs turn over in turn; the other cards stay face down
  const flips: Record<string, [number, string]> = { "0-0": [0, "0s"], "2-1": [0, "0.35s"], "1-2": [1, "2.2s"], "3-0": [1, "2.55s"] };
  return (
    <Frame bg="#FFF1D6">
      {[0, 1, 2].flatMap((r) =>
        [0, 1, 2, 3].map((i) => {
          const flip = flips[`${i}-${r}`];
          return (
            <g key={`${r}${i}`} transform={`translate(${x(i)} ${y(r)})`}>
              {flip && (
                <g className="g-face" style={v({ "--delay": flip[1] })}>
                  <rect x="-24" y="-29" width="48" height="58" rx="9" fill="#fff" stroke="#1E1E2E" strokeOpacity=".15" />
                  <Symbol kind={flip[0]} />
                </g>
              )}
              <g className={flip ? "g-back" : undefined} style={flip ? v({ "--delay": flip[1] }) : undefined}>
                <rect x="-24" y="-29" width="48" height="58" rx="9" fill="#6563F1" />
                <circle r="9" fill="none" stroke="#fff" strokeWidth="3" opacity=".7" />
              </g>
            </g>
          );
        }),
      )}
    </Frame>
  );
}

function Sudoku() {
  const x = (col: number) => 70 + col * 20;
  const y = (row: number) => 30 + row * 20;
  const given: [number, number, number][] = [
    [0, 0, 5], [1, 0, 3], [4, 0, 7], [0, 1, 6], [3, 1, 1], [4, 1, 9], [5, 1, 5], [1, 2, 9], [2, 2, 8], [7, 2, 6],
    [0, 3, 8], [4, 3, 6], [8, 3, 3], [0, 4, 4], [3, 4, 8], [5, 4, 3], [8, 4, 1], [0, 5, 7], [4, 5, 2], [8, 5, 6],
    [1, 6, 6], [6, 6, 2], [7, 6, 8], [3, 7, 4], [4, 7, 1], [5, 7, 9], [8, 7, 5], [4, 8, 8], [7, 8, 7], [8, 8, 9],
  ];
  const filled: [number, number, number][] = [[2, 0, 4], [3, 0, 6], [5, 0, 8], [6, 0, 9], [7, 0, 1], [8, 0, 2]];
  const digit = (col: number, row: number, n: number, ink: string) => (
    <text x={x(col) + 10} y={y(row) + 15} textAnchor="middle" fontSize="13" fontWeight="700" fill={ink}>
      {n}
    </text>
  );
  return (
    <Frame bg="#E8F2EC">
      <rect x="62" y="22" width="196" height="196" rx="12" fill="#fff" />
      <rect x={x(0)} y={y(0)} width="180" height="20" fill="#ECEBFE" />
      {Array.from({ length: 10 }, (_, i) => (
        <path key={i} d={`M${x(i)} ${y(0)}V${y(9)}M${x(0)} ${y(i)}H${x(9)}`} stroke="#1E1E2E" strokeWidth={i % 3 ? 0.7 : 2} opacity={i % 3 ? 0.35 : 0.85} />
      ))}
      {given.map(([i, r, n]) => (
        <g key={`${i}${r}`}>{digit(i, r, n, "#1E1E2E")}</g>
      ))}
      {/* The top row fills in, one number at a time */}
      {filled.map(([i, r, n], k) => (
        <g key={k} className="g-appear" style={v({ "--delay": `${k * 0.4}s` })}>
          {digit(i, r, n, "#4846D2")}
        </g>
      ))}
    </Frame>
  );
}

function TicTacToe() {
  const x = (col: number) => 96 + col * 64;
  const y = (row: number) => 56 + row * 64;
  const moves: [number, number, boolean][] = [[1, 1, true], [1, 0, false], [0, 0, true], [2, 1, false], [2, 2, true]];
  return (
    <Frame bg="#ECEBFE">
      <rect x="56" y="16" width="208" height="208" rx="18" fill="#fff" />
      <path d="M128 32V208M192 32V208M72 88H248M72 152H248" stroke="#B9B8FA" strokeWidth="5" strokeLinecap="round" />
      {moves.map(([i, r, cross], n) => (
        <g key={n} transform={`translate(${x(i)} ${y(r)})`}>
          <g className="g-appear" style={v({ "--delay": `${n * 0.45}s` })}>
            {cross ? (
              <path d="M-16-16L16 16M16-16L-16 16" stroke="#6563F1" strokeWidth="9" strokeLinecap="round" />
            ) : (
              <circle r="18" fill="none" stroke="#E0457B" strokeWidth="9" />
            )}
          </g>
        </g>
      ))}
      <path className="g-line" pathLength={1} d={`M${x(0) - 22} ${y(0) - 22}L${x(2) + 22} ${y(2) + 22}`} stroke="#1E1E2E" strokeWidth="6" strokeLinecap="round" fill="none" />
    </Frame>
  );
}

export function GameMotion({ k }: { k: string }) {
  if (k === "2048") return <Merge2048 />;
  if (k === "gomoku") return <Gomoku />;
  if (k === "mancala") return <Mancala />;
  if (k === "chess") return <Chess />;
  if (k === "connect4") return <ConnectFour />;
  if (k === "memory") return <MemoryMatch />;
  if (k === "sudoku") return <Sudoku />;
  if (k === "tictactoe") return <TicTacToe />;
  return <RockPaperScissors />;
}
