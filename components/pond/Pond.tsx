"use client";

import { useEffect, useRef } from "react";
import { mountPond, type Copy } from "./host";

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
      const attempt = ++tries;
      const again = (seen: boolean) => {
        if (gone || attempt !== tries) return true;
        if (attempt > 1) return false;
        setTimeout(() => !gone && start(seen)); // after this one has stopped
        return true;
      };
      try {
        stop = mountPond(canvas, words.current, skip, again);
      } catch (e) {
        html.dataset.pondError = String(e);
        console.warn(`pond: ${e}`);
        if (!again(false)) html.dataset.pond = "off";
      }
    }
    start(false);
    return () => {
      gone = true;
      clear();
    };
  }, []);

  return <div ref={box} aria-hidden="true" className="pond-canvas" />;
}
