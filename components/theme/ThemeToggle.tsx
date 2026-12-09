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
  // 200ms colour ease on background and text (app/globals.css); instant under reduced motion
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
    root.dataset.themeSwitching = "";
    window.setTimeout(() => delete root.dataset.themeSwitching, 250);
  }
  root.dataset.theme = theme;
  const bg = getComputedStyle(root).backgroundColor;
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => (m.content = bg));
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

  const toggle = () => {
    const next = html().dataset.theme === "dark" ? "light" : "dark";
    apply(next);
    try {
      localStorage.setItem("theme", next);
    } catch {}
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
