"use client";

import { useScroll } from "motion/react";
import { useEffect, useRef } from "react";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

/** Thin Petal Dust line at the very top showing how far down the page you are. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const apply = (v: number) => (el.style.transform = `scaleX(${v})`);
    apply(scrollYProgress.get());
    return scrollYProgress.on("change", apply);
  }, [allowed, scrollYProgress]);

  if (!allowed) return null;
  return <div ref={ref} aria-hidden="true" className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left scale-x-0 bg-petal-dust" />;
}
