"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

const EASE = "600ms cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Entrance only (docs/Motion.md, V2 Phase 01): a block that starts below the fold fades and rises in once,
 * when 10% of it is in view, and then stays. Text never fades with the scroll.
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

  useEffect(() => {
    const el = ref.current;
    // already on screen (or above it): leave it visible, never hide what can be read
    if (!allowed || !el || el.getBoundingClientRect().top < innerHeight) return;
    el.style.opacity = "0";
    el.style.transform = `translateY(${rise}px)`;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.style.transition = `opacity ${EASE}, transform ${EASE}`;
        el.style.opacity = "";
        el.style.transform = "";
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.style.opacity = el.style.transform = el.style.transition = "";
    };
  }, [allowed, rise]);

  // scroll-reveal: forced visible on keyboard focus (globals.css)
  return (
    <div ref={ref} className={`scroll-reveal ${className}`}>
      {children}
    </div>
  );
}
