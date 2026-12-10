"use client";

import { useEffect } from "react";

type Pt = { x: number; y: number; d?: number };
/** The loading pearl's screen centre and core diameter; set by Preloader while the loading page lives. */
export const handoff: { at?: () => Pt | undefined } = {};

// y: document y (a sticky hero: its stuck y); e: scroll where it unsticks; pin: viewport share it stays at
type Anchor = { el: HTMLElement; sec: HTMLElement; x: number; y: number; e: number; pin: number; top: number; bot: number; ok: boolean };

const HOP_MS = 1100;
const N = 7; // trail dots
const clamp = (x: number) => Math.min(1, Math.max(0, x));
const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);

/** The site pearl (docs/Motion.md, "Site pearl"). Built after hydration, so without JS it never exists. */
export function SitePearl() {
  useEffect(startPearl, []);
  return null;
}

function startPearl() {
  const html = document.documentElement;
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = !still && matchMedia("(hover: hover) and (pointer: fine)").matches;
  const root = document.createElement("div");
  root.className = "site-pearl";
  root.setAttribute("aria-hidden", "true");
  root.innerHTML = "<i></i>".repeat(N) + "<b><i></i><i></i></b>";
  document.body.append(root);
  const dots = [...root.children].slice(0, N) as HTMLElement[];
  const pearl = root.lastElementChild as HTMLElement;
  const glow = pearl.firstElementChild as HTMLElement;
  const anchors: Anchor[] = [...document.querySelectorAll<HTMLElement>("[data-pearl-anchor]")].map((el) => ({
    el,
    sec: el.closest("section")!,
    pin: parseFloat(el.dataset.pearlAnchor!) || 0,
    ...{ x: 0, y: 0, e: 0, top: 0, bot: 0, ok: false },
  }));

  let [sy, vh, E, size, R] = [scrollY, innerHeight, 0, 22, 60];
  let hand: Pt | undefined;
  let active: Anchor | undefined; // the section on the 50% line
  let cur: Anchor | "hand" | undefined; // where the pearl is heading
  let [x, y, s, op] = [0, 0, 1, 0];
  let from = { x, y, s };
  let hopAt = -1;
  let jump = false; // invisible, or reduced motion: fade out, move, fade in
  const lean = { x: 0, y: 0, vx: 0, vy: 0 };
  const ptr = { x: 0, y: 0, on: false };
  let near = 0;
  let trailK = 0;
  const trail: Pt[] = [];
  let [raf, prev, idle] = [0, -1, 0];
  const kick = () => (raf ||= requestAnimationFrame(frame));

  // The only layout reads: on resize, intro state changes and section changes.
  function measure() {
    const wrap = document.querySelector<HTMLElement>(".intro-wrap");
    const stage = document.querySelector<HTMLElement>(".intro-stage");
    E = wrap && stage ? wrap.offsetHeight - stage.offsetHeight : 0;
    [sy, vh] = [scrollY, innerHeight];
    const wide = matchMedia("(min-width: 48rem)").matches;
    [size, R] = wide ? [22, 60] : [16, 36];
    for (const a of anchors) {
      const r = a.el.getBoundingClientRect();
      const b = a.sec.getBoundingClientRect();
      a.ok = a.el.getClientRects().length > 0; // display: none where it would collide: no pearl there
      a.e = a.el.closest(".intro-stage") ? E : 0;
      [a.x, a.y, a.top, a.bot] = [r.left, r.top + Math.max(0, sy - a.e), b.top + sy, b.bottom + sy];
    }
    hand = handoff.at?.();
    kick();
  }

  function frame(now: number) {
    raf = 0;
    const dt = prev < 0 ? 1 / 60 : Math.min(0.05, (now - prev) / 1000);
    prev = now;
    const intro = html.dataset.intro ?? "";
    const p = E ? clamp(sy / E) : 1;
    let key: typeof cur;
    let [gx, gy, gs, go] = [x, y, 1, 1];
    if (["play", "still", "burst"].includes(intro)) go = 0;
    else if (hand && p < 0.95) {
      // the landing stage: on the loading pearl, fading in as it fades out
      [key, gx, gy, gs, go] = ["hand", hand.x, hand.y, (hand.d || size) / size, clamp((p - 0.67) / 0.28)];
    } else if (active) key = active;
    if (key !== cur) {
      cur = key;
      if (key !== "hand") measure();
      if (op < 0.02 || still) jump = true;
      else [from, hopAt] = [{ x, y, s }, now];
    }
    if (key && key !== "hand") {
      const a = key;
      gx = a.x;
      gy = a.y - Math.max(0, sy - a.e);
      if (a.pin) {
        // a long section: stay at the pin height, drift up to 40px with the section's progress, leave with its end
        const q = clamp((sy + vh / 2 - a.top) / (a.bot - a.top));
        gy = Math.min(Math.max(gy, a.pin * vh + (still ? 0 : 40 * (q - 0.5))), a.bot - sy - 24);
      }
      go = a.ok ? 1 : 0;
    }

    if (jump) {
      go = 0;
      if (op < 0.02) [jump, x, y, s] = [false, gx, gy, gs];
    } else if (hopAt >= 0) {
      // spiral: the straight line plus a turning offset that widens, then tightens (y squashed to an ellipse)
      const t = clamp((now - hopAt) / HOP_MS);
      const e = easeIO(t);
      const r = R * Math.sin(Math.PI * e);
      x = from.x + (gx - from.x) * e + r * Math.cos(3 * Math.PI * e);
      y = from.y + (gy - from.y) * e + 0.6 * r * Math.sin(3 * Math.PI * e);
      s = from.s + (gs - from.s) * e;
      if (t === 1) hopAt = -1;
    } else [x, y, s] = [gx, gy, gs];
    op += (go - op) * (1 - Math.exp(-10 * dt));

    // lean toward the pointer (40% of the way, at most 70px), damped spring; glow brighter near it
    let [tx, ty] = [0, 0];
    if (ptr.on && op > 0.5) {
      [tx, ty] = [(ptr.x - x) * 0.4, (ptr.y - y) * 0.4];
      const k = Math.min(1, 70 / Math.hypot(tx, ty));
      [tx, ty] = [tx * k, ty * k];
    }
    const damp = Math.max(0, 1 - 11 * dt);
    lean.vx = (lean.vx + (tx - lean.x) * 60 * dt) * damp;
    lean.vy = (lean.vy + (ty - lean.y) * 60 * dt) * damp;
    lean.x += lean.vx * dt;
    lean.y += lean.vy * dt;
    const px = x + lean.x;
    const py = y + lean.y;
    const nearTo = ptr.on ? 1 - clamp((Math.hypot(ptr.x - px, ptr.y - py) - 30) / 170) : 0;
    near += (nearTo - near) * (1 - Math.exp(-6 * dt));

    pearl.style.transform = `translate3d(${px.toFixed(1)}px,${py.toFixed(1)}px,0) scale(${s.toFixed(3)})`;
    pearl.style.opacity = op.toFixed(3);
    glow.style.opacity = (0.7 + 0.3 * near).toFixed(3);

    // trail: the pearl's last positions, only while it hops, then it fades into the pearl
    trailK = hopAt >= 0 && !still ? 1 : trailK * Math.exp(-10 * dt);
    if (trailK > 0.005) {
      trail.unshift({ x: px, y: py });
      trail.length = Math.min(trail.length, 2 * N + 1);
      dots.forEach((d, i) => {
        const q = trail[Math.min(trail.length - 1, 2 * i + 2)];
        const f = 1 - i / N;
        d.style.transform = `translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0) scale(${(0.5 + 0.5 * f).toFixed(2)})`;
        d.style.opacity = (trailK * op * 0.7 * f).toFixed(3);
      });
    } else if (trail.length) {
      trail.length = 0;
      dots.forEach((d) => (d.style.opacity = "0"));
    }

    const moving = Math.abs(lean.x) + Math.abs(lean.y) + Math.abs(lean.vx) + Math.abs(lean.vy) > 0.05;
    if (hopAt >= 0 || jump || ptr.on || moving || trailK > 0.005 || Math.abs(go - op) > 0.002 || Math.abs(nearTo - near) > 0.01) kick();
    else prev = -1;
  }

  const onScroll = () => {
    sy = scrollY;
    kick();
  };
  const off = () => {
    ptr.on = false;
    kick();
  };
  const onMove = (e: PointerEvent) => {
    if (e.pointerType === "touch") return;
    [ptr.x, ptr.y, ptr.on] = [e.clientX, e.clientY, true];
    window.clearTimeout(idle);
    idle = window.setTimeout(off, 2000);
    kick();
  };
  const onVisible = () => {
    cancelAnimationFrame(raf);
    [raf, prev] = [0, -1];
    if (!document.hidden) kick();
  };
  const io = new IntersectionObserver(
    (entries) => {
      for (const en of entries) if (en.isIntersecting) active = anchors.find((a) => a.sec === en.target);
      measure();
    },
    { rootMargin: "-50% 0px -50% 0px" },
  );
  anchors.forEach((a) => io.observe(a.sec));
  const ro = new ResizeObserver(measure); // first call measures; body height changes as content settles
  ro.observe(document.body);
  const mo = new MutationObserver(measure);
  mo.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
  const on: [EventTarget, string, EventListener][] = [
    [window, "scroll", onScroll],
    [window, "resize", measure],
    [document, "visibilitychange", onVisible],
  ];
  if (fine) on.push([window, "pointermove", onMove as EventListener], [html, "mouseleave", off], [window, "blur", off]);
  on.forEach(([t, type, fn]) => t.addEventListener(type, fn, { passive: true }));

  return () => {
    on.forEach(([t, type, fn]) => t.removeEventListener(type, fn));
    io.disconnect();
    ro.disconnect();
    mo.disconnect();
    cancelAnimationFrame(raf);
    window.clearTimeout(idle);
    root.remove();
  };
}
