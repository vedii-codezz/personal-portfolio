// The page's side of the pond: it owns the canvas, draws the words with the page's fonts, and tells pond.worker.ts where
// the page is. State on html[data-pond]: "wait" (set before paint by pond-script.ts) -> "on" once the 3D is drawn, back to
// "wait" while it is redrawn (theme change), "off" if it can't run. The page's words hide only while it is "on".
import { gold, left, nameShown, ss } from "./fade";
import { createGallery } from "./gallery";
import { drawName, drawWords, family, loadFont } from "./masks";
import type { FromWorker, Group, ToWorker, View } from "./protocol";

const NARROW = "(max-width: 800px), (max-aspect-ratio: 1/1)"; // the same test as pond.css
const FADE = 350; // ms, the canvas's opacity transition (pond.css)
const STALL = 12000; // ms without a word from the worker while it is building: it is stuck
const DOWNLOAD = 5500; // the same for its own script: short enough that both tries end within 12s
const COLOURS = { rose: "--color-rose", rust: "--color-rust", tan: "--color-tan", maroon: "--color-maroon", gold: "--color-gold", shade: "--lotus-shade", deep: "--lotus-deep", wine: "--lotus-wine", blush: "--lotus-blush" };

const readTheme = () => {
  const style = getComputedStyle(document.documentElement);
  return { dark: style.colorScheme === "dark", colours: Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, style.getPropertyValue(v).trim()])) };
};

export type Copy = { dates: string[]; stack: Group[]; covers: string[] };
/** again: takes over after a failure; false if this was the last try. */
export function mountPond(canvas: HTMLCanvasElement, copy: Copy, again: () => boolean) {
  const html = document.documentElement;
  const worker = new Worker(new URL("./pond.worker.ts", import.meta.url), { type: "module" });
  const send = (msg: ToWorker, transfer: Transferable[] = []) => worker.postMessage(msg, transfer);
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  const narrow = matchMedia(NARROW), reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const painted: (() => void)[] = []; // waiting for the next drawn frame

  const view = (): View => ({ w: canvas.clientWidth, h: canvas.clientHeight, mobile: narrow.matches, screen: devicePixelRatio || 1, dpr: Math.min(devicePixelRatio || 1, narrow.matches ? 2 : 1.5) });
  const state = (s: "wait" | "on" | "off") => (html.dataset.pond = s);
  const gallery = createGallery(off.signal);
  const h1 = document.getElementById("hero-title")!, page = document.querySelector<HTMLElement>(".pond")!;

  /* A build that goes quiet is stuck. Time in a hidden tab doesn't count. */
  let step = "downloading the worker", building = true, stall = 0;
  function watch() {
    clearTimeout(stall);
    if (building && !document.hidden) stall = window.setTimeout(() => fail(`stalled: ${step}`), step === "downloading the worker" ? DOWNLOAD : STALL);
  }
  const stop = () => {
    off.abort();
    sizes.disconnect();
    themes.disconnect();
    worker.onmessage = worker.onerror = null;
    delete html.dataset.words;
    delete html.dataset.name;
    delete html.dataset.landing;
    h1.style.removeProperty("--name");
    page.style.removeProperty("--gold");
    page.style.removeProperty("--left");
    page.style.removeProperty("--enter");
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
    send({ type: "boxes", boxes: gallery.measure() });
    marks = [...document.querySelectorAll<HTMLElement>("[data-stop]")].map((el) => [top(el), Number(el.dataset.stop)]);
    const covers = [...document.querySelectorAll<HTMLElement>("[data-cover]")];
    // Selected Work holds stop 1 along its whole track; with no track (reduced motion) its plain cards cover the scene.
    if (gallery.pinned()) marks.push([gallery.end(), 1]);
    else covers.unshift(gallery.el);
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
    if (scrollY > 8) html.dataset.scrolled = ""; // the "Scroll" cue has done its job
    const t = stopAt(scrollY), { s, lift } = gallery.at(scrollY), covered = scrollY >= cover[0] && scrollY <= cover[1], run = !document.hidden && canvas.clientHeight > 0 && !covered;
    h1.style.setProperty("--name", String(reduce.matches ? 1 : nameShown(t)));
    page.style.setProperty("--gold", String(reduce.matches ? 0 : gold(t)));
    page.style.setProperty("--left", String(reduce.matches ? 0 : left(t)));
    page.style.setProperty("--enter", String(reduce.matches ? 1 : ss(0.93, 1, t)));
    html.toggleAttribute("data-landing", t < 0.02); // the header stays clear until the dive starts (pond.css)
    if (!reduce.matches) send({ type: "at", t, s, lift });
    else if (Math.max(0, Math.round(t)) !== shown) {
      // A still per stop: fade out, redraw, fade in.
      const first = shown < 0;
      shown = Math.max(0, Math.round(t));
      canvas.classList.toggle("pond-away", !first);
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        painted.push(() => canvas.classList.remove("pond-away"));
        send({ type: "at", t: shown, s: 0, lift: 0 });
      }, first ? 0 : FADE);
    }
    if (run !== running) send({ type: "run", run: (running = run) });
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

  /** One clean retry (Pond.tsx: new canvas, new worker), then the plain page. */
  function fail(why: string) {
    stop();
    html.dataset.pondError = why;
    console.warn(`pond: ${why}`);
    // a device that can't draw it won't on a second try
    if (!/no WebGL|no graphics hardware/.test(why) && again()) return void state("wait");
    window.pondOff(seen); // the plain page, without losing the reader's place (pond-script.ts)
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
      case "shot":
        return gallery.shot(data.ready, data.formed);
      case "name":
        if (data.on) html.dataset.name = "3d";
        else delete html.dataset.name;
    }
  };
  worker.onerror = (e) => fail(`worker error: ${e.message || step}`);

  const offscreen = canvas.transferControlToOffscreen();
  send({ type: "init", canvas: offscreen, covers: copy.covers, still: reduce.matches }, [offscreen]);
  measure(); // a direct link or a restored scroll position must be known before anything is drawn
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
