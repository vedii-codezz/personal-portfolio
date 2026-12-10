// Step 4 of the loading page (docs/Motion.md): a DOM pearl takes over from the 3D pearl on its live screen
// spot (or is the SVG lotus's pearl from the burst, with its own pointer follow), descends along a soft S
// curve to the portrait, swells and bursts it into view. The burst and the portrait's forming are CSS on
// html[data-burst] (app/globals.css, "Pearl descent"), so scrolling back above the threshold reverses them.
// Transform and opacity only; the only layout reads are in measure() (start, resize, start of the descent).
import { trackPearlPointer } from "./pearl-pointer";

type Pt = { x: number; y: number; d: number };
const SPARKS = 12;
const BASE = 20; // the DOM pearl's CSS size (px); scaled to the 3D pearl's
const SPEED = 2.5; // the descent moves at most 2.5x its length per second, so a hard flick still shows it
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const towards = (v: number, goal: number, step: number) => v + Math.max(-step, Math.min(step, goal - v));
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);
const bez = (a: number, b: number, c: number, d: number, t: number) => {
  const u = 1 - t;
  return u * u * u * a + 3 * u * u * t * b + 3 * u * t * t * c + t * t * t * d;
};

export function startPearlBurst(overlay: HTMLElement, from3d: () => Pt | undefined) {
  const html = document.documentElement;
  const root = document.createElement("div");
  root.className = "pb";
  root.setAttribute("aria-hidden", "true");
  // sparks: evenly spread with a little jitter in angle, distance (60-120px) and duration (700-900ms)
  const sparks = Array.from({ length: SPARKS }, (_, i) => `<i style="--a:${(i * 360) / SPARKS + ((i * 7) % 5) * 6 - 12}deg;--r:${60 + ((i * 37) % 61)}px;--t:${700 + ((i * 53) % 201)}ms"></i>`);
  root.innerHTML = `<b><i></i><i></i></b><div class="pb-burst"><s></s><s></s>${sparks.join("")}</div>`;
  overlay.append(root);
  const pearl = root.firstElementChild as HTMLElement;
  const burst = root.lastElementChild as HTMLElement;
  const box = document.querySelector<HTMLElement>(".intro-portrait > div");

  const start = performance.now();
  let [p, d, sw, raf, prev, burstAt] = [0, 0, 0, 0, -1, -1];
  let src: Pt = { x: innerWidth / 2, y: innerHeight / 2, d: BASE };
  let from = src;
  let to = { x: src.x, y: src.y };
  let rest = { x: src.x, y: src.y, k: 1 }; // SVG lotus centre and its px per user unit
  let aim = { x: 0, y: 0 }; // SVG follow target offset; frozen at 0.48 where the cursor left it
  const fol = { x: 0, y: 0, vx: 0, vy: 0 };
  let pointer: ReturnType<typeof trackPearlPointer> | undefined;

  // The portrait's centre, or the centre of its visible part when the pinned hero runs below the fold (phones).
  function measure() {
    const m = document.querySelector<SVGSVGElement>(".lotus-svg")?.getScreenCTM();
    if (m) rest = { x: m.e, y: m.f, k: m.a };
    if (!box) return;
    const r = box.getBoundingClientRect();
    const [top, bot] = [Math.max(r.top, 0), Math.min(r.bottom, innerHeight)];
    to = { x: r.left + r.width / 2, y: bot > top ? (top + bot) / 2 : r.top + r.height / 2 };
    box.style.setProperty("--px", `${(to.x - r.left).toFixed(1)}px`);
    box.style.setProperty("--py", `${(to.y - r.top).toFixed(1)}px`);
    burst.style.transform = `translate3d(${to.x.toFixed(1)}px,${to.y.toFixed(1)}px,0)`;
  }

  function frame(now: number) {
    raf = requestAnimationFrame(frame);
    const dt = prev < 0 ? 1 / 60 : Math.min(0.05, (now - prev) / 1000);
    prev = now;
    let op: number;
    if (html.dataset.lotus === "svg") {
      // the SVG lotus's pearl: same spring and clamp as the 3D one (docs/Motion.md, "Interactive pearl")
      pointer ??= trackPearlPointer(() => {});
      const { s } = pointer;
      if (p < 0.48) {
        const [dx, dy] = s.active ? [s.x - rest.x, s.y - rest.y] : [0, 0];
        const k = Math.min(1, (0.35 * Math.min(innerWidth, innerHeight)) / Math.hypot(dx, dy));
        aim = { x: dx * k, y: dy * k };
      }
      const damp = Math.max(0, 1 - 11 * dt);
      fol.vx = (fol.vx + (aim.x - fol.x) * 60 * dt) * damp;
      fol.vy = (fol.vy + (aim.y - fol.y) * 60 * dt) * damp;
      fol.x += fol.vx * dt;
      fol.y += fol.vy * dt;
      src = { x: rest.x + fol.x, y: rest.y + fol.y, d: 18 * rest.k };
      op = clamp((now - start) / 600);
    } else {
      src = from3d() ?? src;
      op = clamp((p - 0.5) / 0.06); // the 3D pearl fades out over the same range
    }

    // descent 0.72-0.9 and swell 0.9-0.92, both speed-limited; the burst once it has arrived
    const goal = clamp((p - 0.72) / 0.18);
    if (d === 0 && goal > 0) measure();
    d = towards(d, goal, SPEED * dt);
    if (d <= 0) from = src;
    const swGoal = d >= 0.999 ? clamp((p - 0.9) / 0.02) : 0;
    sw = towards(sw, swGoal, 4 * dt);
    if (sw >= 0.999 && burstAt < 0) {
      html.dataset.burst = "";
      burstAt = now;
    } else if (swGoal < 1 && burstAt >= 0) {
      delete html.dataset.burst; // reverse: the portrait closes back into the point, the pearl re-forms
      burstAt = -1;
    }

    // a soft S: cubic Bezier with handles bowed 15% of the distance to opposite sides
    const e = easeIO(d);
    const [dx, dy] = [to.x - from.x, to.y - from.y];
    const x = bez(from.x, from.x + dx / 3 - 0.15 * dy, from.x + (2 * dx) / 3 + 0.15 * dy, to.x, e);
    const y = bez(from.y, from.y + dy / 3 + 0.15 * dx, from.y + (2 * dy) / 3 - 0.15 * dx, to.y, e);
    pearl.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${((from.d / BASE) * (1 + 0.45 * sw)).toFixed(3)})`;
    pearl.style.opacity = op.toFixed(3);
    pearl.style.setProperty("--g", (1 + 0.25 * e).toFixed(3)); // the glow grows on the way down
  }

  measure();
  addEventListener("resize", measure);
  raf = requestAnimationFrame(frame);
  return {
    progress: (v: number) => (p = v),
    /** the burst has played through (the portrait is formed) */
    settled: () => burstAt >= 0 && performance.now() - burstAt > 1100,
    stop: () => {
      cancelAnimationFrame(raf);
      removeEventListener("resize", measure);
      pointer?.stop();
      root.remove();
      box?.style.removeProperty("--px");
      box?.style.removeProperty("--py");
      delete html.dataset.burst;
    },
  };
}
