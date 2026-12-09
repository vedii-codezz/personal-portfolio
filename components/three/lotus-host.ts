// Main-thread side of the 3D lotus, loaded by Preloader. It owns the canvas and the DOM signals
// (size, tab visibility, pausing, burst) and forwards them to lotus.worker.ts.
import type { FromWorker, ToWorker } from "./lotus.worker";

const TOKENS = ["ivory-bloom", "honey-oatmilk", "chalk", "petal-dust", "powder-rose", "pomelo-olive"];

/** Mounts the lotus canvas into `stage`. `ready` fires when the bud is drawn and the device keeps up. */
export function mountLotus(stage: HTMLElement, on: { ready(): void; fail(): void }) {
  const canvas = document.createElement("canvas");
  const worker = new Worker(new URL("./lotus.worker.ts", import.meta.url), { type: "module" });
  const send = (msg: ToWorker, transfer: Transferable[] = []) => worker.postMessage(msg, transfer);
  let disposed = false;
  let wanted = true; // Preloader pauses it once the lotus has faded out

  const dispose = () => {
    if (disposed) return;
    disposed = true;
    ro.disconnect();
    document.removeEventListener("visibilitychange", update);
    send({ type: "dispose" }); // the worker frees geometries, materials and renderer, then closes
    canvas.remove();
  };
  const fail = () => {
    dispose();
    on.fail();
  };

  // A viewport-sized square centred on the lotus box: orbiting petals are never cut at a box edge.
  canvas.className = "pointer-events-none absolute top-1/2 left-1/2 size-[max(100vw,100svh)] -translate-1/2";
  stage.append(canvas);
  const offscreen = canvas.transferControlToOffscreen();
  const style = getComputedStyle(document.documentElement);
  const colours = Object.fromEntries(TOKENS.map((t) => [t, style.getPropertyValue(`--color-${t}`).trim()]));
  const size = () => canvas.clientWidth;
  // The scene frames the lotus at 1/1.8 of the canvas; zoom scales that to the box's real share.
  const zoom = () => (stage.clientWidth / Math.max(1, size())) * 1.8;
  // Orbit size: full where the screen's short side has room (desktop), smaller on a narrow phone.
  const room = () => Math.min(1, Math.max(0.6, Math.min(innerWidth, innerHeight) / Math.max(1, stage.clientWidth) / 1.75));
  send({ type: "init", canvas: offscreen, size: size(), zoom: zoom(), room: room(), dpr: devicePixelRatio, colours }, [offscreen]);

  worker.onmessage = (e: MessageEvent<FromWorker>) => (e.data.type === "ready" ? on.ready() : fail());
  worker.onerror = fail;

  const ro = new ResizeObserver(() => size() && send({ type: "size", size: size(), zoom: zoom(), room: room() }));
  ro.observe(stage);
  ro.observe(canvas);
  // Hidden tab or faded-out lotus: stop rendering (the worker's clock keeps real time).
  const update = () => send({ type: "run", run: wanted && !document.hidden });
  document.addEventListener("visibilitychange", update);

  return {
    burst: () => send({ type: "burst" }),
    progress: (p: number) => send({ type: "progress", p }),
    run: (run: boolean) => {
      wanted = run;
      update();
    },
    dispose,
  };
}
