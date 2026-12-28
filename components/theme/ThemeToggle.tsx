"use client";

import { useEffect, useSyncExternalStore } from "react";

const html = () => document.documentElement;
const subscribe = (cb: () => void) => {
  const mo = new MutationObserver(cb);
  mo.observe(html(), { attributes: true, attributeFilter: ["data-theme"] });
  return () => mo.disconnect();
};
const stored = () => {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
};

function apply(theme: "light" | "dark") {
  const root = html();
  root.dataset.theme = theme;
  const bg = getComputedStyle(root).backgroundColor;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => (m.content = bg));
}

const DURATION = 1000;
const ease = (t: number) => (t <= 0 ? 0 : t >= 1 ? 1 : t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Keyframes for the three bloom mask layers (inner ring, outer ring 120ms later, gap-filling circle) and the
 *  ripple ring just ahead of the petal tips, all centred on (x, y); d = distance to the farthest corner. */
function frames(x: number, y: number, d: number) {
  const box = (s: number) => [`${s}px ${s}px`, `${x - s / 2}px ${y - s / 2}px`];
  const bloom: Keyframe[] = [];
  const ring: Keyframe[] = [];
  for (let i = 0; i <= 30; i++) {
    const t = i / 30;
    const a = 2.4 * d * ease(t / 0.8);
    const b = 2.4 * d * ease((t - 0.12) / 0.8);
    const layers = [a, b, 2.2 * d * ease((t - 0.3) / 0.7)].map(box);
    bloom.push({ offset: t, maskSize: layers.map((l) => l[0]).join(), maskPosition: layers.map((l) => l[1]).join() });
    // petal tips reach 39.4% (inner ring) and 49.4% (outer ring) of their layer's size (--bloom-mask)
    const [maskSize, maskPosition] = box(2 * Math.max(0.394 * a, 0.494 * b) + 24);
    ring.push({ offset: t, maskSize, maskPosition, opacity: Math.min(t / 0.08, Math.max(0, (0.9 - t) / 0.5)) });
  }
  return { bloom, ring };
}

let busy = false;

/** Lotus bloom from the toggle's centre (docs/Motion.md). swap() is idempotent; the caller runs it again at the end. */
async function bloom(button: HTMLElement, swap: () => void) {
  const root = html();
  const r = button.getBoundingClientRect();
  const x = r.left + r.width / 2;
  const y = r.top + r.height / 2;
  const f = frames(x, y, Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)));
  const ripple = document.createElement("div");
  ripple.className = "theme-ripple";
  ripple.style.background = getComputedStyle(root).getPropertyValue("--ripple"); // the ring for the theme being covered
  const timing = { duration: DURATION, fill: "both" as const };
  busy = true;
  root.dataset.themeSwitching = "";
  try {
    // shortcut: Firefox (to 2026-12) draws ::view-transition-new unmasked and unclipped, so it takes the veil;
    // drop the check once it renders masks on view-transition pseudos.
    if (document.startViewTransition && !/Firefox\//.test(navigator.userAgent)) {
      const vt = document.startViewTransition(async () => {
        swap();
        document.body.append(ripple);
        // the pond redraws itself in the new theme (components/pond/host.ts): bloom onto that, but never wait long
        const until = performance.now() + 700;
        do await new Promise((r) => setTimeout(r, 16));
        while (root.dataset.pond === "wait" && performance.now() < until);
      });
      await vt.ready;
      root.animate(f.bloom, { ...timing, pseudoElement: "::view-transition-new(root)" });
      root.animate(f.ring, { ...timing, pseudoElement: "::view-transition-new(theme-ripple)" });
      await vt.finished;
    } else {
      // fallback: a veil in the new background blooms open from the toggle, then the theme swaps under it
      const prev = root.dataset.theme;
      root.dataset.theme = prev === "dark" ? "light" : "dark";
      const veil = document.createElement("div");
      veil.className = "theme-veil";
      veil.style.background = getComputedStyle(root).backgroundColor;
      root.dataset.theme = prev;
      ripple.style.mask = "var(--ripple-mask) no-repeat";
      document.body.append(veil, ripple);
      try {
        await Promise.all([veil.animate(f.bloom, timing).finished, ripple.animate(f.ring, timing).finished]);
      } finally {
        swap();
        veil.remove();
      }
    }
  } finally {
    ripple.remove();
    delete root.dataset.themeSwitching;
    busy = false;
  }
}

/** Sun/moon button in the nav. Default follows the system (set before paint by theme-script.ts). */
export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, () => html().dataset.theme === "dark", () => false);

  // Without a stored choice, keep following the system setting.
  useEffect(() => {
    const mq = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => !stored() && apply(mq.matches ? "dark" : "light");
    mq.addEventListener("change", follow);
    return () => mq.removeEventListener("change", follow);
  }, []);

  const toggle = ({ currentTarget }: { currentTarget: HTMLButtonElement }) => {
    if (busy) return;
    const next = html().dataset.theme === "dark" ? "light" : "dark";
    let swapped = false;
    const swap = () => {
      if (swapped) return;
      swapped = true;
      apply(next);
      try {
        localStorage.setItem("theme", next);
      } catch {}
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return swap();
    // never half-themed: if anything fails before the swap, it happens instantly here
    bloom(currentTarget, swap).catch(() => {}).finally(swap);
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Dark theme"
      aria-pressed={dark}
      className="theme-toggle inline-flex min-h-12 min-w-11 items-center justify-center text-fg"
    >
      {/* which icon shows is CSS (html[data-theme]), so the first paint is right before hydration */}
      <svg viewBox="0 0 24 24" className="theme-icon-moon size-5" aria-hidden="true" focusable="false">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" />
      </svg>
      <svg viewBox="0 0 24 24" className="theme-icon-sun size-5" aria-hidden="true" focusable="false">
        <g fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
        </g>
      </svg>
    </button>
  );
}
