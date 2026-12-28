import type { ReactNode } from "react";
import { weeks, type Phase } from "@content/roadmap";

/**
 * The brand picture: six blocks, one per week, climbing like a sales chart. Drawn in code, isometric.
 * Things standing on the blocks are flat shapes given thickness: the same outline is repeated backwards
 * in a darker shade, then drawn once more in front with its details.
 */
const U = 23;
const SIZE = 4;
const STEP = 168;
const heights = [3.5, 5.5, 7.5, 9.5, 11.5, 13.5];
const GROUND = 74;

const c = { ink: "#1d2b45", white: "#ffffff", mistDark: "#bccbe0", sky: "#e3edf9", skyDark: "#a3bddd", green: "#9fcb86", greenDark: "#76a45d", denim: "#35548a", denimDark: "#253d68", blue: "#a4c3ea", blueDark: "#7b9fce" };

export const phaseColors: Record<Phase, { top: string; left: string; right: string; text: string }> = {
  1: { top: "#e4eefb", left: "#c8dcf4", right: "#a9c5e7", text: c.ink },
  2: { top: "#cbe6ba", left: "#9fcb86", right: "#80ae67", text: c.ink },
  3: { top: "#6787bb", left: "#35548a", right: "#253d68", text: "#ffffff" },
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

const objects: Record<string, ReactNode> = {
  chat: (
    <>
      <Shadow x={0.5} y={0.7} w={3} d={0.9} />
      <Solid x={1.3} y={1.6} face={c.denim} side={c.denimDark} d={`${rect(0, -88, 56, 38, 10)}M36 -52l12 14v-16Z`} />
      <Solid x={0.35} y={2.9} face={c.green} side={c.greenDark} d={`${rect(0, -62, 66, 44, 11)}M12 -20v18l18 -18Z`}>
        <path d="M14 -48h38M14 -34h24" stroke={c.denimDark} strokeWidth="5.5" strokeLinecap="round" />
      </Solid>
    </>
  ),
  search: (
    <>
      <Shadow x={0.7} y={1.2} w={2.9} d={1} />
      <Solid x={0.5} y={1.5} depth={1} face={c.blue} side={c.blueDark} d="M0 0V-52h24V0Z"><path d="M6 -42h4m4 0h4M6 -32h4m4 0h4M6 -22h4m4 0h4" stroke={c.white} strokeWidth="5" /></Solid>
      <Solid x={0.9} y={2.7} depth={0.6} face={c.denim} side={c.denimDark} d="M38 -30 47 -39 73 -9 64 0Z" />
      <Solid x={0.9} y={2.7} depth={0.6} face={c.denim} side={c.denimDark} d={`${circle(27, -52, 26)}${circle(27, -52, 17)}`}><path d={circle(27, -52, 17)} fill="#fff" opacity="0.72" /><path d="M17 -56a11 11 0 0 1 8 -7" stroke="#fff" strokeWidth="4" fill="none" strokeLinecap="round" /></Solid>
    </>
  ),
  calendar: (
    <>
      <Shadow x={0.2} y={1.6} w={3.5} d={1.1} />
      <Person x={0.25} y={2.4} face={c.denim} side={c.denimDark} />
      <Person x={2.45} y={2.4} face={c.white} side={c.mistDark} />
      <Solid x={0.95} y={3.4} depth={1} face={c.sky} side={c.skyDark} d="M0 -20h46v6h-18v14h-10v-14h-18Z" />
    </>
  ),
  mail: (
    <>
      <Shadow x={0.4} y={1.6} w={3.4} d={1} />
      <Solid x={0.3} y={2.6} face={c.white} side={c.mistDark} d={rect(0, -56, 76, 52, 6)}>
        <path d="M5 -52 38 -24 71 -52" fill="none" stroke={c.denim} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      </Solid>
      <Solid x={2.75} y={3} depth={0.5} face={c.denim} side={c.denimDark} d={circle(20, -72, 14)}><path d="m14 -72 4 5 8 -9" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" /></Solid>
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

/** One thing standing on its block, for the open week. It reuses the drawing inside Climb, which must be on the same page. */
export function WeekBlock({ week, className }: { week: number; className?: string }) {
  const w = weeks[week];
  return (
    <svg viewBox="-86 -122 172 262" className={className} aria-hidden="true">
      <Block down={2 * U} phase={w.phase} />
      <use href={`#vat-${w.icon}`} />
    </svg>
  );
}

function Block({ down, phase }: { down: number; phase: Phase }) {
  const color = phaseColors[phase];
  const [l, b, r, t] = [at(0, SIZE), at(SIZE, SIZE), at(SIZE, 0), at(0, 0)];
  const drop = ([x, y]: readonly [number, number]) => [x, y + down] as const;
  return (
    <>
      <polygon points={points([l, b, drop(b), drop(l)])} fill={color.left} />
      <polygon points={points([b, r, drop(r), drop(b)])} fill={color.right} />
      <polygon points={points([t, r, b, l])} fill={color.top} />
    </>
  );
}

/** The whole climb. Every block links to its week. */
export function Climb({ weekLabel }: { weekLabel: string }) {
  return (
    <svg viewBox="-86 -432 1012 506" className="climb block w-full" role="group">
      {weeks.map((w, i) => (
        <a key={w.tab} href={`#tuan-${i + 1}`} aria-label={`${weekLabel} ${i + 1} ${w.tab}`} className="climb-link">
          <g transform={`translate(${i * STEP} ${f(-heights[i] * U)})`}>
            <g className="climb-block" style={{ animationDelay: `${i * 90}ms` }}>
              <Block down={heights[i] * U + GROUND + 60} phase={w.phase} />
              <g transform={facing(0, SIZE)} fill={phaseColors[w.phase].text}>
                <text x="11" y="42" className="climb-number">{`${i + 1} `}</text>
                <text x="12" y="64" className="climb-name">{w.tab}</text>
              </g>
              <g className="climb-object"><g id={`vat-${w.icon}`}>{objects[w.icon]}</g></g>
            </g>
          </g>
        </a>
      ))}
    </svg>
  );
}
