// Messages between host.ts (main thread) and pond.worker.ts.

/** The canvas in CSS pixels; `mobile` is the stylesheet's narrow layout. */
export type View = { w: number; h: number; dpr: number; mobile: boolean };
export type Group = { label: string; items: string[] };
/** Words drawn with the page's own fonts, as white masks: a worker can't see the page's fonts. */
export type Words = { name: ImageBitmap; dates: ImageBitmap[]; stack: { label: ImageBitmap; items: ImageBitmap[] }[] };
export type Theme = { dark: boolean; colours: Record<string, string> };

export type ToWorker =
  | { type: "init"; canvas: OffscreenCanvas; covers: string[]; still: boolean }
  | { type: "scene"; view: View; theme: Theme; words?: Words } // (re)builds; words only when they changed
  | { type: "view"; view: View }
  | { type: "at"; t: number } // where the page is: one unit per stop
  | { type: "still"; still: boolean }
  | { type: "pointer"; x: number; y: number; on: boolean } // normalised device coordinates
  | { type: "run"; run: boolean };
export type FromWorker = { type: "painted" } | { type: "fail"; why: string };
