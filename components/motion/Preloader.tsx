"use client";

import { useScroll } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { startPearlBurst } from "./pearl-burst";

type Pt = { x: number; y: number; d: number };
type Host = { burst(): void; progress(p: number): void; run(on: boolean): void; pearl(): Pt | undefined; dispose(): void };

const BURST_MS = 1200; // the burst (1s + inner-layer stagger): input is locked for this only
const READY_TIMEOUT_MS = 3500; // 3D not ready by then: the SVG lotus plays instead
const HOLD_MS = 400; // the reveal's end holds until scrolling has been still this long

// The loading page (docs/Motion.md). CSS runs the visuals from html[data-intro] and html[data-lotus]
// (states: components/motion/intro-script.ts). This component loads the 3D lotus, handles input,
// locks it through the burst, writes the landing stage's scroll progress (--reveal, and the orbit's
// progress in the worker), runs step 4 (pearl-burst.ts: the pearl descends to the portrait and bursts it
// into view), holds the stage's end until that has played, then removes all of it ("done").
export function Preloader({ children }: { children: ReactNode }) {
  const overlay = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const actions = useRef({ go: () => {}, skip: () => {} });
  const { scrollY } = useScroll();

  useEffect(() => {
    const html = document.documentElement;
    const start = html.dataset.intro;
    if (start !== "play" && start !== "still") return;
    scrollTo(0, 0);
    const state = () => html.dataset.intro;
    const locked = () => state() === "play" || state() === "still" || state() === "burst";

    // The page under the overlay can't be tabbed into until the reveal.
    const page = [...document.body.children].filter((el) => el !== overlay.current) as HTMLElement[];
    page.forEach((el) => (el.inert = true));
    const wrap = document.querySelector<HTMLElement>(".intro-wrap");
    const stageEl = document.querySelector<HTMLElement>(".intro-stage");
    const revealEnd = () => (wrap && stageEl ? wrap.offsetHeight - stageEl.offsetHeight : innerHeight * 1.5);

    // 3D lotus: load at once (the ring is showing); SVG if it fails or isn't ready in time.
    let host: Host | undefined;
    let cancelled = false;
    let pearl: ReturnType<typeof startPearlBurst> | undefined; // step 4, from the burst until "done"
    const toSvg = () => {
      if (html.dataset.lotus === "wait") html.dataset.lotus = "svg";
      if (html.dataset.lotus !== "3d") {
        host?.dispose();
        host = undefined;
      }
    };
    if (html.dataset.lotus === "svg") toSvg();
    const timeout = window.setTimeout(toSvg, READY_TIMEOUT_MS);
    if (html.dataset.lotus === "wait")
      import("@/components/three/lotus-host")
        .then(({ mountLotus }) => {
          if (cancelled || !stage.current) return;
          host = mountLotus(stage.current, {
            ready: () => {
              window.clearTimeout(timeout);
              if (html.dataset.lotus === "wait" && state() === "play") html.dataset.lotus = "3d";
              else toSvg(); // too late: the SVG is already playing
            },
            fail: toSvg,
          });
        })
        .catch(toSvg);

    // Input: counts once the prompt appears, at 2.5s when the bloom is done (at once under reduced motion).
    let enabled = start === "still";
    let timer = 0;
    const reveal = () => {
      html.dataset.intro = "reveal";
      page.forEach((el) => (el.inert = false));
      document.getElementById("hero-title")?.focus({ preventScroll: true });
    };
    const go = () => {
      if (!enabled) return;
      enabled = false;
      if (start === "still") return reveal(); // no burst or orbit
      html.dataset.intro = "burst";
      host?.burst();
      if (overlay.current) pearl = startPearlBurst(overlay.current, () => host?.pearl());
      timer = window.setTimeout(reveal, BURST_MS);
    };
    const skip = () => {
      enabled = false;
      window.clearTimeout(timer);
      page.forEach((el) => (el.inert = false));
      const end = revealEnd();
      finish();
      scrollTo({ top: end, behavior: "instant" });
      document.getElementById("hero-title")?.focus({ preventScroll: true });
    };
    actions.current = { go, skip };

    // While locked (until the burst ends), wheel and touch scrolling and their momentum are swallowed.
    let touchY = 0;
    const onWheel = (e: WheelEvent) => {
      hold();
      if (!locked()) return;
      e.preventDefault();
      if (e.deltaY) go();
    };
    const onTouchStart = (e: TouchEvent) => (touchY = e.touches[0].clientY);
    const onTouchMove = (e: TouchEvent) => {
      hold();
      if (!locked()) return;
      e.preventDefault();
      if (Math.abs(e.touches[0].clientY - touchY) > 12) go();
    };
    const onKey = (e: KeyboardEvent) => {
      hold();
      if (!locked()) return;
      // Space on a focused button is that button's own click (prompt or Skip).
      if (e.key === "ArrowDown" || e.key === "PageDown" || (e.key === " " && !(e.target instanceof HTMLButtonElement))) {
        e.preventDefault();
        go();
      }
    };
    const onStart = (e: AnimationEvent) => e.animationName === "prompt-in" && (enabled = true);
    // A header link means the visitor chose where to go: end the reveal's hold.
    const onClick = (e: MouseEvent) => state() === "reveal" && (e.target as Element).closest?.('a[href^="#"]') && finish();

    // Stage progress (CSS and orbit), the end hold, and pausing the 3D once the lotus layer has faded.
    // Input at the end makes no scroll events, so wheel, touch and keys restart the hold too.
    let quiet = 0;
    let running = true;
    function hold() {
      if (state() !== "reveal") return;
      window.clearTimeout(quiet);
      if (window.scrollY >= revealEnd() - 1) quiet = window.setTimeout(end, HOLD_MS);
    }
    // the end: only once the portrait burst has played (a hard flick still sees step 4)
    function end() {
      if (state() !== "reveal") return;
      if (pearl && !pearl.settled()) quiet = window.setTimeout(end, 100);
      else finish();
    }
    // Step 5: the pearl, its burst, the 3D worker and every loading-page listener go; the hero stays fully shown.
    function finish() {
      html.dataset.intro = "done";
      html.dataset.heroText = "";
      html.style.setProperty("--reveal", "1");
      pearl?.stop();
      pearl = undefined;
      host?.dispose();
      host = undefined;
      offScroll();
      listeners.forEach(([type, fn, opt]) => window.removeEventListener(type, fn, opt));
      // A deep link on a fresh load (#story, #contact …) waited behind the loader; #work-N is WorkGallery's.
      const id = decodeURIComponent(location.hash.slice(1));
      const target = id && !/^work-\d$/.test(id) ? document.getElementById(id) : null;
      if (target) requestAnimationFrame(() => target.scrollIntoView({ behavior: "instant" }));
    }
    const onScroll = (y: number) => {
      const p = Math.min(1, Math.max(0, y / revealEnd()));
      html.style.setProperty("--reveal", p.toFixed(4));
      if (p >= 0.66) html.dataset.heroText = ""; // the hero text enters once and never fades back (V2 Phase 01)
      host?.progress(p);
      pearl?.progress(p);
      hold();
      const run = p < 1;
      if (run !== running) host?.run((running = run));
    };
    onScroll(0);
    const offScroll = scrollY.on("change", onScroll);

    const listeners = [
      ["wheel", onWheel, { passive: false }],
      ["touchstart", onTouchStart, { passive: true }],
      ["touchmove", onTouchMove, { passive: false }],
      ["keydown", onKey, {}],
      ["animationstart", onStart, {}],
      ["click", onClick, { capture: true }],
    ] as [string, EventListener, AddEventListenerOptions][];
    listeners.forEach(([type, fn, opt]) => window.addEventListener(type, fn, opt));

    return () => {
      cancelled = true;
      window.clearTimeout(timeout);
      window.clearTimeout(timer);
      window.clearTimeout(quiet);
      offScroll();
      listeners.forEach(([type, fn, opt]) => window.removeEventListener(type, fn, opt));
      page.forEach((el) => (el.inert = false));
      host?.dispose();
      pearl?.stop();
    };
  }, [scrollY]);

  return (
    <div ref={overlay} className="preloader fixed inset-0 z-50 touch-none overscroll-none">
      <div className="loader-bg absolute inset-0 bg-bg" />
      <div aria-hidden="true" className="loader-lotus absolute inset-0 grid place-items-center">
        <div ref={stage} className="loader-stage relative size-[min(78vw,56svh,34rem)]">
          <div className="loader-halo absolute -inset-[8%] rounded-full" />
          <div className="loader-shadow absolute inset-x-[12%] bottom-[22%] h-[12%] rounded-[50%]" />
          <div className="loader-ring absolute inset-0 m-auto size-5 rounded-full border border-accent" />
          {children}
        </div>
      </div>
      <button
        type="button"
        onClick={() => actions.current.go()}
        className="loader-prompt absolute inset-x-0 bottom-[10svh] mx-auto flex min-h-11 w-fit flex-col items-center px-4 font-heading text-[1.5rem] text-accent italic"
      >
        Scroll To Load More
        <svg viewBox="0 0 16 10" className="loader-chevron mt-1 w-4" aria-hidden="true" focusable="false">
          <path d="M1 1l7 7 7-7" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      <button
        type="button"
        className="preloader-skip absolute right-6 bottom-6 min-h-11 px-3 text-meta text-fg underline underline-offset-4 md:right-12 md:bottom-10"
        onClick={() => actions.current.skip()}
      >
        Skip
      </button>
    </div>
  );
}
