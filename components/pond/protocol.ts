// Messages between host.ts (main thread) and pond.worker.ts.

/** The canvas in CSS pixels; `mobile` is the stylesheet's narrow layout; `screen` is the device's own pixel ratio. */
export type View = { w: number; h: number; dpr: number; screen: number; mobile: boolean };
export type Group = { label: string; items: string[] };
/** Words drawn with the page's own fonts, as white masks: a worker can't see the page's fonts. */
export type Words = { dates: ImageBitmap[]; stack: { label: ImageBitmap; items: ImageBitmap[] }[] };
/** The <h1> as it stands on the page: its picture, and its box in canvas pixels. */
export type Name = { mask: ImageBitmap; x: number; y: number; w: number; h: number };
export type Theme = { dark: boolean; colours: Record<string, string> };

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; covers: string[]; still: boolean; skip: boolean } // skip: no opening
  | { type: "scene"; view: View; theme: Theme; fresh: boolean } // (re)builds; fresh: new words are on their way
  | { type: "words"; words: Words }
  | { type: "name"; name: Name }
  | { type: "view"; view: View }
  | { type: "at"; t: number } // where the page is: one unit per stop
  | { type: "still"; still: boolean }
  | { type: "pointer"; x: number; y: number; on: boolean } // normalised device coordinates
  | { type: "run"; run: boolean; covered: boolean }; // covered: scrolled past; not just a hidden tab
export type FromWorker =
  | { type: "step"; step: string } // still alive, and what it is doing now (the host's stall timer)
  | { type: "painted" } // a frame is on the canvas
  | { type: "ready" } // the whole scene is built
  | { type: "name"; on: boolean } // the canvas is drawing the name
  | { type: "fail"; why: string };
