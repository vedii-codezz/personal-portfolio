"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

/**
 * Entrance only (docs/Motion.md, "Reveal"): a block that starts below the fold gets data-reveal="wait", then "in"
 * once 10% of it is in view, and stays. The rv-* classes in globals.css do the animating. Nothing is set before
 * hydration, without JS, with reduced motion, or for a block already in view: never hide what can be read.
 */
export function ScrollReveal({
  children,
  className = "",
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}) {
  const ref = useRef<HTMLElement>(null);
  const allowed = useMotionAllowed();

  useEffect(() => {
    const el = ref.current;
    if (!allowed || !el || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.reveal = "wait";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        el.dataset.reveal = "in";
      },
      { threshold: 0.1 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      delete el.dataset.reveal;
    };
  }, [allowed]);

  return (
    <Tag ref={ref as React.Ref<never>} className={className}>
      {children}
    </Tag>
  );
}
