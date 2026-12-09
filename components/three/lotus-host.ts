// Main-thread side of the 3D lotus, loaded lazily by HeroLotus. It owns the canvas and the DOM
// signals (size, visibility, pointer, preloader) and forwards them to lotus.worker.ts.
import type { FromWorker, ToWorker } from "./lotus.worker";

const TOKENS = ["petal-dust", "powder-rose", "ivory-bloom", "olive-grove", "chalk", "honey-oatmilk"];

/** Mounts the lotus canvas into `slot`. Returns a cleanup that frees everything. */
export function mountLotus(slot: HTMLElement): () => void {
  const canvas = document.createElement("canvas");
  // Without OffscreenCanvas (Safari < 17) the SVG stays: three never runs on the main thread.
  if (!("transferControlToOffscreen" in canvas)) return () => {};

  const worker = new Worker(new URL("./lotus.worker.ts", import.meta.url), { type: "module" });
  const send = (msg: ToWorker, transfer: Transferable[] = []) => worker.postMessage(msg, transfer);
  const offs: (() => void)[] = [];
  let disposed = false;

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    delete slot.dataset.lotus; // SVG fades back in
    offs.forEach((off) => off());
    send({ type: "dispose" }); // the worker frees geometries, materials and renderer, then closes
    canvas.remove();
  };

  canvas.className = "absolute inset-0 size-full";
  slot.append(canvas);
  const offscreen = canvas.transferControlToOffscreen();
  const style = getComputedStyle(document.documentElement);
  const colours = Object.fromEntries(TOKENS.map((t) => [t, style.getPropertyValue(`--color-${t}`).trim()]));
  send({ type: "init", canvas: offscreen, size: slot.clientWidth, dpr: devicePixelRatio, colours }, [offscreen]);

  // Bloom once the preloader has gone (immediately if it isn't playing).
  const bloomAfterPreloader = () => {
    const out = document
      .getAnimations()
      .find((a) => (a as CSSAnimation).animationName === "preloader-out" && a.playState !== "finished");
    const bloom = () => !disposed && send({ type: "bloom" });
    if (out) out.finished.then(bloom, bloom);
    else bloom();
  };

  worker.onmessage = (e: MessageEvent<FromWorker>) => {
    if (e.data.type === "fail") dispose();
    else if (e.data.type === "ready") {
      slot.dataset.lotus = "3d"; // the bud fades in over the SVG (behind the preloader if it is up)
      bloomAfterPreloader();
    }
  };
  worker.onerror = dispose;

  const ro = new ResizeObserver(() => slot.clientWidth && send({ type: "size", size: slot.clientWidth }));
  ro.observe(slot);
  offs.push(() => ro.disconnect());

  // Render only while the slot is on screen and the tab is visible.
  let inView = false;
  const update = () => send({ type: "run", run: inView && !document.hidden });
  const io = new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    update();
  });
  io.observe(slot);
  document.addEventListener("visibilitychange", update);
  offs.push(() => io.disconnect(), () => document.removeEventListener("visibilitychange", update));

  // Pointer tilt: desktop (fine pointer with hover) only. Max 0.2 rad.
  if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
    const onMove = (e: PointerEvent) => {
      const b = slot.getBoundingClientRect();
      const clamp = (n: number) => Math.max(-1, Math.min(1, n)) * 0.2;
      send({ type: "tilt", x: clamp((e.clientY - b.top - b.height / 2) / innerHeight), y: clamp((e.clientX - b.left - b.width / 2) / innerWidth) });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    offs.push(() => window.removeEventListener("pointermove", onMove));
  }

  return dispose;
}
