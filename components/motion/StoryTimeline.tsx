"use client";

import { useScroll } from "motion/react";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";
import { LotusBud } from "@/components/illustrations/LotusBud";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Link } from "@/components/ui/Link";
import { Todo } from "@/components/ui/Todo";
import { chapters } from "@/content/story";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

const CONFIRM = "from Vedii, confirm";
const LINE = 0.55; // the "reading line", as a fraction of viewport height
const STEM = "M16 0C19 80 13 160 16 250S19 420 16 500S13 670 16 750S19 920 16 1000";
const years = [...new Set(chapters.map((c) => c.year))];
const pad = (n: number) => String(n).padStart(2, "0");
const isProd = process.env.NODE_ENV === "production";

/**
 * My Story (V2 Phase 03, docs/Motion.md): one useScroll grows the vine; the active milestone is the last whose
 * midpoint passed the reading line, and drives the sticky year odometer (desktop) and the buds. Without JS or with
 * reduced motion: vine drawn, buds open, each milestone with its own year, no sticky year.
 */
export function StoryTimeline({ intro }: { intro: React.ReactNode }) {
  const allowed = useMotionAllowed();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const stemRefs = useRef<(SVGPathElement | null)[]>([]);
  const barRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: listRef, offset: [`start ${LINE * 100}%`, `end ${LINE * 100}%`] });

  useEffect(() => {
    const stems = stemRefs.current.filter((s) => s !== null);
    if (!allowed) return;
    stems.forEach((s) => (s.style.strokeDasharray = "1"));
    const update = (p: number) => {
      stems.forEach((s) => (s.style.strokeDashoffset = String(1 - p)));
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      const line = innerHeight * LINE;
      let idx = 0;
      itemRefs.current.forEach((el, i) => {
        const r = el?.getBoundingClientRect();
        if (r && r.top + r.height / 2 <= line) idx = i;
      });
      setActive(idx);
    };
    update(scrollYProgress.get());
    const off = scrollYProgress.on("change", update);
    return () => {
      off();
      stems.forEach((s) => (s.style.strokeDasharray = s.style.strokeDashoffset = ""));
    };
  }, [allowed, scrollYProgress]);

  const yearIdx = years.indexOf(chapters[active].year);
  const stem = (i: number, d: string, cls: string) => (
    <svg viewBox="0 0 32 1000" preserveAspectRatio="none" className={`h-full w-8 ${cls}`}>
      <path
        ref={(el) => {
          stemRefs.current[i] = el;
        }}
        pathLength={1}
        d={d}
        fill="none"
        strokeWidth="1.25"
        strokeLinecap="round"
        className="stroke-deco"
      />
    </svg>
  );

  return (
    <div className="story grid gap-10 md:grid-cols-12 md:gap-16" data-live={allowed || undefined}>
      <div className="md:col-span-5">
        <div className="md:sticky md:top-28">
          {intro}
          {/* the sticky year: desktop with motion only (globals.css .story-year) */}
          <div aria-hidden="true" className="story-year mt-10">
            <span className="block h-[1em] overflow-hidden font-heading text-[clamp(8rem,12vw,13rem)] leading-none font-semibold text-fg lining-nums">
              <span className="story-odo block" style={{ "--n": yearIdx } as CSSProperties}>
                {years.map((y) => (
                  <span key={y} className="block h-[1em]">
                    {y}
                  </span>
                ))}
              </span>
            </span>
            <span className="mt-2 block h-[1.5em] overflow-hidden text-meta text-muted italic">
              <span className="story-odo block" style={{ "--n": active, "--h": "1.5em" } as CSSProperties}>
                {chapters.map((c) => (
                  <span key={c.slug} className="block h-[1.5em]">
                    {c.dateRange}
                  </span>
                ))}
              </span>
            </span>
            <span className="mt-4 flex items-center gap-3">
              <span className="text-meta text-fg lining-nums tabular-nums">
                {pad(active + 1)} / {pad(chapters.length)}
              </span>
              <span className="h-0.5 w-16 bg-line">
                <span ref={barRef} className="block h-full origin-left bg-accent" />
              </span>
            </span>
          </div>
        </div>
      </div>

      <div className="md:col-span-7">
        <ol ref={listRef} className="relative">
          {/* the vine: wavy from md, a straight line on mobile */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8">
            {stem(0, STEM, "hidden md:block")}
            {stem(1, "M16 0V1000", "md:hidden")}
          </div>

          {chapters.map((c, i) => (
            <li
              key={c.slug}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              data-open={!allowed || i <= active || undefined}
              className="relative pb-14 pl-12 last:pb-0 md:pb-20 md:pl-16"
            >
              <span aria-hidden="true" className="absolute top-0 left-0 flex h-9 w-8 items-center justify-center bg-bg">
                <LotusBud className="w-8" />
              </span>
              <ScrollReveal className="rv-rise">
                <p aria-hidden="true" className="story-year-inline font-heading text-h2 font-semibold text-accent lining-nums">
                  {c.year}
                </p>
                <p className="font-heading tracking-wide text-muted lining-nums [font-variant-caps:all-small-caps]">
                  <Todo label={CONFIRM}>{c.dateRange}</Todo>
                </p>
                <h3 className="font-heading text-h3 font-semibold text-fg">{c.title}</h3>
                <p className="mt-1 text-muted italic">
                  <Todo label={CONFIRM}>{c.subtitle}</Todo>
                </p>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-fg marker:text-deco">
                  {c.bullets.map((b) => (
                    <li key={b}>
                      <Todo label={CONFIRM}>{b}</Todo>
                    </li>
                  ))}
                </ul>
                {c.links.length > 0 && (
                  <ul className="mt-2 flex flex-wrap gap-x-6">
                    {c.links.map((l) =>
                      l.href ? (
                        <li key={l.label}>
                          <Link href={l.href} className="inline-flex min-h-11 items-center" {...(l.newTab && { target: "_blank", rel: "noopener" })}>
                            {l.label}
                            {/* both chapters say "View certificate": name the chapter for screen readers */}
                            {l.newTab && <span className="sr-only">: {c.title} (opens in a new tab)</span>}
                          </Link>
                        </li>
                      ) : isProd ? null : (
                        <li key={l.label} className="inline-flex min-h-11 items-center">
                          <Todo>{l.label}</Todo>
                        </li>
                      ),
                    )}
                  </ul>
                )}
              </ScrollReveal>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
