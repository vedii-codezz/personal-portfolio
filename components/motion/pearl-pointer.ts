// Pointer state for the interactive pearl (docs/Motion.md, "Interactive pearl"). Only records state and
// calls `changed()`; the caller coalesces to one update per animation frame. All listeners are passive:
// touch is tracked but never blocks scrolling.
export type PearlPointer = { x: number; y: number; active: boolean; hold: boolean }; // client px

const IDLE_MS = 2000; // no movement: the pearl glides home
const HOLD_MS = 180; // held this long without scrolling: a hold (a tap stays a tap)

export function trackPearlPointer(changed: () => void) {
  const s: PearlPointer = { x: 0, y: 0, active: false, hold: false };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return { s, stop: () => {} };
  const html = document.documentElement;
  // from the burst on, while the landing stage shows (it can be scrolled back to after "done"); past the
  // stage it goes quiet, so moving over the rest of the page sends nothing. The worker/SVG fade it in the last third.
  const live = () => ["burst", "reveal", "done"].includes(html.dataset.intro ?? "") && (parseFloat(html.style.getPropertyValue("--reveal")) || 0) < 1;
  let idle = 0;
  let holding = 0;
  let downX = 0;
  let downY = 0;

  const home = () => {
    window.clearTimeout(holding);
    if (!s.active && !s.hold) return;
    s.active = s.hold = false;
    changed();
  };
  const at = (x: number, y: number) => {
    if (!live()) return home();
    s.x = x;
    s.y = y;
    s.active = true;
    window.clearTimeout(idle);
    const rest = () => (s.hold ? (idle = window.setTimeout(rest, IDLE_MS)) : home());
    idle = window.setTimeout(rest, IDLE_MS);
    changed();
  };
  const press = (x: number, y: number) => {
    if (!live()) return;
    [downX, downY] = [x, y];
    at(x, y);
    window.clearTimeout(holding);
    holding = window.setTimeout(() => {
      s.hold = true;
      changed();
    }, HOLD_MS);
  };
  const release = () => {
    window.clearTimeout(holding);
    if (!s.hold) return;
    s.hold = false;
    changed();
  };

  const onMove = (e: PointerEvent) => e.pointerType !== "touch" && at(e.clientX, e.clientY);
  const onDown = (e: PointerEvent) => e.pointerType !== "touch" && press(e.clientX, e.clientY);
  const onUp = (e: PointerEvent) => e.pointerType !== "touch" && release();
  const onTouchStart = (e: TouchEvent) => press(e.touches[0].clientX, e.touches[0].clientY);
  const onTouchMove = (e: TouchEvent) => {
    const t = e.touches[0];
    if (Math.hypot(t.clientX - downX, t.clientY - downY) > 10) window.clearTimeout(holding); // a drag scrolls, not a hold
    at(t.clientX, t.clientY);
  };
  const onTouchEnd = (e: TouchEvent) => e.touches.length === 0 && home();

  const on: [EventTarget, string, EventListener][] = [
    [window, "pointermove", onMove as EventListener],
    [window, "pointerdown", onDown as EventListener],
    [window, "pointerup", onUp as EventListener],
    [window, "touchstart", onTouchStart as EventListener],
    [window, "touchmove", onTouchMove as EventListener],
    [window, "touchend", onTouchEnd as EventListener],
    [window, "touchcancel", onTouchEnd as EventListener],
    [html, "mouseleave", home],
    [window, "blur", home],
  ];
  on.forEach(([t, type, fn]) => t.addEventListener(type, fn, { passive: true }));
  return {
    s,
    stop: () => {
      on.forEach(([t, type, fn]) => t.removeEventListener(type, fn));
      window.clearTimeout(idle);
      window.clearTimeout(holding);
    },
  };
}
