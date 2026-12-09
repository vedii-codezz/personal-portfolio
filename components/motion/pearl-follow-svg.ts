// SVG fallback of the interactive pearl (docs/Motion.md): the pearl circle (in .lotus-pearl-follow, at
// the SVG's origin) follows the pointer with the same damped spring as the 3D one, on one main-thread rAF
// that runs only while the pointer is active or the pearl is still moving. Transform only; the petals
// orbit as before. Same timing: fades out 0.6 to 0.67 of the stage, exactly home by 0.8.
import { trackPearlPointer } from "./pearl-pointer";

const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export function followPearlSvg() {
  const html = document.documentElement;
  let raf = 0;
  let prev = -1;
  let [x, y, vx, vy] = [0, 0, 0, 0]; // offset in SVG user units
  const pointer = trackPearlPointer(() => (raf ||= requestAnimationFrame(step)));

  function step(now: number) {
    raf = 0;
    const g = document.querySelector<SVGGElement>(".lotus-pearl-follow");
    const m = g?.ownerSVGElement?.getScreenCTM();
    if (!g || !m || html.dataset.lotus !== "svg") return;
    const dt = prev < 0 ? 1 / 60 : Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const p = parseFloat(html.style.getPropertyValue("--reveal")) || 0;
    const { s } = pointer;
    let [tx, ty] = [0, 0];
    if (s.active && p < 0.67) {
      // pointer offset from the pearl's rest point (the SVG origin), clamped to 35% of the shorter side
      let [dx, dy] = [s.x - m.e, s.y - m.f];
      const k = Math.min(1, (0.35 * Math.min(innerWidth, innerHeight)) / Math.max(1e-6, Math.hypot(dx, dy)));
      [dx, dy] = [dx * k, dy * k];
      const live = 1 - smooth(0.6, 0.67, p);
      [tx, ty] = [(dx / m.a) * live, (dy / m.d) * live];
    }
    vx = (vx + (tx - x) * 60 * dt) * Math.max(0, 1 - 11 * dt);
    vy = (vy + (ty - y) * 60 * dt) * Math.max(0, 1 - 11 * dt);
    x += vx * dt;
    y += vy * dt;
    const home = 1 - smooth(0.67, 0.8, p);
    g.style.transform = `translate(${(x * home).toFixed(2)}px, ${(y * home).toFixed(2)}px)`;
    if (s.active || Math.abs(x) + Math.abs(y) + Math.abs(vx) + Math.abs(vy) > 0.05) raf = requestAnimationFrame(step);
    else prev = -1;
  }

  return () => {
    cancelAnimationFrame(raf);
    pointer.stop();
  };
}
