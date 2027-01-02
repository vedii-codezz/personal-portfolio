// Selected Work in grains, the worker's half: the covers cut into one texel per grain, which project the grains show, and
// where their HTML image stands in the world, so the two line up pixel for pixel.
import { LinearFilter, SRGBColorSpace, Texture, Vector3, type PerspectiveCamera } from "three";
import { clamp, ss } from "./fade";
import type { Box } from "./protocol";

const DEPTH = 0.8; // how far in front of the lens the picture stands: nothing in the pond comes this close
const JUMP = 0.7; // s: one picture straight into a far one

/** What the grains need for a frame: a into b by m, how much of it is left on screen, and the box in the world. */
export type Picture = { a: Texture | null; b: Texture | null; m: number; keep: number; corner: Vector3; right: Vector3; down: Vector3; toward: Vector3; width: number; box: Box };

/** A cover as the grains see it: cropped like the page's `object-cover object-top` (16:10), one texel per grain. */
export async function loadPicture(url: string, cols: number, rows: number) {
  const blob = await (await fetch(url, { signal: AbortSignal.timeout(20000) })).blob(), full = await createImageBitmap(blob);
  const w = Math.min(full.width, full.height * 1.6), h = Math.min(full.height, full.width / 1.6);
  const t = new Texture(await createImageBitmap(full, (full.width - w) / 2, 0, w, h, { resizeWidth: cols, resizeHeight: rows, resizeQuality: "high" }));
  full.close();
  t.flipY = false;
  t.colorSpace = SRGBColorSpace;
  t.generateMipmaps = false;
  t.minFilter = LinearFilter;
  t.needsUpdate = true;
  return t;
}

export function createPictures() {
  const textures: (Texture | undefined)[] = [];
  let boxes: Box[] = [], goal = 0, s = 0, lift = 0, jump: { from: number; to: number; k: number } | undefined, told = "";
  const out: Picture = { a: null, b: null, m: 0, keep: 1, corner: new Vector3(), right: new Vector3(), down: new Vector3(), toward: new Vector3(), width: 1, box: { x: 0, y: 0, w: 0, h: 0 } };
  const ahead = new Vector3();

  /** The point of the picture's plane that the canvas shows at (x, y). */
  function place(to: Vector3, cam: PerspectiveCamera, x: number, y: number, w: number, h: number) {
    to.set((x / w) * 2 - 1, 1 - (y / h) * 2, 0.5).unproject(cam).sub(cam.position);
    return to.multiplyScalar(DEPTH / to.dot(ahead)).add(cam.position);
  }

  return {
    textures,
    set(next: Box[]) {
      boxes = next;
    },
    goal(next: number, up: number) {
      goal = next;
      lift = up;
    },
    /** Moves on by dt. t: where the scene is. */
    step(dt: number, t: number) {
      if (Math.abs(t - 1) > 0.2 || lift > 0) {
        s = goal; // not on screen, or leaving: nothing to show the way through
        jump = undefined;
      } else {
        if (jump && Math.abs(goal - jump.to) > 0.6) {
          s = jump.k < 0.5 ? jump.from : jump.to;
          jump = undefined;
        }
        if (!jump && Math.abs(goal - s) > 1.05) jump = { from: Math.round(s), to: Math.round(goal), k: 0 };
        if (jump) {
          jump.k = Math.min(1, jump.k + dt / JUMP);
          if (jump.k === 1) {
            s = jump.to;
            jump = undefined;
          }
        } else s += (goal - s) * (1 - Math.exp(-dt * 7));
      }
    },
    /** What the grains draw, or nothing when there is no pinned gallery or its covers didn't arrive. */
    frame(cam: PerspectiveCamera, w: number, h: number): Picture | undefined {
      const last = boxes.length - 1;
      if (last < 0) return;
      let i = jump ? jump.from : clamp(Math.floor(s), 0, last), j = jump ? jump.to : Math.min(last, i + 1), m = jump ? jump.k : clamp(s - i);
      if (jump && jump.to < jump.from) [i, j, m] = [jump.to, jump.from, 1 - jump.k]; // a jump back runs the change backwards
      const a = textures[i], b = textures[j], A = boxes[i], B = boxes[j];
      if (!a && !b) return;
      // The box goes by way of the smaller of the two (short phones shrink some pictures): until the text switches, halfway, it
      // stays inside the first picture, and after that inside the second, so it never reaches the words.
      const near = m < 0.5 ? A : B, small = A.w < B.w ? A : B, out_ = Math.abs(m - 0.5) * 2;
      const mix = (from: number, to: number) => from + (to - from) * out_;
      const x = mix(small.x, near.x), y = mix(small.y, near.y) - lift, width = mix(small.w, near.w), height = mix(small.h, near.h);
      cam.getWorldDirection(ahead);
      place(out.corner, cam, x, y, w, h);
      place(out.right, cam, x + width, y, w, h).sub(out.corner);
      place(out.down, cam, x, y + height, w, h).sub(out.corner);
      out.toward.copy(ahead).negate();
      // every project's place at once, not this one's: an area that shrank with the change would let stem ends pop in and out
      const left = Math.min(...boxes.map((q) => q.x)), top = Math.min(...boxes.map((q) => q.y));
      Object.assign(out.box, { x: left, y: top - lift, w: Math.max(...boxes.map((q) => q.x + q.w)) - left, h: Math.max(...boxes.map((q) => q.y + q.h)) - top });
      return Object.assign(out, { a: a ?? b!, b: b ?? a!, m, width, keep: 1 - ss(0, 80, lift) }); // leaving, they fall away from the HTML image
    },
    /** The news for the page, only when it changes: which pictures the grains can draw and which one is formed. */
    news(t: number, drawn: boolean) {
      const ready = drawn ? textures.flatMap((x, i) => (x ? [i] : [])) : [];
      const i = Math.round(s), still = !jump && Math.abs(s - i) < 0.01;
      const formed = lift > 0 || (Math.abs(t - 1) < 0.01 && still) ? i : -1;
      const next = `${ready}|${formed}`;
      if (next === told) return;
      told = next;
      return { ready, formed };
    },
    /** The page has forgotten (a rebuild): say it all again. */
    forget() {
      told = "";
    },
  };
}
