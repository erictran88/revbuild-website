import type { ReactNode } from "react";

/**
 * The brand picture: four blocks fitted together, each carrying one thing from a working day. Drawn in code, isometric.
 * Things standing on the blocks are flat shapes given thickness: the same outline is repeated backwards
 * in a darker shade, then drawn once more in front with its details.
 */
const U = 23;
const SIZE = 4;

const c = { ink: "#1d2b45", white: "#ffffff", mistDark: "#bccbe0", sky: "#e3edf9", skyDark: "#a3bddd", green: "#9fcb86", greenDark: "#76a45d", denim: "#35548a", denimTop: "#6787bb", denimDark: "#253d68", blue: "#a4c3ea", blueDark: "#7b9fce" };

const tones = {
  sky: { top: "#e4eefb", left: "#c8dcf4", right: "#a9c5e7" },
  green: { top: "#cbe6ba", left: "#9fcb86", right: "#80ae67" },
  denim: { top: "#6787bb", left: "#35548a", right: "#253d68" },
  white: { top: "#ffffff", left: "#e4eefb", right: "#cddbee" },
};

const at = (x: number, y: number, z = 0) => [(x - y) * 0.866 * U, (x + y) * 0.5 * U - z * U] as const;
const f = (n: number) => +n.toFixed(2);
const points = (list: (readonly [number, number])[]) => list.map(([x, y]) => `${f(x)},${f(y)}`).join(" ");

/** A plane facing the viewer's left. Inside it, x runs along the block and y runs down, both in pixels. */
const facing = (x: number, y: number, z = 0) => {
  const [X, Y] = at(x, y, z);
  return `matrix(.866 .5 0 1 ${f(X)} ${f(Y)})`;
};

function Solid({ x = 0, y, d, depth = 0.9, face, side, children }: { x?: number; y: number; d: string; depth?: number; face: string; side: string; children?: ReactNode }) {
  const layers = Math.ceil(depth * 22);
  return (
    <>
      {Array.from({ length: layers }, (_, i) => <path key={i} d={d} fill={side} fillRule="evenodd" transform={facing(x, y - depth + (depth * i) / layers)} />)}
      <g transform={facing(x, y)}><path d={d} fill={face} fillRule="evenodd" />{children}</g>
    </>
  );
}

const Shadow = ({ x, y, w, d }: { x: number; y: number; w: number; d: number }) => (
  <polygon points={points([at(x, y), at(x + w, y), at(x + w, y + d), at(x, y + d)])} fill={c.ink} opacity="0.16" />
);

const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const rect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

/** A person: round head, simple body. */
function Person({ x, y, face, side }: { x: number; y: number; face: string; side: string }) {
  return (
    <>
      <Solid x={x} y={y} depth={0.75} face={face} side={side} d="M0 0V-26a13 13 0 0 1 26 0V0Z" />
      <Solid x={x} y={y - 0.05} depth={0.65} face={face} side={side} d={circle(13, -51, 11)} />
    </>
  );
}

const objects = {
  board: (
    <>
      <Shadow x={0.4} y={1.5} w={3.4} d={1} />
      <Solid x={0.75} y={2.3} depth={0.3} face={c.denimTop} side={c.denim} d="M0 0 14 -34h7L8 0Z" />
      <Solid x={0.75} y={2.3} depth={0.3} face={c.denimTop} side={c.denim} d="M58 0 44 -34h-7L50 0Z" />
      <Solid x={0.3} y={2.5} depth={0.45} face={c.white} side={c.mistDark} d={rect(0, -94, 80, 62, 6)}>
        <path d="M14 -42v-14h11v14ZM34 -42v-24h11v24Z" fill={c.green} /><path d="M54 -42v-38h11v38Z" fill={c.denim} />
        <path d="M13 -82h24" stroke={c.mistDark} strokeWidth="5" strokeLinecap="round" />
      </Solid>
    </>
  ),
  chat: (
    <>
      <Shadow x={0.5} y={0.7} w={3} d={0.9} />
      <Solid x={1.3} y={1.6} face={c.denim} side={c.denimDark} d={`${rect(0, -88, 56, 38, 10)}M36 -52l12 14v-16Z`} />
      <Solid x={0.35} y={2.9} face={c.green} side={c.greenDark} d={`${rect(0, -62, 66, 44, 11)}M12 -20v18l18 -18Z`}>
        <path d="M14 -48h38M14 -34h24" stroke={c.denimDark} strokeWidth="5.5" strokeLinecap="round" />
      </Solid>
    </>
  ),
  pen: (
    <>
      <Shadow x={0.6} y={1.4} w={3} d={1} />
      <Solid x={0.6} y={2.3} depth={0.6} face={c.white} side={c.mistDark} d={rect(0, -80, 56, 80, 6)}>
        <path d="M11 -66h34" stroke={c.green} strokeWidth="7" strokeLinecap="round" /><path d="M11 -50h34M11 -38h34M11 -26h18" stroke={c.mistDark} strokeWidth="5" strokeLinecap="round" />
      </Solid>
      <Solid x={1.9} y={3} depth={0.55} face={c.green} side={c.greenDark} d="M0 -2 3 -18 39 -60 52 -49 16 -7Z"><path d="M0 -2 3 -18 16 -7Z" fill={c.white} /><path d="M33 -53 39 -60 52 -49 46 -42Z" fill={c.blue} /></Solid>
    </>
  ),
  chip: (
    <>
      <Shadow x={0.3} y={1.4} w={3.5} d={1.1} />
      <Solid x={2.75} y={1.4} depth={0.25} face={c.white} side={c.mistDark} d="M12 0V-108h5V0Z" />
      <Solid x={2.75} y={1.4} depth={0.25} face={c.green} side={c.greenDark} d="M17 -108 54 -97 17 -82Z" />
      <Person x={2.55} y={2.6} face={c.blue} side={c.blueDark} />
      <Solid x={0.2} y={2.6} depth={1.1} face={c.white} side={c.mistDark} d={`${rect(8, -34, 34, 30, 6)}M12 -6h9v6h-9ZM29 -6h9v6h-9Z`}><path d={circle(25, -20, 5)} fill={c.green} /></Solid>
      <Solid x={0.2} y={2.1} depth={0.2} face={c.green} side={c.greenDark} d={`M23 -86h4v14h-4Z${circle(25, -88, 5.5)}`} />
      <Solid x={0.2} y={2.6} depth={1.1} face={c.white} side={c.mistDark} d={rect(0, -74, 50, 36, 9)}>
        <path d={rect(7, -66, 36, 20, 7)} fill={c.ink} /><path d={`${circle(18, -56, 4)}${circle(32, -56, 4)}`} fill={c.green} />
      </Solid>
    </>
  ),
};

/** Back to front, so nearer blocks cover the ones behind. */
const blocks = [
  { at: [0, 0], height: 4.6, tone: "green", object: "board" },
  { at: [1, 0], height: 2.6, tone: "denim", object: "chip" },
  { at: [0, 1], height: 2.6, tone: "sky", object: "pen" },
  { at: [1, 1], height: 0.6, tone: "white", object: "chat" },
] as const;

function Block({ height, tone }: { height: number; tone: keyof typeof tones }) {
  const color = tones[tone];
  const [l, b, r, t] = [at(0, SIZE), at(SIZE, SIZE), at(SIZE, 0), at(0, 0)];
  const drop = ([x, y]: readonly [number, number]) => [x, y + height * U + 30] as const;
  return (
    <>
      <polygon points={points([l, b, drop(b), drop(l)])} fill={color.left} />
      <polygon points={points([b, r, drop(r), drop(b)])} fill={color.right} />
      <polygon points={points([t, r, b, l])} fill={color.top} />
    </>
  );
}

export function Scene({ className }: { className?: string }) {
  return (
    <svg viewBox="-190 -205 380 428" aria-hidden="true" className={className}>
      {blocks.map((b, i) => {
        const [x, y] = at(b.at[0] * (SIZE + 1), b.at[1] * (SIZE + 1));
        return (
          <g key={b.object} transform={`translate(${f(x)} ${f(y - b.height * U)})`}>
            <g className="scene-block" style={{ animationDelay: `${i * 90}ms` }}><Block height={b.height} tone={b.tone} />{objects[b.object]}</g>
          </g>
        );
      })}
    </svg>
  );
}
