// The seven stops of the page and where things stand at each one. The scene is one place: the water is y = 0, and the
// camera dives from the landing (0) to Selected Work (1), climbs through the story chapters (2 to 4) and the stack (5),
// and resurfaces at Contact (6). The page marks its sections with data-stop (host.ts).
import type { Key, V3 } from "./kit";
import type { View } from "./protocol";

export const CHAPTERS = [-16, -12, -8]; // My Story, climbing towards the surface
export const HANG = -0.9; // the garlands hang just under it

/** The main lotus: right of the text on wide screens, centred on narrow ones. */
export const heart = (mobile: boolean) => (mobile ? { x: 0, z: 0.2, size: 0.66 } : { x: 1.3, z: 0, size: 0.8 });
/** A chapter's lotus, relative to the chapter's height. */
export const bloom = (mobile: boolean) => (mobile ? { x: 0.55, y: -1.75, size: 0.62 } : { x: 2.2, y: -0.55, size: 0.95 });

/** Where the grains' shape stands at each stop. */
export const grainSpots = (mobile: boolean): V3[] => {
  const { x, z } = heart(mobile);
  return [[x, 0.02, z], [0, -4.6, 0.6], ...CHAPTERS.map((y): V3 => [mobile ? -1.25 : -3.05, y + (mobile ? 0.82 : 0.92), 0]), [0, HANG, 0], [x, 0.02, z]];
};

export const cameraStops = ({ mobile, h }: View): Key[] => {
  const { x, z } = heart(mobile);
  // Narrow screens: frames what stands from `top` down `size` units, between a heading (130px) and the text below (px).
  const frame = (top: number, size: number, text: number, least = 0) => {
    const tall = Math.max(least, size / Math.max(0.3, 1 - (130 + text) / h));
    return { h: tall, y: top + (130 / h) * tall - tall / 2 };
  };
  const chapter = frame(0.87, 3.1, 300, 5.85), hung = frame(0.45, 6.6, 20);
  return [
    { p: [0, 2.25, 6.5], l: [0, 0.62, 0], at: [0, 0], m: { p: [0, 4.2, 7], l: [0, 0.6, 0], at: [0, 0.07 - Math.max(0, 0.3 * (760 / h - 1))] } },
    { p: [0.9, -3, 5.7], l: [0, -3.62, 0.6], at: [0.22, 0], m: { p: [0.9, -2.8, 9.4], at: [0, 0.22] } },
    ...CHAPTERS.map((y): Key => ({ p: [0.5, y + 0.3, 7], l: [0, y - 0.28, 0], w: 7, h: 4.3, at: [0, 0], m: { p: [0, y + chapter.y + 1.45, 9], l: [0, y + chapter.y, 0], w: 3, h: chapter.h } })),
    { p: [0, HANG - 1.65, 7], l: [0, HANG - 1.55, 0], w: 7.9, h: 5.45, at: [0, 0], m: { p: [0, HANG + hung.y - 0.1, 9], l: [0, HANG + hung.y, 0], w: 3.6, h: hung.h } }, // pond.css lines .pond-used up with it,
    { p: [x, 6, 4.9], l: [x, 0, z], at: [0.25, 0], m: { p: [0, 8.6, 5.2], l: [0, 0, 0.2], at: [0, 0.22] } },
  ];
};
