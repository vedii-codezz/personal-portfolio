"use client";

import { useEffect, useRef } from "react";
import type { mountPond } from "./host";

/** The 3D scene behind the page (docs/Motion.md). The page is complete without it. */
export function Pond(copy: Parameters<typeof mountPond>[1]) {
  const box = useRef<HTMLDivElement>(null);
  const words = useRef(copy); // server content: it never changes

  useEffect(() => {
    if (!document.documentElement.dataset.pond) return;
    // A canvas can hand over its drawing only once, so every mount (also React's second one in development) gets its own.
    const canvas = document.createElement("canvas");
    box.current!.append(canvas);
    let stop: (() => void) | undefined, gone = false;
    import("./host").then(({ mountPond }) => {
      if (!gone) stop = mountPond(canvas, words.current);
    }, () => (document.documentElement.dataset.pond = "off"));
    return () => {
      gone = true;
      stop?.();
      canvas.remove();
    };
  }, []);

  return <div ref={box} aria-hidden="true" className="pond-canvas" />;
}
