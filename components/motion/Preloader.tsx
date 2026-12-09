"use client";

import { useEffect } from "react";

// Intro states and the inline script: components/motion/intro-script.ts.

// One continuous stroke: five petal loops, each leaving and returning to the base point (60, 82).
const LOTUS =
  "M60 82C44 82 22 76 14 60C30 59 47 67 60 82C50 71 34 52 32 35C46 43 56 59 60 82C52 61 50 32 60 14C70 32 68 61 60 82C64 59 74 43 88 35C86 52 70 71 60 82C73 67 90 59 106 60C98 76 76 82 60 82";

export function Preloader() {
  useEffect(() => {
    const html = document.documentElement;
    const onEnd = (e: AnimationEvent) => {
      if (e.animationName.startsWith("intro-portrait")) html.dataset.intro = "done";
    };
    document.addEventListener("animationend", onEnd);
    return () => document.removeEventListener("animationend", onEnd);
  }, []);

  return (
    <div className="preloader fixed inset-0 z-50 place-items-center bg-ivory-bloom">
      <p className="sr-only">Loading</p>
      <svg viewBox="0 0 120 96" className="w-40 md:w-48" aria-hidden="true" focusable="false">
        <path d={LOTUS} className="preloader-fill fill-powder-rose" />
        <path
          d={LOTUS}
          pathLength={1}
          className="preloader-stroke stroke-petal-dust"
          fill="none"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <button
        type="button"
        className="preloader-skip absolute right-6 bottom-6 min-h-11 px-3 text-meta text-cacao-bark underline underline-offset-4 md:right-12 md:bottom-10"
        onClick={() => {
          document.documentElement.dataset.intro = "skip";
        }}
      >
        Skip
      </button>
    </div>
  );
}
