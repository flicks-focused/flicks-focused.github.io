// Procedural kintsugi cracks: jagged fracture lines rendered as gold ribbons
// whose width wanders and tapers, the way real repaired breaks look.

/** Small seeded PRNG so every crack is random-looking but identical on every render. */
export const rng = seed => {
  let t = seed >>> 0;
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
};

/**
 * Midpoint displacement between waypoints: each segment is split and its middle
 * pushed sideways, recursively, giving the fractal zig-zag of a real fracture.
 */
export const jagged = (waypoints, { seed = 1, rough = 0.32, minLen = 1.6 } = {}) => {
  const rand = rng(seed);
  const out = [waypoints[0]];
  const split = (a, b, depth) => {
    const dx = b[0] - a[0];
    const dy = b[1] - a[1];
    const len = Math.hypot(dx, dy);
    if (len < minLen || depth > 9) {
      out.push(b);
      return;
    }
    // occasional sharper kinks, mostly small wobbles
    const kick = (rand() - 0.5) * (rand() < 0.2 ? 1.7 : 1);
    const along = 0.38 + rand() * 0.24;
    const m = [a[0] + dx * along - (dy / len) * len * rough * kick, a[1] + dy * along + (dx / len) * len * rough * kick];
    split(a, m, depth + 1);
    split(m, b, depth + 1);
  };
  for (let i = 1; i < waypoints.length; i += 1) split(waypoints[i - 1], waypoints[i], 0);
  return out;
};

const fmt = n => Math.round(n * 100) / 100;

/** Centerline of a polyline as an SVG path ("M x,y L ..."). */
export const linePath = pts => `M${pts.map(p => `${fmt(p[0])},${fmt(p[1])}`).join(' L')}`;

/**
 * Turns a polyline into a filled ribbon whose width varies along its length.
 * taper: [start, end] in 0..1, how much each end narrows to a point (1 = sharp tip).
 */
export const ribbon = (pts, { width = 1, seed = 7, taper = [1, 1], wobble = 0.45 } = {}) => {
  const rand = rng(seed);
  const n = pts.length;
  const lens = [0];
  for (let i = 1; i < n; i += 1) lens.push(lens[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const total = lens[n - 1] || 1;
  const tipLen = Math.min(total * 0.35, width * 14);
  // smooth random width profile (low-frequency noise)
  const knots = Array.from({ length: 8 }, () => 1 - wobble / 2 + rand() * wobble);
  const noise = t => {
    const x = t * (knots.length - 1);
    const i = Math.floor(x);
    const f = x - i;
    const a = knots[Math.min(i, knots.length - 1)];
    const b = knots[Math.min(i + 1, knots.length - 1)];
    return a + (b - a) * (f * f * (3 - 2 * f));
  };
  const left = [];
  const right = [];
  for (let i = 0; i < n; i += 1) {
    const prev = pts[Math.max(i - 1, 0)];
    const next = pts[Math.min(i + 1, n - 1)];
    let nx = -(next[1] - prev[1]);
    let ny = next[0] - prev[0];
    const nl = Math.hypot(nx, ny) || 1;
    nx /= nl;
    ny /= nl;
    const s = lens[i];
    const startT = Math.min(1, s / tipLen);
    const endT = Math.min(1, (total - s) / tipLen);
    const ts = 1 - taper[0] * (1 - Math.sqrt(startT));
    const te = 1 - taper[1] * (1 - Math.sqrt(endT));
    // tiny per-vertex grain so edges look chipped, not machined
    const w = (width / 2) * noise(s / total) * Math.min(ts, te) * (0.86 + rand() * 0.28);
    left.push([pts[i][0] + nx * w, pts[i][1] + ny * w]);
    right.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
  }
  const ring = left.concat(right.reverse());
  return `M${ring.map(p => `${fmt(p[0])},${fmt(p[1])}`).join(' L')}Z`;
};

/** Short tapering offshoots that leave a crack at random points, like hairline fractures. */
export const branches = (pts, { seed = 3, count = 3, length = 10, rough = 0.35, minLen = 1 } = {}) => {
  const rand = rng(seed);
  const out = [];
  for (let k = 0; k < count; k += 1) {
    const i = 2 + Math.floor(rand() * Math.max(1, pts.length - 4));
    const a = pts[i];
    const b = pts[Math.min(i + 1, pts.length - 1)];
    const base = Math.atan2(b[1] - a[1], b[0] - a[0]);
    const side = rand() < 0.5 ? -1 : 1;
    const ang = base + side * (0.45 + rand() * 0.6);
    const len = length * (0.5 + rand() * 0.7);
    const mid = [a[0] + Math.cos(ang) * len * 0.55, a[1] + Math.sin(ang) * len * 0.55];
    const ang2 = ang + (rand() - 0.5) * 0.7;
    const end = [mid[0] + Math.cos(ang2) * len * 0.45, mid[1] + Math.sin(ang2) * len * 0.45];
    out.push(jagged([a, mid, end], { seed: seed * 31 + k, rough, minLen }));
  }
  return out;
};
