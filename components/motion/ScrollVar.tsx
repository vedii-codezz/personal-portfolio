"use client";

import { useScroll } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

type Offset = NonNullable<NonNullable<Parameters<typeof useScroll>[0]>["offset"]>;

/**
 * Writes this element's scroll progress (0 to 1) into the CSS variable --p.
 * CSS turns --p into stroke draws and petal openings (globals.css, "Scroll-drawn line art").
 * Without JS or with reduced motion --p stays unset, which CSS reads as 1: fully drawn, static.
 */
export function ScrollVar({
  children,
  offset = ["start 90%", "start 50%"],
  className = "",
}: {
  children: ReactNode;
  offset?: Offset;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();
  const { scrollYProgress } = useScroll({ target: ref, offset });

  useEffect(() => {
    const el = ref.current;
    if (!allowed || !el) return;
    const apply = (v: number) => el.style.setProperty("--p", v.toFixed(3));
    apply(scrollYProgress.get());
    const off = scrollYProgress.on("change", apply);
    return () => {
      off();
      el.style.removeProperty("--p");
    };
  }, [allowed, scrollYProgress]);

  return (
    <div ref={ref} aria-hidden="true" className={className}>
      {children}
    </div>
  );
}
