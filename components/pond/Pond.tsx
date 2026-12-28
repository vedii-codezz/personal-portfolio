"use client";

import { useEffect, useRef } from "react";
import type { Copy } from "./host";

const DOWNLOAD = 12000; // ms for the host's chunk

/** The 3D scene behind the page (docs/Motion.md). The page is complete without it. */
export function Pond(copy: Copy) {
  const box = useRef<HTMLDivElement>(null);
  const words = useRef(copy); // server content: it never changes

  useEffect(() => {
    const html = document.documentElement;
    if (!html.dataset.pond) return;
    let canvas: HTMLCanvasElement | undefined, stop: (() => void) | undefined, gone = false, tries = 0;
    const clear = () => {
      stop?.();
      canvas?.remove();
      stop = undefined;
    };
    /** A canvas can hand over its drawing only once, so every try (and React's second mount in development) gets its own. */
    function start(skip: boolean) {
      clear();
      canvas = document.createElement("canvas");
      box.current!.append(canvas);
      const mine = canvas, attempt = ++tries;
      let timer = 0;
      const again = (seen: boolean) => {
        if (gone || attempt !== tries) return true;
        if (attempt > 1) return false;
        setTimeout(() => !gone && start(seen)); // after this one has stopped
        return true;
      };
      const late = new Promise<never>((_, no) => (timer = window.setTimeout(() => no(new Error("stalled: downloading the 3D")), DOWNLOAD)));
      Promise.race([import("./host"), late])
        .then(({ mountPond }) => {
          if (!gone && attempt === tries) stop = mountPond(mine, words.current, skip, again);
        })
        .catch((e) => {
          html.dataset.pondError = String(e);
          console.warn(`pond: ${e}`);
          if (!again(false)) html.dataset.pond = "off";
        })
        .finally(() => clearTimeout(timer));
    }
    start(false);
    return () => {
      gone = true;
      clear();
    };
  }, []);

  return <div ref={box} aria-hidden="true" className="pond-canvas" />;
}
