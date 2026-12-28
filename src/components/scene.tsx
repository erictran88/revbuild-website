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

/** A plain box standing on a block. */
function Box({ x, y, w, d, h, z = 0, tone }: { x: number; y: number; w: number; d: number; h: number; z?: number; tone: keyof typeof tones }) {
  const [t, l, r] = [tones[tone].top, tones[tone].left, tones[tone].right];
  return (
    <>
      <polygon points={points([at(x, y + d, z + h), at(x + w, y + d, z + h), at(x + w, y + d, z), at(x, y + d, z)])} fill={l} />
      <polygon points={points([at(x + w, y, z + h), at(x + w, y + d, z + h), at(x + w, y + d, z), at(x + w, y, z)])} fill={r} />
      <polygon points={points([at(x, y, z + h), at(x + w, y, z + h), at(x + w, y + d, z + h), at(x, y + d, z + h)])} fill={t} />
    </>
  );
}

const circle = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const rect = (x: number, y: number, w: number, h: number, r: number) =>
  `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 0 1 ${r} ${r}v${h - 2 * r}a${r} ${r} 0 0 1 ${-r} ${r}h${-(w - 2 * r)}a${r} ${r} 0 0 1 ${-r} ${-r}v${-(h - 2 * r)}a${r} ${r} 0 0 1 ${r} ${-r}Z`;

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
      <Solid x={1.3} y={1.6} face={c.blue} side={c.blueDark} d={`${rect(0, -88, 56, 38, 10)}M36 -52l12 14v-16Z`} />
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
  robot: (
    <>
      <Shadow x={0.7} y={1.2} w={3} d={1.5} />
      <g transform="translate(0 46) scale(1.3) translate(0 -46)">
        <Solid x={0.95} y={2.6} depth={1.1} face={c.white} side={c.mistDark} d={`${rect(8, -34, 34, 30, 6)}M12 -6h9v6h-9ZM29 -6h9v6h-9Z`}><path d={circle(25, -20, 5)} fill={c.green} /></Solid>
        <Solid x={0.95} y={2.1} depth={0.2} face={c.blue} side={c.blueDark} d={`M23 -86h4v14h-4Z${circle(25, -88, 5.5)}`} />
        <Solid x={0.95} y={2.6} depth={1.1} face={c.white} side={c.mistDark} d={rect(0, -74, 50, 36, 9)}>
          <path d={rect(7, -66, 36, 20, 7)} fill={c.ink} /><path d={`${circle(18, -56, 4)}${circle(32, -56, 4)}`} fill={c.green} />
        </Solid>
      </g>
    </>
  ),
  lock: (
    <>
      <Shadow x={0.7} y={1.5} w={3} d={1.1} />
      <Solid x={0.7} y={2.3} depth={0.4} face={c.white} side={c.mistDark} d="M12 -46v-16a20 20 0 0 1 40 0v16h-10v-16a10 10 0 0 0 -20 0v16Z" />
      <Solid x={0.7} y={2.6} depth={1} face={c.green} side={c.greenDark} d={rect(0, -52, 64, 52, 9)}><path d={`${circle(32, -30, 7)}M29 -28h6v16h-6Z`} fill={c.denimDark} /></Solid>
    </>
  ),
  calendar: (
    <>
      <Shadow x={0.5} y={1.4} w={3.4} d={1} />
      <Solid x={0.4} y={2.4} depth={0.6} face={c.white} side={c.mistDark} d={rect(0, -72, 74, 70, 7)}>
        <path d="M0 -54v-11a7 7 0 0 1 7 -7h60a7 7 0 0 1 7 7v11Z" fill={c.denim} />
        <path d="M11 -40h10v10h-10ZM32 -40h10v10h-10ZM11 -20h10v10h-10ZM53 -20h10v10h-10Z" fill={c.mistDark} /><path d="M53 -40h10v10h-10ZM32 -20h10v10h-10Z" fill={c.green} />
      </Solid>
      <Solid x={0.4} y={2.2} depth={0.2} face={c.blue} side={c.blueDark} d={`${rect(15, -80, 7, 16, 3)}${rect(52, -80, 7, 16, 3)}`} />
    </>
  ),
  search: (
    <>
      <Shadow x={0.7} y={1.4} w={2.9} d={1} />
      <Solid x={0.8} y={2.5} depth={0.6} face={c.denim} side={c.denimDark} d="M38 -30 47 -39 73 -9 64 0Z" />
      <Solid x={0.8} y={2.5} depth={0.6} face={c.denim} side={c.denimDark} d={`${circle(27, -52, 26)}${circle(27, -52, 17)}`}><path d={circle(27, -52, 17)} fill={c.white} opacity="0.75" /><path d="M17 -56a11 11 0 0 1 8 -7" stroke={c.white} strokeWidth="4" fill="none" strokeLinecap="round" /></Solid>
    </>
  ),
  mail: (
    <>
      <Shadow x={0.4} y={1.6} w={3.4} d={1} />
      <Solid x={0.3} y={2.6} face={c.white} side={c.mistDark} d={rect(0, -56, 76, 52, 6)}>
        <path d="M5 -50 38 -24 71 -50" fill="none" stroke={c.denim} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
      </Solid>
    </>
  ),
  /** Records piled up, and one that does not line up. */
  records: (
    <>
      <Box x={0.7} y={0.7} w={2.6} d={2.6} h={0.7} tone="denim" />
      <Box x={1.2} y={0.4} w={2.6} d={2.6} h={0.7} z={0.85} tone="white" />
      <Box x={0.7} y={0.7} w={2.6} d={2.6} h={0.7} z={1.7} tone="sky" />
    </>
  ),
  /** Four stages, each smaller than the one before. */
  stages: (
    <>
      <Box x={0.3} y={0.5} w={0.75} d={3} h={3.4} tone="sky" />
      <Box x={1.2} y={0.5} w={0.75} d={3} h={2.4} tone="white" />
      <Box x={2.1} y={0.5} w={0.75} d={3} h={1.5} tone="green" />
      <Box x={3} y={0.5} w={0.75} d={3} h={0.7} tone="denim" />
    </>
  ),
  flag: (
    <>
      <Shadow x={1.4} y={1.6} w={2.2} d={0.8} />
      <Solid x={1.5} y={2.2} depth={0.25} face={c.white} side={c.mistDark} d="M0 0V-92h6V0Z" />
      <Solid x={1.5} y={2.2} depth={0.25} face={c.denim} side={c.denimDark} d="M6 -92 50 -78 6 -62Z" />
    </>
  ),
};

type Item = { at: [number, number]; height: number; tone: keyof typeof tones; object?: keyof typeof objects };

/** Listed back to front, so nearer blocks cover the ones behind. */
const scenes = {
  home: [
    { at: [0, 0], height: 4.6, tone: "green", object: "board" },
    { at: [1, 0], height: 2.6, tone: "denim", object: "robot" },
    { at: [0, 1], height: 2.6, tone: "sky", object: "pen" },
    { at: [1, 1], height: 0.6, tone: "white", object: "chat" },
  ],
  /** Your work and Claude, side by side. */
  personal: [
    { at: [0, 0], height: 1.4, tone: "green", object: "robot" },
    { at: [0, 1], height: 1.4, tone: "sky", object: "pen" },
  ],
  /** Process, CRM, AI: the same order and colors as the three parts on the page. */
  business: [
    { at: [0, 0], height: 4.2, tone: "denim", object: "robot" },
    { at: [0, 1], height: 2.4, tone: "green", object: "board" },
    { at: [0, 2], height: 0.6, tone: "sky", object: "pen" },
  ],
  /** One small block per job, keyed by the role ids in content/tasks.ts */
  "giao-vien": [{ at: [0, 0], height: 0, tone: "green", object: "board" }],
  "van-phong": [{ at: [0, 0], height: 0, tone: "sky", object: "pen" }],
  "chuyen-gia": [{ at: [0, 0], height: 0, tone: "white", object: "chat" }],

  /** Article covers, keyed by the folder name in content/articles. An article without one gets `article`. */
  article: [{ at: [0, 0], height: 0.4, tone: "sky", object: "pen" }],
  "what-not-to-share": [
    { at: [0, 0], height: 1.6, tone: "denim", object: "lock" },
    { at: [0, 1], height: 0.4, tone: "white", object: "pen" },
  ],
  "four-parts-of-a-prompt": [
    { at: [0, 0], height: 1.8, tone: "green" },
    { at: [1, 0], height: 1.2, tone: "denim" },
    { at: [0, 1], height: 1.2, tone: "sky" },
    { at: [1, 1], height: 0.6, tone: "white", object: "chat" },
  ],
  "what-to-automate-first": [
    { at: [0, 0], height: 0.4, tone: "white" },
    { at: [0, 1], height: 2.2, tone: "green", object: "flag" },
    { at: [0, 2], height: 0.4, tone: "white" },
  ],
  "ai-agents-where-to-start": [
    { at: [0, 0], height: 1.8, tone: "denim", object: "robot" },
    { at: [0, 1], height: 0.6, tone: "sky", object: "mail" },
  ],
  "content-week-with-ai": [
    { at: [0, 0], height: 1.4, tone: "green", object: "calendar" },
    { at: [0, 1], height: 0.6, tone: "sky", object: "pen" },
  ],
  "crm-unclear-process": [{ at: [0, 0], height: 0.4, tone: "green", object: "records" }],
  "pipeline-stage-definitions": [{ at: [0, 0], height: 0.4, tone: "white", object: "stages" }],
  "sales-call-prep-with-claude": [
    { at: [0, 0], height: 1.4, tone: "green", object: "search" },
    { at: [0, 1], height: 0.6, tone: "white", object: "chat" },
  ],
} satisfies Record<string, Item[]>;

export type SceneName = keyof typeof scenes;
export const isScene = (name: string): name is SceneName => name in scenes;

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

export function Scene({ name, className }: { name: SceneName; className?: string }) {
  const placed = (scenes[name] as Item[]).map((b) => {
    const [x, y] = at(b.at[0] * (SIZE + 1), b.at[1] * (SIZE + 1));
    return { ...b, x, y: y - b.height * U, ground: y };
  });
  // An object stands up to 88px above its block, and a block is 160px wide.
  const left = Math.min(...placed.map((b) => b.x)) - 82;
  const right = Math.max(...placed.map((b) => b.x)) + 82;
  const top = Math.min(...placed.map((b) => b.y - (b.object ? 88 : 2)));
  const bottom = Math.max(...placed.map((b) => b.ground)) + 124;
  return (
    <svg viewBox={[left, top, right - left, bottom - top].map(f).join(" ")} aria-hidden="true" className={className}>
      {placed.map((b, i) => (
        <g key={i} transform={`translate(${f(b.x)} ${f(b.y)})`}>
          <g className="scene-block" style={{ animationDelay: `${i * 90}ms` }}><Block height={b.height} tone={b.tone} />{b.object && objects[b.object]}</g>
        </g>
      ))}
    </svg>
  );
}
