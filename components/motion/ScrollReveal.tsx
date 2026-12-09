"use client";

import { useScroll } from "motion/react";
import { useEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

/**
 * Fades and rises its children as they scroll into view (docs/Motion.md). Follows the scroll both ways.
 * Writes opacity/transform directly instead of using <motion.div>, which keeps Motion's bundle small.
 */
export function ScrollReveal({
  children,
  rise = 24,
  className = "",
}: {
  children: ReactNode;
  rise?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const allowed = useMotionAllowed();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 90%", "start 60%"] });

  useEffect(() => {
    const el = ref.current;
    if (!allowed || !el) return;
    const apply = (v: number) => {
      el.style.opacity = String(v);
      el.style.transform = `translateY(${(1 - v) * rise}px)`;
    };
    apply(scrollYProgress.get());
    const off = scrollYProgress.on("change", apply);
    return () => {
      off();
      el.style.opacity = "";
      el.style.transform = "";
    };
  }, [allowed, rise, scrollYProgress]);

  // scroll-reveal: forced visible on keyboard focus (globals.css)
  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}
