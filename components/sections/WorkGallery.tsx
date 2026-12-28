"use client";

import { useMotionValueEvent, useScroll } from "motion/react";
import { flushSync } from "react-dom";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { AlponaRing } from "@/components/illustrations/AlponaRing";
import { Container } from "@/components/ui/Container";

const HEADER = 48; // the sticky header (3rem); the stage pins right under it
const PIN_QUERY =
  "(min-width: 1024px) and (min-height: 640px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";
// Stage tints, tokens only (alternating, very faint)
const TINTS = ["var(--color-deco)", "var(--color-accent)", "var(--color-deco-2)", "var(--color-accent)", "var(--color-deco)"];
const pad = (n: number) => String(n).padStart(2, "0");
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Turns the server-rendered project cards into the pinned gallery (docs/Motion.md, "Selected Work").
 * One scroll progress p is the only state: active = min(n − 1, floor(p × n)). Cards change by CSS transitions
 * (retargeted, never queued); the cards themselves are untouched HTML, so the fallback is the default.
 */
export function WorkGallery({ titles, children }: { titles: string[]; children: ReactNode }) {
  const n = titles.length;
  const root = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [pin, setPin] = useState(false);
  const [active, setActive] = useState(0);
  const current = useRef(-1);
  const landed = useRef(false);
  const shots = useRef<HTMLElement[]>([]);
  const { scrollYProgress } = useScroll({ target: root, offset: [`start ${HEADER}px`, "end end"] });

  const cards = () => [...(root.current?.querySelectorAll<HTMLElement>(".wg-card") ?? [])];

  /** The page offset where project i's share of the scroll starts (the same mapping useScroll uses). */
  const chapterTop = useCallback((i: number) => {
    const el = root.current!;
    const top = el.getBoundingClientRect().top + scrollY - HEADER;
    return top + ((el.offsetHeight - (innerHeight - HEADER)) * (i + 0.05)) / n;
  }, [n]);

  const apply = useCallback((p: number) => {
    const el = root.current;
    if (!el) return;
    const idx = Math.min(n - 1, Math.floor(clamp01(p) * n));
    if (bar.current) bar.current.style.transform = `scaleX(${clamp01(p)})`;
    // parallax var on the active screenshot only (on the root it restyled every card every frame)
    shots.current[idx]?.style.setProperty("--seg", String(clamp01(clamp01(p) * n - idx)));
    if (idx === current.current) return;
    current.current = idx;
    // synchronous: the cards switch in this frame, whatever React does next
    cards().forEach((card, i) => {
      card.dataset.pos = i < idx ? "before" : i === idx ? "active" : "after";
      card.inert = i !== idx;
      const video = card.querySelector("video");
      if (video) void (i === idx ? video.play().catch(() => {}) : video.pause());
    });
    // controls (buttons, odometer, tint) render in the same frame too, so they never lag the cards
    flushSync(() => setActive(idx));
  }, [n]);

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (current.current >= 0) apply(p);
  });

  // Decide the mode: pinned only on large fine-pointer screens with motion, once fonts are stable.
  useEffect(() => {
    const mq = matchMedia(PIN_QUERY);
    let alive = true;
    const decide = () => void document.fonts.ready.then(() => alive && setPin(mq.matches));
    // re-decide after any resize (not only media-query changes: a window that was too short may now fit)
    let timer = 0;
    const onResize = () => {
      clearTimeout(timer);
      timer = window.setTimeout(decide, 200);
    };
    decide();
    addEventListener("resize", onResize);
    mq.addEventListener("change", decide);
    return () => {
      alive = false;
      clearTimeout(timer);
      removeEventListener("resize", onResize);
      mq.removeEventListener("change", decide);
      setPin(false);
    };
  }, []);

  // Enter / leave pinned mode.
  useEffect(() => {
    const el = root.current;
    if (!pin || !el) return;
    const list = cards();
    shots.current = list.map((c) => c.querySelector<HTMLElement>(".wg-shot")!);
    list.forEach((c) => c.querySelector("video")?.removeAttribute("controls"));
    // The info column must fit the stage; if any card overflows (short window), stay with the cards.
    const overflow = list.some((c) => {
      // layout offsets, not scrollHeight: the hidden items' 24px rise would count as overflow
      const info = c.querySelector<HTMLElement>(".wg-info")!;
      const first = info.firstElementChild as HTMLElement;
      const last = info.lastElementChild as HTMLElement;
      return first.offsetTop < info.offsetTop - 1 || last.offsetTop + last.offsetHeight > info.offsetTop + info.offsetHeight + 1;
    });
    if (overflow) {
      const id = requestAnimationFrame(() => setPin(false));
      return () => cancelAnimationFrame(id);
    }
    const top = el.getBoundingClientRect().top + scrollY - HEADER;
    apply((scrollY - top) / (el.offsetHeight - (innerHeight - HEADER)));
    const toHash = (behavior: ScrollBehavior) => {
      const m = location.hash.match(/^#work-(\d)$/);
      if (m && Number(m[1]) >= 1 && Number(m[1]) <= n) scrollTo({ top: chapterTop(Number(m[1]) - 1), behavior });
    };
    toHash("instant");
    // Pinning changes the page's height, so a deep link on a fresh load lands again, once the browser has settled.
    // (Behind the loading page, the effect below does it.)
    if (!landed.current && location.hash && !document.documentElement.dataset.intro) {
      requestAnimationFrame(() => requestAnimationFrame(() => {
        if (/^#work-\d$/.test(location.hash)) toHash("instant");
        else document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
      }));
    }
    landed.current = true;
    const onHash = () => toHash("smooth");
    addEventListener("hashchange", onHash);
    return () => {
      removeEventListener("hashchange", onHash);
      current.current = -1;
      shots.current.forEach((s) => s.style.removeProperty("--seg"));
      list.forEach((c) => {
        delete c.dataset.pos;
        c.inert = false;
        c.querySelector("video")?.setAttribute("controls", "");
        c.querySelector("video")?.pause();
      });
    };
  }, [pin, apply, chapterTop, n]);

  // A deep link (#work-3) on a fresh load waits behind the loader: honour it once the intro is done.
  useEffect(() => {
    const html = document.documentElement;
    if (!html.dataset.intro || html.dataset.intro === "done") return;
    const mo = new MutationObserver(() => {
      if (html.dataset.intro !== "done") return;
      mo.disconnect();
      const m = location.hash.match(/^#work-(\d)$/);
      if (!m || Number(m[1]) < 1 || Number(m[1]) > n) return;
      const i = Number(m[1]) - 1;
      requestAnimationFrame(() =>
        current.current >= 0
          ? scrollTo({ top: chapterTop(i), behavior: "instant" })
          : document.getElementById(`work-${i + 1}`)?.scrollIntoView({ behavior: "instant" }),
      );
    });
    mo.observe(html, { attributes: true, attributeFilter: ["data-intro"] });
    return () => mo.disconnect();
  }, [chapterTop, n]);

  // Fine-pointer tilt of the active screenshot (up to 2°, scale 1.02; back in 0.25s via CSS).
  useEffect(() => {
    const el = root.current;
    if (!pin || !el) return;
    let frame: HTMLElement | null = null;
    const reset = () => {
      frame?.style.removeProperty("--tilt");
      frame = null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const f = (e.target as Element).closest<HTMLElement>("[data-pos='active'] .wg-frame");
      if (f !== frame) reset();
      if (!f) return;
      frame = f;
      const r = f.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      f.style.setProperty("--tilt", `rotateX(${(-y * 4).toFixed(2)}deg) rotateY(${(x * 4).toFixed(2)}deg) scale(1.02)`);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", reset);
    return () => {
      reset();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", reset);
    };
  }, [pin]);

  // "Read the case study" opens the dialog natively via `command`; this covers browsers without it.
  useEffect(() => {
    if ("command" in HTMLButtonElement.prototype) return;
    const open = (e: MouseEvent) => {
      const id = (e.target as Element).closest("[commandfor]")?.getAttribute("commandfor");
      if (id) document.querySelector<HTMLDialogElement>(`#${id}`)?.showModal();
    };
    const section = root.current?.closest("section");
    section?.addEventListener("click", open);
    return () => section?.removeEventListener("click", open);
  }, []);

  return (
    <div ref={root} className="wg" data-mode={pin ? "pin" : undefined}>
      <div className="wg-stage" style={{ "--active": active } as CSSProperties}>
        {pin &&
          TINTS.map((tint, i) => (
            <span key={i} aria-hidden="true" className="wg-tint" data-on={i === active || undefined} style={{ "--tint": tint } as CSSProperties} />
          ))}
        <Container className="wg-inner">
          {pin && (
            <div className="wg-bar">
              <p className="flex items-baseline font-heading text-h3 font-semibold text-fg lining-nums">
                <span aria-hidden="true" className="wg-odo">
                  <span style={{ transform: `translateY(${-active * 1.2}em)` }}>
                    {titles.map((_, i) => (
                      <span key={i}>{pad(i + 1)}</span>
                    ))}
                  </span>
                </span>
                <span aria-hidden="true" className="ml-2 text-meta font-normal text-muted">
                  / {pad(n)}
                </span>
                {/* announced once per project, not per frame */}
                <span className="sr-only" aria-live="polite">
                  Project {active + 1} of {n}: {titles[active]}
                </span>
              </p>
              <span aria-hidden="true" className="wg-progress">
                <span ref={bar} />
              </span>
              <ul className="flex gap-1" aria-label="Projects">
                {titles.map((title, i) => (
                  <li key={title}>
                    <button
                      type="button"
                      aria-current={i === active || undefined}
                      aria-label={`Project ${pad(i + 1)}: ${title}`}
                      onClick={() => scrollTo({ top: chapterTop(i), behavior: "smooth" })}
                      className="wg-chip"
                    >
                      {pad(i + 1)}
                    </button>
                  </li>
                ))}
              </ul>
              <a href="#work-list" className="inline-flex min-h-11 items-center text-meta font-semibold text-action underline underline-offset-4">
                View all projects
              </a>
            </div>
          )}
          <div className="wg-stack">
            {pin && <AlponaRing className="wg-ring text-deco" />}
            {children}
          </div>
        </Container>
      </div>
    </div>
  );
}
