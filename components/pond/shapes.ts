// What the grains draw. Each shape is a function that returns one random grain of it: [x, y, z, tint] (0 body, 1 accent).
import { toMask } from "./words";

type Rand = () => number;
type P2 = [number, number];
export type Grain = [number, number, number, number];
export type Shape = (r: Rand) => Grain;
const TAU = Math.PI * 2;

/** Weighted mix: [how many grains it gets, the part]. */
export function mix(parts: [number, Shape][]): Shape {
  const sum = parts.reduce((a, b) => a + b[0], 0);
  return (r) => {
    let k = r() * sum;
    for (const [w, f] of parts) if ((k -= w) <= 0) return f(r);
    return parts[0][1](r);
  };
}

/* Flat patterns on the water: every line is a rounded ridge of grains. */
const heap = (r: Rand, w: number) => {
  const a = r() * TAU, d = Math.sqrt(r());
  return [Math.cos(a) * d * w, Math.sqrt(1 - d * d) * w * 0.85 * r() ** 0.35, Math.sin(a) * d * w];
};
const line = (fn: (u: number) => P2, w: number, tint = 0): Shape => (r) => {
  const [x, z] = fn(r()), h = heap(r, w);
  return [x + h[0], h[1], z + h[2], tint];
};
const dot = (x: number, z: number, w: number, tint = 0): Shape => line(() => [x, z], w, tint);
const spin = (f: Shape, n: number, off = 0): Shape => (r) => {
  const p = f(r), a = off + (Math.floor(r() * n) / n) * TAU, c = Math.cos(a), s = Math.sin(a);
  return [p[0] * c - p[2] * s, p[1], p[0] * s + p[2] * c, p[3]];
};
const circle = (R: number) => (u: number): P2 => [Math.cos(u * TAU) * R, Math.sin(u * TAU) * R];
const leaf = (r0: number, r1: number, w: number) => (u: number): P2 => {
  const v = (u < 0.5 ? u : 1 - u) * 2;
  return [r0 + (r1 - r0) * v, (u < 0.5 ? -1 : 1) * Math.sin(Math.PI * Math.pow(v, 0.8)) * w * (1 - 0.25 * v)];
};
const curl = (u: number): P2 => [2.06 + Math.cos(u * 8.075) * 0.14 * (1 - u * 0.86), Math.sin(u * 8.075) * 0.14 * (1 - u * 0.86)];

/** The alpona: rings of petals, dots and curls, open in the middle for the lotus. */
export const alpona = () =>
  mix([
    [1.7, line(circle(1.16), 0.02, 1)],
    [4.2, spin(line(leaf(1.22, 1.68, 0.16), 0.021), 16)],
    [1.8, spin(line(leaf(1.3, 1.55, 0.075), 0.015, 1), 16)],
    [2.2, line(circle(1.75), 0.022)],
    [1, spin(dot(1.84, 0, 0.028, 1), 48)],
    [3.4, spin(line(curl, 0.014), 16)],
    [3.6, spin(line((u) => [1.92 + 0.27 * Math.sin(u * Math.PI), (u - 0.5) * 0.82], 0.019), 16, TAU / 32)],
    [0.9, spin(dot(2.28, 0, 0.04, 1), 16, TAU / 32)],
    [2.6, line(circle(2.38), 0.023)],
    [3.8, spin(line(leaf(2.42, 2.74, 0.11), 0.02), 32)],
    [1, spin(dot(2.82, 0, 0.03, 1), 32)],
  ]);

/* Solid forms below the water. */
const rod = (a: number[], b: number[], w: number, tint = 0): Shape => (r) => {
  const t = r(), h = r() * TAU, d = w * Math.sqrt(r()), at = (i: number) => a[i] + (b[i] - a[i]) * t;
  return [at(0) + Math.cos(h) * d, at(1) + Math.sin(h) * d * 0.6, at(2) + Math.sin(h) * d, tint];
};
const lathe = (profile: P2[], tint = 0): Shape => (r) => {
  const t = r() * (profile.length - 1), i = Math.floor(t), f = t - i, a = r() * TAU, [p, q] = [profile[i], profile[i + 1]];
  const R = p[0] + (q[0] - p[0]) * f;
  return [Math.cos(a) * R, p[1] + (q[1] - p[1]) * f, Math.sin(a) * R, tint];
};
const move = (f: Shape, x: number, y: number): Shape => (r) => {
  const p = f(r);
  return [p[0] + x, p[1] + y, p[2], p[3]];
};

/** Assay's balance, slightly tipped. */
export function balance(): Shape {
  const pan = lathe([[0, 0], [0.2, 0.015], [0.33, 0.06], [0.4, 0.14], [0.42, 0.15]], 1);
  const left = [-1.02, 1.56, 0], right = [1.02, 1.88, 0];
  const parts: [number, Shape][] = [
    [3, lathe([[0.62, 0], [0.62, 0.07], [0.4, 0.13], [0.3, 0.17], [0.12, 0.26]])],
    [3, lathe([[0.06, 0.26], [0.12, 0.45], [0.06, 0.6], [0.05, 1.2], [0.09, 1.35], [0.05, 1.5], [0.06, 1.75], [0.1, 1.85], [0, 1.98]])],
    [1.5, (r) => { const h = heap(r, 0.27); return [left[0] + h[0], left[1] - 1 + h[1], h[2], 0]; }], // the heap in the lower pan
  ];
  for (const end of [left, right]) {
    const y = end[1] - 1.02;
    parts.push([1.7, rod([0, 1.76, 0], end, 0.04)], [2.8, move(pan, end[0], y)]);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + 0.5;
      parts.push([0.55, rod(end, [end[0] + Math.cos(a) * 0.41, y + 0.15, Math.sin(a) * 0.41], 0.01, 1)]);
    }
  }
  return mix(parts);
}

/* The Tech Stack garlands. */
export type Garland = { x: number; top: number; plates: number[]; pitch: number }; // plates: their y; pitch: from one to the next
/** Where each group's garland hangs, y down from 0. Narrow screens get two rows of two. */
export const garlands = (counts: number[], mobile: boolean): Garland[] =>
  counts.map((n, g) => {
    const top = mobile && g > 1 ? -3.3 : 0, pitch = mobile ? 0.42 : 0.47;
    return { x: mobile ? ((g % 2) - 0.5) * 1.74 : (g - 1.5) * 1.76, top, pitch, plates: Array.from({ length: n }, (_, i) => top - 0.25 - (i + 1) * pitch) };
  });

const marigold = (x: number, y: number, w: number): Shape => (r) => {
  const a = r() * TAU, k = r() * 2 - 1, q = Math.sqrt(1 - k * k), d = w * (0.72 + 0.28 * Math.abs(Math.sin(a * 5 + k * 9)));
  return [x + Math.cos(a) * q * d, y + k * d * 0.8, Math.sin(a) * q * d, r() < 0.8 ? 1 : 0];
};
/** Strings of marigolds, one garland per group; the plates (stack.ts) hang on them. */
export function toran(gs: Garland[]): Shape {
  const parts: [number, Shape][] = [], sides = [-0.56, 0.56];
  gs.forEach(({ x, top, plates, pitch }, k) => {
    const end = plates[plates.length - 1], from = top ? gs[k - 2].plates[gs[k - 2].plates.length - 1] - 0.3 : 0.3;
    for (const s of sides) {
      parts.push([1.4, rod([x + s, from, 0], [x + s, end - 0.3, 0], 0.012)], [0.7, marigold(x + s, end - 0.36, 0.06)], [0.55, marigold(x + s, plates[0] + pitch / 2, 0.05)]);
    }
    for (const y of plates) {
      parts.push([1, marigold(x, y - pitch / 2, 0.072)]);
      for (const s of sides) parts.push([0.55, marigold(x + s, y - pitch / 2, 0.05)]);
    }
    if (top) return;
    parts.push([1.6, marigold(x, 0.34, 0.1)]);
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) {
      const t = (i + 0.5) / 6;
      parts.push([0.7, marigold(x + s * t * 0.87, 0.3 - 0.13 * Math.cos((t - 0.65) * 4), 0.062)]);
    }
  });
  return mix(parts);
}

/** Grains that write a word, standing upright: a gold edge around a body in the text colour. The letters fill w by h from their top left. */
export function writing(word: ImageBitmap, w: number, h: number): Shape {
  const { on, width, height } = toMask(word), body: number[] = [], edge: number[] = [];
  let left = width, right = 0, top = height, bottom = 0;
  for (let y = 5; y < height - 5; y++) for (let x = 5; x < width - 5; x++) {
    if (!on(x, y)) continue;
    (on(x - 5, y) && on(x + 5, y) && on(x, y - 5) && on(x, y + 5) ? body : edge).push(x, y);
    left = Math.min(left, x);
    right = Math.max(right, x);
    top = Math.min(top, y);
    bottom = Math.max(bottom, y);
  }
  const s = Math.min(w / (right - left), h / (bottom - top));
  return (r) => {
    const e = r() < 0.36, a = e ? edge : body, i = Math.floor((r() * a.length) / 2) * 2;
    return [(a[i] + r() - left) * s, -(a[i + 1] + r() - top) * s, (r() - 0.5) * (e ? 0.07 : 0.13), e ? 1 : 0];
  };
}
