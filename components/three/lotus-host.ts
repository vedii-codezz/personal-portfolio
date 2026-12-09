// Main-thread side of the 3D lotus, loaded lazily by Preloader. It owns the canvas and the DOM
// signals (size, tab visibility, the CSS clock, burst) and forwards them to lotus.worker.ts.
import type { FromWorker, ToWorker } from "./lotus.worker";

const TOKENS = ["ivory-bloom", "honey-oatmilk", "chalk", "petal-dust", "powder-rose", "pomelo-olive"];

/**
 * Mounts the lotus canvas into `stage` (the SVG lotus's box). `elapsed` returns the loading page's
 * CSS timeline position in ms, so the 3D lotus joins the SVG one mid-sequence and stays in step.
 */
export function mountLotus(stage: HTMLElement, elapsed: () => number) {
  const canvas = document.createElement("canvas");
  // Without OffscreenCanvas (Safari < 17) the SVG lotus plays on: three never runs on the main thread.
  if (!("transferControlToOffscreen" in canvas)) return { burst() {}, dispose() {} };

  const worker = new Worker(new URL("./lotus.worker.ts", import.meta.url), { type: "module" });
  const send = (msg: ToWorker, transfer: Transferable[] = []) => worker.postMessage(msg, transfer);
  let disposed = false;

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    delete stage.dataset.lotus; // SVG shows again (it runs the same sequence on the same clock)
    ro.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    send({ type: "dispose" }); // the worker frees geometries, materials and renderer, then closes
    canvas.remove();
  };

  // The canvas is larger than the lotus (centred) so bursting petals have room to fly.
  canvas.className = "pointer-events-none absolute -inset-[40%] size-[180%]";
  stage.append(canvas);
  const offscreen = canvas.transferControlToOffscreen();
  const style = getComputedStyle(document.documentElement);
  const colours = Object.fromEntries(TOKENS.map((t) => [t, style.getPropertyValue(`--color-${t}`).trim()]));
  const size = () => canvas.clientWidth;
  send({ type: "init", canvas: offscreen, size: size(), dpr: devicePixelRatio, colours, t: elapsed() }, [offscreen]);

  worker.onmessage = (e: MessageEvent<FromWorker>) => {
    if (e.data.type === "ready") stage.dataset.lotus = "3d";
    else dispose(); // "fail", or "done" after the burst
  };
  worker.onerror = dispose;

  const ro = new ResizeObserver(() => size() && send({ type: "size", size: size() }));
  ro.observe(stage);
  // Hidden tab: stop rendering. Back: resync to the CSS clock, which kept running.
  const onVisibility = () => send({ type: "run", run: !document.hidden, t: elapsed() });
  document.addEventListener("visibilitychange", onVisibility);

  return { burst: () => send({ type: "burst" }), dispose };
}
