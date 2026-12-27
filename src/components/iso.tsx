/** Isometric block drawings: the one illustration language used across the site. */

type Tone = "block" | "light" | "accent" | "sun";
type Box = { at: [number, number, number]; size: [number, number, number]; tone: Tone };
type Point = [number, number];

const tones: Record<Tone, { top: string; left: string; right: string }> = {
  block: { top: "#8f4290", left: "#5d2360", right: "#3b1240" },
  light: { top: "#f7eff6", left: "#ddcfdb", right: "#bfa9bd" },
  accent: { top: "#ff9070", left: "#ff6a45", right: "#cf4322" },
  sun: { top: "#ffdd7d", left: "#ffc933", right: "#d99a00" },
};

const U = 24;
const project = (x: number, y: number, z: number): Point => [(x - y) * 0.866 * U, (x + y) * 0.5 * U - z * U];
const toPoints = (points: Point[]) => points.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

function faces({ at: [x, y, z], size: [w, d, h] }: Box) {
  const [X, Y, Z] = [x + w, y + d, z + h];
  return {
    top: [project(x, y, Z), project(X, y, Z), project(X, Y, Z), project(x, Y, Z)],
    left: [project(x, Y, Z), project(X, Y, Z), project(X, Y, z), project(x, Y, z)],
    right: [project(X, y, Z), project(X, Y, Z), project(X, Y, z), project(X, y, z)],
  };
}

const box = (tone: Tone, at: Box["at"], size: Box["size"] = [1, 1, 1]): Box => ({ tone, at, size });

/** Boxes are drawn in order, back to front. */
const scenes = {
  mark: [box("block", [1, 0, 0], [1, 1, 2]), box("accent", [0, 1, 0], [1, 1, 1])],
  markOnDark: [box("sun", [1, 0, 0], [1, 1, 2]), box("accent", [0, 1, 0], [1, 1, 1])],
  system: [
    box("block", [0, 0, 0], [5, 5, 0.35]),
    box("light", [0.5, 0.5, 0.35], [1.5, 1.5, 2.6]),
    box("light", [3, 0.5, 0.35], [1.5, 1.5, 1.7]),
    box("light", [0.5, 3, 0.35], [1.5, 1.5, 1.2]),
    box("accent", [3, 3, 0.35], [1.5, 1.5, 0.6]),
  ],
  agent: [
    box("block", [0, 0, 0]), box("block", [1.5, 0, 0]), box("block", [3, 0, 0]),
    box("block", [0, 1.5, 0]), box("accent", [1.35, 1.35, 0], [1.3, 1.3, 2.4]), box("block", [3, 1.5, 0]),
    box("block", [0, 3, 0]), box("block", [1.5, 3, 0]), box("light", [3, 3, 0]),
  ],
  product: [
    box("block", [0, 0, 0], [4, 4, 0.5]),
    box("light", [0, 0, 1.5], [4, 4, 0.5]),
    box("accent", [0, 0, 3], [4, 4, 0.5]),
  ],
  funnel: [
    box("block", [0, 0, 0], [5, 5, 0.7]),
    box("light", [0.9, 0.9, 0.7], [3.2, 3.2, 0.9]),
    box("accent", [1.8, 1.8, 1.6], [1.4, 1.4, 1.1]),
  ],
  pair: [
    box("block", [0, 0, 0], [4.4, 2.6, 0.3]),
    box("light", [0.5, 0.5, 0.3], [1.6, 1.6, 2.6]),
    box("accent", [2.3, 0.5, 0.3], [1.6, 1.6, 2]),
  ],
  flow: [
    box("block", [0, 0.35, 0], [6.6, 0.8, 0.2]),
    box("light", [0, 0, 0.2], [1.5, 1.5, 0.7]),
    box("light", [2.5, 0, 0.2], [1.5, 1.5, 1.5]),
    box("accent", [5, 0, 0.2], [1.5, 1.5, 2.4]),
  ],
} satisfies Record<string, Box[]>;

export type SceneName = keyof typeof scenes;

export function IsoScene({ name, className }: { name: SceneName; className?: string }) {
  const drawn = scenes[name].map((b) => ({ tone: tones[b.tone], ...faces(b) }));
  const all = drawn.flatMap((d) => [...d.top, ...d.left, ...d.right]);
  const xs = all.map((p) => p[0]);
  const ys = all.map((p) => p[1]);
  const [minX, minY] = [Math.min(...xs) - 1, Math.min(...ys) - 1];
  const viewBox = [minX, minY, Math.max(...xs) - minX + 1, Math.max(...ys) - minY + 1].map((n) => n.toFixed(1)).join(" ");
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" focusable="false">
      {drawn.map((d, i) => (
        <g key={i}>
          <polygon points={toPoints(d.left)} fill={d.tone.left} />
          <polygon points={toPoints(d.right)} fill={d.tone.right} />
          <polygon points={toPoints(d.top)} fill={d.tone.top} />
        </g>
      ))}
    </svg>
  );
}

/** One block, drawn at four stages: survey points, dashed plan, solid build, extension. */
export function StageDrawing({ stage, className }: { stage: 1 | 2 | 3 | 4; className?: string }) {
  const f = faces({ at: [0, 0, 0], size: [2, 2, 2], tone: "light" });
  const corners = [...f.top, f.left[2], f.left[3], f.right[3]];
  const small = faces({ at: [0, 0, 2], size: [1, 1, 1], tone: "accent" });
  const side = faces({ at: [2, 1, 0], size: [1, 1, 1], tone: "accent" });
  const solid = (s: ReturnType<typeof faces>, tone: Tone, key: string) => (
    <g key={key}>
      <polygon points={toPoints(s.left)} fill={tones[tone].left} />
      <polygon points={toPoints(s.right)} fill={tones[tone].right} />
      <polygon points={toPoints(s.top)} fill={tones[tone].top} />
    </g>
  );
  return (
    <svg viewBox="-46 -76 92 140" className={className} aria-hidden="true" focusable="false">
      {stage === 2 &&
        [f.top, f.left, f.right].map((p, i) => (
          <polygon key={i} points={toPoints(p)} fill="none" stroke="#2b0f2e" strokeWidth="1.25" strokeDasharray="4 3.5" />
        ))}
      {stage <= 2 && corners.map(([x, y], i) => <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r="2.75" fill="#ff6a45" />)}
      {stage >= 3 && solid(f, "light", "main")}
      {stage === 4 && [solid(small, "accent", "top"), solid(side, "accent", "side")]}
    </svg>
  );
}
