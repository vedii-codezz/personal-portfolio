"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The loading page. CSS runs its timeline (app/globals.css, "Loading page"), keyed on html[data-intro]
// (states: components/motion/intro-script.ts). This component handles input, Skip, closing, focus,
// and lazy-loads the 3D lotus (components/three) over the SVG lotus passed in as children.
export function Preloader({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const prompt = useRef<HTMLButtonElement>(null);
  const actions = useRef({ go: () => {}, skip: () => {} });

  useEffect(() => {
    const html = document.documentElement;
    const start = html.dataset.intro;
    if (start !== "play" && start !== "still") return;

    // The page under the overlay can't be tabbed into until it closes.
    const page = [...document.body.children].filter((el) => el !== overlay.current) as HTMLElement[];
    page.forEach((el) => (el.inert = true));

    let host: { burst(): void; dispose(): void } | undefined;
    const promptIn = prompt.current
      ?.getAnimations()
      .find((a) => (a as CSSAnimation).animationName === "prompt-in");
    // play: input counts only once the prompt appears (also if that happened before hydration)
    let enabled = start === "still" || Number(promptIn?.currentTime ?? 0) >= Number(promptIn?.effect?.getTiming().delay ?? 0);

    const go = () => {
      if (!enabled) return;
      enabled = false;
      html.dataset.intro = start === "still" ? "fade" : "burst"; // unlocks scroll (CSS)
      host?.burst();
    };
    actions.current = {
      go,
      skip: () => {
        enabled = false;
        html.dataset.intro = "skip";
      },
    };

    let touchY = 0;
    const onWheel = (e: WheelEvent) => e.deltaY && go();
    const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => Math.abs(e.touches[0].clientY - touchY) > 12 && go();
    const onKey = (e: KeyboardEvent) => {
      // Space on a focused button is that button's own click (prompt or Skip).
      if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !(e.target instanceof HTMLButtonElement))) {
        e.preventDefault();
        go();
      }
    };
    const onStart = (e: AnimationEvent) => e.animationName === "prompt-in" && (enabled = true);
    const onEnd = (e: AnimationEvent) => {
      if (e.animationName === "preloader-out") {
        page.forEach((el) => (el.inert = false));
        document.getElementById("hero-title")?.focus({ preventScroll: true });
        host?.dispose();
        host = undefined;
        if (html.dataset.intro === "fade") html.dataset.intro = "done"; // no hero intro to wait for
      } else if (e.animationName.startsWith("intro-portrait")) html.dataset.intro = "done";
    };
    const listeners = [
      ["wheel", onWheel],
      ["touchstart", onTouchStart],
      ["touchmove", onTouchMove],
      ["keydown", onKey],
      ["animationstart", onStart],
      ["animationend", onEnd],
    ] as const;
    listeners.forEach(([type, fn]) => window.addEventListener(type, fn as EventListener, { passive: type !== "keydown" }));

    // 3D only for the animated path, and not on low-power or Save-Data devices.
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    let cancelled = false;
    const load = () =>
      import("@/components/three/lotus-host")
        .then(({ mountLotus }) => {
          if (!cancelled && html.dataset.intro === "play" && stage.current)
            host = mountLotus(stage.current, () => Number(promptIn?.currentTime ?? 0));
        })
        .catch(() => {}); // chunk failed: the SVG lotus plays on
    const want = start === "play" && (nav.hardwareConcurrency ?? 4) >= 4 && !nav.connection?.saveData;
    // shortcut: Safari has no requestIdleCallback, so it waits a fixed 300ms instead.
    const hasIdle = "requestIdleCallback" in window;
    const idle = !want ? 0 : hasIdle ? requestIdleCallback(load, { timeout: 1500 }) : window.setTimeout(load, 300);

    return () => {
      cancelled = true;
      if (hasIdle) cancelIdleCallback(idle);
      else window.clearTimeout(idle);
      listeners.forEach(([type, fn]) => window.removeEventListener(type, fn as EventListener));
      page.forEach((el) => (el.inert = false));
      host?.dispose();
    };
  }, []);

  return (
    <div ref={overlay} className="preloader fixed inset-0 z-50 touch-none overscroll-none bg-ivory-bloom">
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <div ref={stage} className="loader-stage relative size-[min(78vw,56svh,34rem)]">
          <div className="loader-shadow absolute inset-x-[12%] bottom-[22%] h-[12%] rounded-[50%]" />
          {children}
        </div>
      </div>
      <button
        ref={prompt}
        type="button"
        onClick={() => actions.current.go()}
        className="loader-prompt absolute inset-x-0 bottom-[10svh] mx-auto flex min-h-11 w-fit flex-col items-center px-4 font-heading text-[1.5rem] text-amaranth italic"
      >
        Scroll To Load More
        <svg viewBox="0 0 16 10" className="loader-chevron mt-1 w-4" aria-hidden="true" focusable="false">
          <path d="M1 1l7 7 7-7" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        className="preloader-skip absolute right-6 bottom-6 min-h-11 px-3 text-meta text-cacao-bark underline underline-offset-4 md:right-12 md:bottom-10"
        onClick={() => actions.current.skip()}
      >
        Skip
      </button>
    </div>
  );
}
