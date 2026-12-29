// Shared pieces of the pond: palette, small maths, light, camera path. Everything is made in code.
import {
  Color, DataTexture, DoubleSide, LinearFilter, Mesh, MeshBasicMaterial, PlaneGeometry, PMREMGenerator, Scene, ShaderChunk,
  Vector3, type PerspectiveCamera, type Vector2, type WebGLRenderer,
} from "three";
import { clamp, ss } from "./fade";
import type { View } from "./protocol";

export type Ctx = View & {
  renderer: WebGLRenderer;
  dark: boolean;
  ndc: Vector2; // pointer
  px: number; // pointer, eased, for parallax
  py: number;
  hover: boolean;
  moved: boolean;
};
export type V3 = [number, number, number];

/** The palette by name, sent by the host from the CSS tokens. */
let palette: Record<string, string> = {};
export const setPalette = (colours: Record<string, string>) => void (palette = colours);
export const col = (a: string, b?: string, k = 0) => {
  const c = new Color(palette[a]);
  return b ? c.lerp(new Color(palette[b]), k) : c;
};

export * from "./fade";
/** Seeded random (mulberry32): the same pond on every visit. */
export const rng = (s: number) => () => {
  s = (s + 0x6d2b79f5) | 0;
  let t = Math.imul(s ^ (s >>> 15), 1 | s);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// Tone mapping that is exact below 0.6, so the scene's background stays the page's background; a soft shoulder above.
ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace(
  /vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,
  "vec3 CustomToneMapping( vec3 color ) { vec3 x = max(color - 0.6, 0.0); return min(color, vec3(0.6)) + 0.4 * (1.0 - exp(-x / 0.4)); }",
);

/** A small studio of soft boxes in the palette, baked to an environment map. */
export function studio(renderer: WebGLRenderer, dark: boolean) {
  const s = new Scene();
  s.background = dark ? col("maroon").multiplyScalar(0.5) : col("rose").multiplyScalar(0.8);
  const box = (c: Color, k: number, w: number, h: number, ...at: V3) => {
    const m = new Mesh(new PlaneGeometry(w, h), new MeshBasicMaterial({ color: c.multiplyScalar(k), side: DoubleSide }));
    m.position.set(...at);
    m.lookAt(0, 0, 0);
    s.add(m);
  };
  box(col("rose"), dark ? 7 : 5, 5, 3, -4, 5, 3);
  box(col("gold"), dark ? 9 : 4, 2, 6, 6, 2, -3);
  box(col("blush"), dark ? 4 : 3, 6, 2, 0, 1, -7);
  box(col("rose"), 3, 1, 7, -7, 1, -2);
  const pmrem = new PMREMGenerator(renderer);
  const target = pmrem.fromScene(s, 0.03);
  pmrem.dispose();
  free(s);
  return target;
}

/** A soft round spot. */
export function glowTexture() {
  const n = 64, data = new Uint8Array(n * n * 4).fill(255);
  for (let i = 0; i < n * n; i++) {
    const d = Math.hypot((i % n) - n / 2 + 0.5, Math.floor(i / n) - n / 2 + 0.5) / (n / 2);
    data[i * 4 + 3] = 255 * Math.pow(Math.max(0, 1 - d), 2.4);
  }
  const t = new DataTexture(data, n, n);
  t.minFilter = t.magFilter = LinearFilter;
  t.needsUpdate = true;
  return t;
}

/** Frees everything a scene holds on the GPU. */
export const free = (scene: Scene) =>
  scene.traverse((o) => {
    const m = o as Mesh;
    m.geometry?.dispose();
    for (const mat of [m.material].flat() as MeshBasicMaterial[]) {
      mat?.map?.dispose();
      mat?.dispose();
    }
    (o as Partial<{ dispose(): void }>).dispose?.();
  });

/** A camera stop. p: position, l: looks at, at: where that lands (share of the screen from the centre), w and h: the world
 *  size that must stay in view (the camera steps back for it). `m`: what differs on a narrow screen. */
type Stop = { p: V3; l: V3; at: [number, number]; w?: number; h?: number };
export type Key = Stop & { m: Partial<Stop> };

/** The camera path: a dwell at each stop, one unit apart. Returns the point it looks at. */
export function rail(cam: PerspectiveCamera, keys: Key[], ctx: Ctx) {
  const p = new Vector3(), l = new Vector3(), p2 = new Vector3(), l2 = new Vector3();
  const place = (k: Stop, pos: Vector3, look: Vector3) => {
    pos.fromArray(k.p);
    look.fromArray(k.l);
    if (!k.w) return;
    const need = Math.max((k.w * ctx.h) / ctx.w, k.h ?? 0) / (2 * Math.tan((cam.fov * Math.PI) / 360));
    const d = pos.distanceTo(look);
    if (need > d) pos.sub(look).multiplyScalar(need / d).add(look);
  };
  /** bend: changes the pose before it is applied (the opening and the dive, flight.ts). */
  return (t: number, sx: number, sy: number, bend?: (pos: Vector3, look: Vector3, at: [number, number]) => number) => {
    const i = Math.min(keys.length - 2, Math.floor(clamp(t, 0, keys.length - 1)));
    const f = ss(0.12, 0.88, t - i);
    const [a, b] = [keys[i], keys[i + 1]].map((k) => (ctx.mobile ? { ...k, ...k.m } : k));
    place(a, p, l);
    place(b, p2, l2);
    p.lerp(p2, f);
    l.lerp(l2, f);
    const at: [number, number] = [a.at[0] + (b.at[0] - a.at[0]) * f, a.at[1] + (b.at[1] - a.at[1]) * f];
    const sway = bend ? bend(p, l, at) : 1; // how much the pointer may move the camera
    const [x, y] = at;
    cam.position.copy(p);
    cam.lookAt(l);
    cam.translateX(sx * 0.16 * sway);
    cam.translateY(-sy * 0.08 * sway);
    cam.lookAt(l);
    cam.setViewOffset(ctx.w, ctx.h, -x * ctx.w, y * ctx.h, ctx.w, ctx.h);
    cam.updateMatrixWorld();
    return l;
  };
}
