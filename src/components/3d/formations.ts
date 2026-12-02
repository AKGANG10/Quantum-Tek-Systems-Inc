/** Shapes the shared 3D scene can take. Every shape places the same set of blocks in a new way. */
export type Formation = "core" | "scatter" | "network" | "layers" | "orbit";
export const formations: Formation[] = ["core", "scatter", "network", "layers", "orbit"];

export type Block = { x: number; y: number; z: number; s: number };

/** Small repeatable random generator, so the scene looks the same on every visit. */
export function seeded(seed: number) {
  let t = seed;
  return () => {
    t = (t + 0x6d2b79f5) | 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/** A point on a rounded-square path, taken from the outline of the logo. `t` runs from 0 to 1. */
export function roundedSquare(t: number, half: number, radius: number): [number, number] {
  const flat = half * 2 - radius * 2;
  const arc = (Math.PI / 2) * radius;
  let d = (((t % 1) + 1) % 1) * (flat + arc) * 4;
  const side = Math.min(3, Math.floor(d / (flat + arc)));
  d -= side * (flat + arc);
  let x: number, y: number;
  if (d < flat) {
    x = -half + radius + d;
    y = half;
  } else {
    const a = (d - flat) / radius;
    x = half - radius + Math.sin(a) * radius;
    y = half - radius + Math.cos(a) * radius;
  }
  const turns: [number, number][] = [[x, y], [y, -x], [-x, -y], [-y, x]];
  return turns[side];
}

export function buildFormation(kind: Formation, count: number): Block[] {
  const rnd = seeded(kind.length * 977 + 13);
  const out: Block[] = [];
  for (let i = 0; i < count; i++) {
    const t = i / count;
    if (kind === "core") {
      // A dense cube of blocks with a loose shell: a working system.
      const n = Math.ceil(Math.cbrt(count));
      const gap = 2.05 / n;
      const [a, b, c] = [i % n, Math.floor(i / n) % n, Math.floor(i / (n * n))];
      const p = [a, b, c].map((v) => (v - (n - 1) / 2) * gap);
      const edge = Math.max(...p.map(Math.abs)) / ((n / 2) * gap);
      const lift = edge > 0.75 && rnd() > 0.72 ? 1.22 + rnd() * 0.32 : 1;
      out.push({ x: p[0] * lift, y: p[1] * lift, z: p[2] * lift, s: lift > 1 ? 0.62 : 0.94 });
    } else if (kind === "scatter") {
      // Loose blocks with no order: systems that do not talk to each other.
      out.push({ x: (rnd() - 0.5) * 6.4, y: (rnd() - 0.5) * 4.4, z: (rnd() - 0.5) * 3.6, s: 0.35 + rnd() * 0.75 });
    } else if (kind === "network") {
      // Blocks on a globe: parts that are linked.
      const y = 1 - t * 2;
      const r = Math.sqrt(1 - y * y);
      const a = i * 2.399963;
      const R = 1.92;
      out.push({ x: Math.cos(a) * r * R, y: y * R, z: Math.sin(a) * r * R, s: i % 9 === 0 ? 1.05 : 0.42 });
    } else if (kind === "layers") {
      // Five flat plates: a system built in layers.
      const perLayer = Math.ceil(count / 5);
      const layer = Math.floor(i / perLayer);
      const k = i % perLayer;
      const side = Math.ceil(Math.sqrt(perLayer));
      const gap = 2.9 / side;
      out.push({
        x: ((k % side) - (side - 1) / 2) * gap,
        y: (layer - 2) * 0.78,
        z: (Math.floor(k / side) - (side - 1) / 2) * gap,
        s: 0.78,
      });
    } else {
      // Three rounded-square rings, echoing the outline of the logo.
      const ring = i % 3;
      const [px, py] = roundedSquare(t * 1.0007 + ring * 0.11, 1.15 + ring * 0.42, 0.42 + ring * 0.16);
      const tilt = [0.2, 1.15, -0.9][ring];
      out.push({ x: px, y: py * Math.cos(tilt), z: py * Math.sin(tilt), s: 0.5 });
    }
  }
  return out;
}
