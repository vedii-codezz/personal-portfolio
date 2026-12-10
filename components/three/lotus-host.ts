// Main-thread side of the 3D lotus, loaded by Preloader. It owns the canvas and the DOM signals
// (size, tab visibility, pausing, burst) and forwards them to lotus.worker.ts.
import { trackPearlPointer } from "@/components/motion/pearl-pointer";
import type { FromWorker, ToWorker } from "./lotus.worker";

const TOKENS = ["bud", "base", "body", "tip", "sheen", "pearl", "glow", "pod", "rim", "light"]; // --lotus-* in app/globals.css
const NUMBERS = ["lift", "tip-from"]; // plain numbers per theme

// The tokens are color-mix() expressions, so read them resolved: a probe element's computed colour
// ("rgb(...)" or "color(srgb r g b)"), handed to the worker as rgb() strings.
function readColours(probe: HTMLElement) {
  return Object.fromEntries([
    ...TOKENS.map((t) => {
      probe.style.color = `var(--lotus-${t})`;
      const v = getComputedStyle(probe).color;
      const n = (v.match(/[\d.]+/g) ?? []).map(Number);
      const rgb = v.startsWith("color(") ? n.slice(0, 3).map((x) => Math.round(x * 255)) : n.slice(0, 3);
      return [t, `rgb(${rgb.join(",")})`];
    }),
    ...NUMBERS.map((t) => [t, getComputedStyle(probe).getPropertyValue(`--lotus-${t}`).trim()]),
  ]);
}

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
    mo.disconnect();
    pointer.stop();
    cancelAnimationFrame(frame);
    probe.remove();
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
  const probe = document.createElement("span");
  probe.hidden = true;
  stage.append(probe);
  const colours = readColours(probe);
  const size = () => canvas.clientWidth;
  // The scene frames the lotus at 1/1.8 of the canvas; zoom scales that to the box's real share.
  const zoom = () => (stage.clientWidth / Math.max(1, size())) * 1.8;
  // Orbit size: full where the screen's short side has room (desktop), smaller on a narrow phone.
  const room = () => Math.min(1, Math.max(0.6, Math.min(innerWidth, innerHeight) / Math.max(1, stage.clientWidth) / 1.75));
  send({ type: "init", canvas: offscreen, size: size(), zoom: zoom(), room: room(), dpr: devicePixelRatio, colours }, [offscreen]);

  let at: Extract<FromWorker, { type: "pearl" }> | undefined; // the pearl on the canvas, posted every frame
  worker.onmessage = ({ data }: MessageEvent<FromWorker>) => (data.type === "pearl" ? (at = data) : data.type === "ready" ? on.ready() : fail());
  worker.onerror = fail;

  // Theme change: repaint live.
  const mo = new MutationObserver(() => send({ type: "colours", colours: readColours(probe) }));
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Interactive pearl: pointer state goes to the worker at most once per animation frame (one rAF,
  // only when something changed), as canvas NDC; the clamp radius is 35% of the viewport's shorter side.
  let frame = 0;
  const pointer = trackPearlPointer(() => (frame ||= requestAnimationFrame(flush)));
  function flush() {
    frame = 0;
    const r = canvas.getBoundingClientRect();
    if (!r.width) return;
    const { x, y, active, hold } = pointer.s;
    send({ type: "pointer", x: ((x - r.left) / r.width) * 2 - 1, y: 1 - ((y - r.top) / r.height) * 2, r: (0.35 * Math.min(innerWidth, innerHeight)) / (r.width / 2), active, hold });
  }

  let box = canvas.getBoundingClientRect(); // the canvas is fixed in the overlay: only a resize moves it
  const ro = new ResizeObserver(() => {
    box = canvas.getBoundingClientRect();
    if (size()) send({ type: "size", size: size(), zoom: zoom(), room: room() });
  });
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
    // the pearl's screen centre and core diameter (no layout read), for the DOM pearl that descends to the portrait
    pearl: () => (at && box.width ? { x: box.left + at.x, y: box.top + at.y, d: at.d } : undefined),
    dispose,
  };
}
