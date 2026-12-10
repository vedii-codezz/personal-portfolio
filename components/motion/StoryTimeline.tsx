"use client";

import { PearlAnchor } from "@/components/ui/PearlAnchor";
import { useScroll } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { LotusBud } from "@/components/illustrations/LotusBud";
import { Link } from "@/components/ui/Link";
import { Todo } from "@/components/ui/Todo";
import { chapters } from "@/content/story";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

const CONFIRM = "from Vedii, confirm";
const LINE = 0.55; // the "reading line", as a fraction of viewport height
const MARKER_BASE = 26; // px from the marker top to the lotus base (w-12 LotusBud), placed on the vine tip
const STEM = "M16 0C19 80 13 160 16 250S19 420 16 500S13 670 16 750S19 920 16 1000";
const years = [...new Set(chapters.map((c) => c.year))];
const pad = (n: number) => String(n).padStart(2, "0");
const isProd = process.env.NODE_ENV === "production";

/** Bloom inside the active chapter: open over the first 20%, close over the last 20% (stays open in the last). */
function bloom(t: number, last: boolean) {
  const open = Math.min(1, t / 0.2);
  return last ? open : Math.min(open, (1 - t) / 0.2);
}

export function StoryTimeline({ intro }: { intro: React.ReactNode }) {
  const allowed = useMotionAllowed();
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLOListElement>(null);
  const stemRef = useRef<SVGPathElement>(null);
  const markerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const { scrollYProgress } = useScroll({ target: listRef, offset: [`start ${LINE * 100}%`, `end ${LINE * 100}%`] });

  useEffect(() => {
    const list = listRef.current;
    const stem = stemRef.current;
    const marker = markerRef.current;
    if (!allowed || !list || !stem || !marker) return;
    stem.style.strokeDasharray = "1";

    const update = (p: number) => {
      stem.style.strokeDashoffset = String(1 - p);
      barRefs.current.forEach((b) => b && (b.style.transform = `scaleX(${p})`));

      const line = innerHeight * LINE;
      const items = itemRefs.current;
      let idx = 0;
      items.forEach((el, i) => el && el.getBoundingClientRect().top <= line && (idx = i));
      setActive(idx);

      const r = list.getBoundingClientRect();
      const y = Math.min(Math.max(line - r.top, 0), r.height);
      marker.style.transform = `translateY(${y - MARKER_BASE}px)`;
      const c = items[idx]?.getBoundingClientRect();
      const t = c ? Math.min(Math.max((line - c.top) / c.height, 0), 1) : 0;
      marker.style.setProperty("--p", bloom(t, idx === items.length - 1).toFixed(3));
    };

    update(scrollYProgress.get());
    const off = scrollYProgress.on("change", update);
    return () => {
      off();
      stem.style.strokeDasharray = "";
      stem.style.strokeDashoffset = "";
    };
  }, [allowed, scrollYProgress]);

  const shown = allowed ? active : 0;
  const counter = allowed ? `${pad(active + 1)} / ${pad(chapters.length)}` : `${chapters.length} chapters`;

  // Year, date range and counter: big in the desktop column, compact in the mobile band.
  const yearBlock = (big: boolean, slot: number) => (
    <div aria-hidden="true" className={big ? "mt-10" : "flex items-baseline gap-4"}>
      <span className="grid">
        {years.map((y) => (
          <span
            key={y}
            className={`font-heading leading-none font-semibold text-fg lining-nums transition-opacity duration-300 [grid-area:1/1] ${
              big ? "text-[clamp(8rem,12vw,13rem)]" : "text-h2"
            } ${chapters[shown].year === y ? "opacity-100" : "opacity-0"}`}
          >
            {y}
          </span>
        ))}
      </span>
      <div className={big ? "mt-2 space-y-4" : "min-w-0 flex-1"}>
        <span className="grid">
          {chapters.map((c, i) => (
            <span
              key={c.slug}
              className={`text-meta text-muted italic transition-opacity duration-300 [grid-area:1/1] ${i === shown ? "opacity-100" : "opacity-0"}`}
            >
              {c.dateRange}
            </span>
          ))}
        </span>
        <div className="flex items-center gap-3">
          <span className="text-meta text-fg lining-nums tabular-nums">{counter}</span>
          <span className="h-0.5 w-16 bg-line">
            <span
              ref={(el) => {
                barRefs.current[slot] = el;
              }}
              className="block h-full origin-left bg-accent"
            />
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <div className="grid gap-10 md:grid-cols-12 md:gap-16">
      <div className="md:col-span-5">
        <div className="md:sticky md:top-28">
          {intro}
          <div className="hidden md:block">{yearBlock(true, 0)}</div>
        </div>
      </div>

      <div className="md:col-span-7">
        <div className="sticky top-[3.0625rem] z-10 -mx-6 mb-8 border-b border-line bg-bg px-6 py-3 md:hidden">
          {yearBlock(false, 1)}
        </div>

        <ol ref={listRef} className="relative">
          {/* vine spine */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-8">
            <svg viewBox="0 0 32 1000" preserveAspectRatio="none" className="h-full w-8">
              <path ref={stemRef} pathLength={1} d={STEM} fill="none" strokeWidth="1.25" strokeLinecap="round" className="stroke-deco" />
            </svg>
          </div>
          {/* the site pearl, left of the vine beside the marker, staying on its reading line */}
          <PearlAnchor pin={0.55} className="absolute top-[1.125rem] -left-3 size-0 md:-left-8" />
          {allowed && (
            <div ref={markerRef} aria-hidden="true" className="pointer-events-none absolute top-0 left-0 z-[1] flex w-8 justify-center">
              <LotusBud className="w-12 shrink-0" />
            </div>
          )}

          {chapters.map((c, i) => {
            const dim = allowed && i !== active;
            return (
              <li
                key={c.slug}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="relative pb-12 pl-12 last:pb-0 md:pb-16 md:pl-16"
              >
                {/* chapter node: static lotus without motion, a small bud dot when the marker is active */}
                <span aria-hidden="true" className="absolute top-1 left-0 flex h-7 w-8 items-center justify-center">
                  {allowed ? (
                    <span className="size-2 rounded-full border border-deco bg-bg" />
                  ) : (
                    <LotusBud className="w-7" />
                  )}
                </span>
                <p className={`font-heading text-body tracking-wide lining-nums [font-variant-caps:all-small-caps] ${dim ? "text-muted" : "text-muted"}`}>
                  <Todo label={CONFIRM}>{c.dateRange}</Todo>
                </p>
                <h3 className={`font-heading text-h3 font-semibold ${dim ? "text-muted" : "text-fg"}`}>{c.title}</h3>
                <p className={`mt-1 italic ${dim ? "text-muted" : "text-muted"}`}>
                  <Todo label={CONFIRM}>{c.subtitle}</Todo>
                </p>
                <ul className={`mt-3 list-disc space-y-1 pl-5 marker:text-deco ${dim ? "text-muted" : "text-fg"}`}>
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
                          <Link
                            href={l.href}
                            className="inline-flex min-h-11 items-center"
                            {...(l.newTab && { target: "_blank", rel: "noopener" })}
                          >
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
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
