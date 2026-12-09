"use client";

import { useEffect, useRef } from "react";
import { LOTUS } from "@/components/illustrations/lotus";

// Decorative slot beside the hero name. Server HTML is the static SVG lotus (no JS, reduced
// motion, low-power, no WebGL all keep it). When allowed, lotus-host.ts loads at idle and starts
// three.js in a worker (lotus.worker.ts); its canvas cross-fades in over the SVG (CSS: [data-lotus="3d"]).
export function HeroLotus() {
  const slot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      (nav.hardwareConcurrency ?? 4) < 4 ||
      nav.connection?.saveData
    )
      return;

    let cancelled = false;
    let dispose: (() => void) | undefined;
    const load = () =>
      import("./lotus-host")
        .then(({ mountLotus }) => {
          if (!cancelled && slot.current) dispose = mountLotus(slot.current);
        })
        .catch(() => {}); // chunk failed to load: the SVG stays
    // shortcut: Safari has no requestIdleCallback, so it waits a fixed 300ms instead.
    const hasIdle = "requestIdleCallback" in window;
    const idle = hasIdle ? requestIdleCallback(load, { timeout: 2000 }) : window.setTimeout(load, 300);

    return () => {
      cancelled = true;
      if (hasIdle) cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      dispose?.();
    };
  }, []);

  return (
    <div
      ref={slot}
      aria-hidden="true"
      className="hero-lotus pointer-events-none absolute top-[0.1em] right-0 size-[1.6em] opacity-85 md:size-[1.8em] md:opacity-100"
    >
      <svg viewBox="0 0 120 96" className="absolute inset-0 m-auto w-full" focusable="false">
        <path d={LOTUS} className="fill-powder-rose opacity-30" />
        <path
          d={LOTUS}
          className="stroke-petal-dust"
          fill="none"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}
