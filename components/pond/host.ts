// The page's side of the pond: it owns the canvas, draws the words with the page's fonts, and tells pond.worker.ts where
// the page is. State on html[data-pond]: "wait" (set before paint by pond-script.ts) -> "on" once the 3D is drawn, back to
// "wait" while it is redrawn (theme change), "off" if it can't run. The page's words hide only while it is "on".
import { gold, left, nameShown } from "./fade";
import { drawName, drawWords, family, loadFont } from "./masks";
import type { FromWorker, Group, ToWorker, View } from "./protocol";

const NARROW = "(max-width: 800px), (max-aspect-ratio: 1/1)"; // the same test as pond.css
const FADE = 350; // ms, the canvas's opacity transition (pond.css)
const STALL = 12000; // ms without a word from the worker while it is building: it is stuck
const COLOURS = { rose: "--color-rose", rust: "--color-rust", tan: "--color-tan", maroon: "--color-maroon", gold: "--color-gold", shade: "--lotus-shade", deep: "--lotus-deep", wine: "--lotus-wine", blush: "--lotus-blush" };

const readTheme = () => {
  const style = getComputedStyle(document.documentElement);
  return { dark: style.colorScheme === "dark", colours: Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, style.getPropertyValue(v).trim()])) };
};

export type Copy = { dates: string[]; stack: Group[]; covers: string[] };
/** skip: don't play the opening. again: takes over after a failure; false if this was the last try. */
export function mountPond(canvas: HTMLCanvasElement, copy: Copy, skip: boolean, again: (seen: boolean) => boolean) {
  const html = document.documentElement;
  const worker = new Worker(new URL("./pond.worker.ts", import.meta.url), { type: "module" });
  const send = (msg: ToWorker, transfer: Transferable[] = []) => worker.postMessage(msg, transfer);
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  const narrow = matchMedia(NARROW), reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const painted: (() => void)[] = []; // waiting for the next drawn frame

  const view = (): View => ({ w: canvas.clientWidth, h: canvas.clientHeight, mobile: narrow.matches, screen: devicePixelRatio || 1, dpr: Math.min(devicePixelRatio || 1, narrow.matches ? 2 : 1.5) });
  const state = (s: "wait" | "on" | "off") => (html.dataset.pond = s);
  const h1 = document.getElementById("hero-title")!, page = document.querySelector<HTMLElement>(".pond")!;

  /* A build that goes quiet is stuck. Time in a hidden tab doesn't count. */
  let step = "downloading the worker", building = true, stall = 0;
  function watch() {
    clearTimeout(stall);
    if (building && !document.hidden) stall = window.setTimeout(() => fail(`stalled: ${step}`), STALL);
  }
  const stop = () => {
    off.abort();
    sizes.disconnect();
    themes.disconnect();
    worker.onmessage = worker.onerror = null;
    delete html.dataset.words;
    delete html.dataset.name;
    h1.style.removeProperty("--name");
    page.style.removeProperty("--gold");
    page.style.removeProperty("--left");
    clearTimeout(stall);
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    worker.terminate(); // frees the graphics context with it
    painted.forEach((f) => f());
  };

  /* Where the page is, in stops: [scroll position, stop] in order, and what covers the scene. */
  let marks: [number, number][] = [], cover = [Infinity, Infinity];
  function measure() {
    const top = (el: Element) => el.getBoundingClientRect().top + scrollY;
    marks = [...document.querySelectorAll<HTMLElement>("[data-stop]")].map((el) => [top(el), Number(el.dataset.stop)]);
    const covers = [...document.querySelectorAll<HTMLElement>("[data-cover]")];
    if (covers.length) {
      // The first cover slides over stop 1 and the last one uncovers the dive to stop 2, already under way.
      const last = covers[covers.length - 1];
      cover = [top(covers[0]), top(last) + last.offsetHeight - innerHeight];
      marks.push([cover[0], 1.12], [cover[1], 1.55]);
      marks.sort((a, b) => a[0] - b[0]);
    }
    update();
  }
  function stopAt(y: number) {
    const i = marks.findIndex(([top]) => top > y);
    if (i === 0 || !marks.length) return marks[0]?.[1] ?? 0;
    if (i < 0) return marks[marks.length - 1][1];
    const [[y0, a], [y1, b]] = [marks[i - 1], marks[i]];
    return a + ((b - a) * (y - y0)) / (y1 - y0);
  }

  let frame = 0, timer = 0, shown = -1, running = true;
  function update() {
    frame = 0;
    const t = stopAt(scrollY), covered = scrollY >= cover[0] && scrollY <= cover[1], run = !document.hidden && canvas.clientHeight > 0 && !covered;
    h1.style.setProperty("--name", String(reduce.matches ? 1 : nameShown(t)));
    page.style.setProperty("--gold", String(reduce.matches ? 0 : gold(t)));
    page.style.setProperty("--left", String(reduce.matches ? 0 : left(t)));
    if (!reduce.matches) send({ type: "at", t });
    else if (Math.round(t) !== shown) {
      // A still per stop: fade out, redraw, fade in.
      const first = shown < 0;
      shown = Math.round(t);
      canvas.classList.toggle("pond-away", !first);
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        painted.push(() => canvas.classList.remove("pond-away"));
        send({ type: "at", t: shown });
      }, first ? 0 : FADE);
    }
    if (run !== running) send({ type: "run", run: (running = run), covered });
  }
  const soon = () => (frame ||= requestAnimationFrame(update));

  /** Sends the name as the page has set it now. */
  async function sendName() {
    await loadFont(`400 72px ${family("--font-instrument")}`);
    const name = off.signal.aborted ? undefined : drawName(h1);
    if (name) send({ type: "name", name }, [name.mask]);
  }

  /** (Re)builds the scene; words and name only when the layout changed. The lotus doesn't wait for them. */
  async function build(fresh: boolean) {
    state("wait");
    delete html.dataset.words;
    delete html.dataset.name;
    building = true;
    watch();
    const v = view();
    send({ type: "scene", view: v, theme: readTheme(), fresh });
    if (!fresh) return;
    void sendName();
    const words = await drawWords(copy.dates, copy.stack, v.mobile);
    if (!off.signal.aborted) send({ type: "words", words }, [...words.dates, ...words.stack.flatMap((g) => [g.label, ...g.items])]);
  }

  let seen = false; // the 3D has been on screen
  /** The plain page is shorter: keep the visitor at the section they were reading. */
  function giveUp() {
    // Still arriving at a direct link (#story): finish that instead.
    const target = seen ? null : document.getElementById(location.hash.slice(1));
    if (target) {
      const land = () => target.scrollIntoView({ behavior: "instant" });
      state("off");
      land();
      requestAnimationFrame(land); // the browser's own smooth jump can still add a step
      return;
    }
    const top = (el: Element) => el.getBoundingClientRect().top;
    const here = [...document.querySelectorAll<HTMLElement>("[data-stop], [data-cover]")].filter((el) => top(el) <= innerHeight / 2).pop();
    const before = here ? top(here) : 0;
    state("off");
    // inside a cover, the exact spot; at a stop, its top (its extra height is gone)
    if (here) scrollBy({ top: top(here) - ("cover" in here.dataset ? before : Math.max(before, 0)), behavior: "instant" });
  }

  /** One clean retry (Pond.tsx: new canvas, new worker), then the plain page. */
  function fail(why: string) {
    stop();
    html.dataset.pondError = why;
    console.warn(`pond: ${why}`);
    // a device that can't draw it won't on a second try
    if (!/no WebGL|no graphics hardware/.test(why) && again(seen)) return void state("wait");
    giveUp();
  }

  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    switch (data.type) {
      case "fail":
        return fail(data.why);
      case "step":
        step = data.step;
        return watch();
      case "painted":
        seen = true;
        state("on");
        painted.splice(0).forEach((f) => f());
        return;
      case "ready":
        building = false;
        clearTimeout(stall);
        html.dataset.words = "3d";
        return;
      case "name":
        if (data.on) html.dataset.name = "3d";
        else delete html.dataset.name;
    }
  };
  worker.onerror = (e) => fail(`worker error: ${e.message || step}`);

  const offscreen = canvas.transferControlToOffscreen();
  // a direct link or a restored scroll position lands past the opening
  send({ type: "init", canvas: offscreen, covers: copy.covers, still: reduce.matches, skip: skip || location.hash.length > 1 || scrollY > 10 }, [offscreen]);
  void build(true);

  const sizes = new ResizeObserver(measure); // the page's height changes when the gallery pins, fonts load, a demo opens
  sizes.observe(document.body);
  const themes = new MutationObserver(() => void build(false));
  themes.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
  narrow.addEventListener("change", () => void build(true), on);
  addEventListener("resize", () => {
    send({ type: "view", view: view() });
    measure();
    void sendName();
  }, on);
  addEventListener("scroll", soon, on);
  document.addEventListener("visibilitychange", () => {
    watch();
    update();
  }, on);
  reduce.addEventListener("change", () => {
    shown = -1;
    send({ type: "still", still: reduce.matches });
    update();
  }, on);
  const point = (e: PointerEvent) => send({ type: "pointer", x: (e.clientX / canvas.clientWidth) * 2 - 1, y: 1 - (e.clientY / canvas.clientHeight) * 2, on: true });
  addEventListener("pointermove", point, on);
  addEventListener("pointerdown", point, on);
  const gone = () => send({ type: "pointer", x: 0, y: 0, on: false });
  for (const away of ["pointerleave", "pointercancel"] as const) html.addEventListener(away, gone, on);
  addEventListener("pointerup", (e) => e.pointerType === "touch" && gone(), on); // a lifted finger: ease back

  return stop;
}
