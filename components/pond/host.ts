// The page's side of the pond: it owns the canvas, draws the words with the page's fonts, and tells pond.worker.ts where
// the page is. State on html[data-pond]: "wait" (set before paint by pond-script.ts) -> "on" once the 3D is drawn, back to
// "wait" while it is redrawn (theme change), "off" if it can't run. The page's words hide only while it is "on".
import type { FromWorker, Group, ToWorker, View, Words } from "./protocol";

const NARROW = "(max-width: 800px), (max-aspect-ratio: 1/1)"; // the same test as pond.css
const FADE = 350; // ms, the canvas's opacity transition (pond.css)
const COLOURS = { rose: "--color-rose", rust: "--color-rust", tan: "--color-tan", maroon: "--color-maroon", gold: "--color-gold", shade: "--lotus-shade", deep: "--lotus-deep", wine: "--lotus-wine", blush: "--lotus-blush" };

const html = document.documentElement;

/** Lines of text as a white mask, their capitals centred. */
function mask(lines: string[], px: number, font: string, leading: number) {
  const g = new OffscreenCanvas(1, 1).getContext("2d")!;
  g.font = font;
  const w = Math.ceil(Math.max(...lines.map((l) => g.measureText(l).width))) + 12, h = Math.ceil(px * (0.4 + leading * lines.length));
  const c = new OffscreenCanvas(w, h), d = c.getContext("2d")!;
  d.font = font;
  d.textAlign = "center";
  d.fillStyle = "white";
  lines.forEach((l, i) => d.fillText(l, w / 2, h / 2 + px * (0.34 + (i - (lines.length - 1) / 2) * leading)));
  return c.transferToImageBitmap();
}

async function drawWords(name: string, dates: string[], stack: Group[], mobile: boolean): Promise<Words> {
  const probe = document.createElement("span"), family = (token: string) => {
    probe.style.fontFamily = `var(${token})`;
    return getComputedStyle(probe).fontFamily.split(",")[0]; // without next/font's local fallback: where that is missing, load() fails before the real font is in
  };
  document.querySelector(".pond")!.append(probe);
  const heading = family("--font-instrument"), body = family("--font-lora");
  probe.remove();
  await Promise.all([document.fonts.load(`400 72px ${heading}`), document.fonts.load(`600 72px ${body}`)]).catch(() => {}); // a missing font falls back to Georgia
  const split = (s: string) => (mobile ? s.split(" ") : [s]), big = mobile ? 320 : 480;
  // One word per task, so drawing them never holds up the page.
  const next = async (...word: Parameters<typeof mask>) => {
    await new Promise((r) => setTimeout(r));
    return mask(...word);
  };
  const words: Words = { name: await next(split(name), big, `400 ${big}px ${heading}`, 0.86), dates: [], stack: [] };
  for (const d of dates) words.dates.push(await next(split(d), 300, `400 300px ${heading}`, 0.8));
  for (const g of stack) {
    const label = await next([g.label], 72, `400 72px ${heading}`, 1), items: ImageBitmap[] = [];
    for (const t of g.items) items.push(await next([t], 72, `600 72px ${body}`, 1));
    words.stack.push({ label, items });
  }
  return words;
}

const readTheme = () => {
  const style = getComputedStyle(html);
  return { dark: style.colorScheme === "dark", colours: Object.fromEntries(Object.entries(COLOURS).map(([k, v]) => [k, style.getPropertyValue(v).trim()])) };
};

export function mountPond(canvas: HTMLCanvasElement, copy: { name: string; dates: string[]; stack: Group[]; covers: string[] }) {
  const worker = new Worker(new URL("./pond.worker.ts", import.meta.url), { type: "module" });
  const send = (msg: ToWorker, transfer: Transferable[] = []) => worker.postMessage(msg, transfer);
  const off = new AbortController(), on = { signal: off.signal, passive: true };
  const narrow = matchMedia(NARROW), reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const painted: (() => void)[] = []; // waiting for the next drawn frame

  const view = (): View => ({ w: canvas.clientWidth, h: canvas.clientHeight, mobile: narrow.matches, dpr: Math.min(devicePixelRatio || 1, narrow.matches ? 2 : 1.5) });
  const state = (s: "wait" | "on" | "off") => (html.dataset.pond = s);
  const stop = () => {
    off.abort();
    sizes.disconnect();
    themes.disconnect();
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
    const t = stopAt(scrollY), run = !document.hidden && canvas.clientHeight > 0 && !(scrollY >= cover[0] && scrollY <= cover[1]);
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
    if (run !== running) send({ type: "run", run: (running = run) });
  }
  const soon = () => (frame ||= requestAnimationFrame(update));

  /** (Re)builds the scene; words only when the layout changed. Resolves once it is drawn. */
  async function build(words: boolean) {
    state("wait");
    const v = view(), drawn = words ? await drawWords(copy.name, copy.dates, copy.stack, v.mobile) : undefined;
    if (off.signal.aborted) return;
    const done = new Promise<void>((r) => painted.push(r));
    send({ type: "scene", view: v, theme: readTheme(), words: drawn }, drawn && [drawn.name, ...drawn.dates, ...drawn.stack.flatMap((g) => [g.label, ...g.items])]);
    return done;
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

  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => {
    if (data.type === "fail") {
      stop();
      return giveUp();
    }
    seen = true;
    state("on");
    painted.splice(0).forEach((f) => f());
  };
  worker.onerror = () => {
    stop();
    giveUp();
  };

  const offscreen = canvas.transferControlToOffscreen();
  send({ type: "init", canvas: offscreen, covers: copy.covers, still: reduce.matches }, [offscreen]);
  void build(true);

  const sizes = new ResizeObserver(measure); // the page's height changes when the gallery pins, fonts load, a demo opens
  sizes.observe(document.body);
  const themes = new MutationObserver(() => void build(false));
  themes.observe(html, { attributes: true, attributeFilter: ["data-theme"] });
  narrow.addEventListener("change", () => void build(true), on);
  addEventListener("resize", () => {
    send({ type: "view", view: view() });
    measure();
  }, on);
  addEventListener("scroll", soon, on);
  document.addEventListener("visibilitychange", update, on);
  reduce.addEventListener("change", () => {
    shown = -1;
    send({ type: "still", still: reduce.matches });
    update();
  }, on);
  const point = (e: PointerEvent) => send({ type: "pointer", x: (e.clientX / canvas.clientWidth) * 2 - 1, y: 1 - (e.clientY / canvas.clientHeight) * 2, on: true });
  addEventListener("pointermove", point, on);
  addEventListener("pointerdown", point, on);
  for (const away of ["pointerleave", "pointercancel"] as const) html.addEventListener(away, () => send({ type: "pointer", x: 0, y: 0, on: false }), on);

  return stop;
}
