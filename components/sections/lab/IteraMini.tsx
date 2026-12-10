"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { useMotionAllowed } from "@/lib/useMotionAllowed";

// Our own small bubble sort (not Itera's code). Frames: bar order by position, and the pair being compared.
const START = [5, 2, 7, 1, 8, 3, 6, 4];
const N = START.length;
const STEP_MS = 240;
type Frame = { order: number[]; cmp: [number, number] | null };
const FRAMES: Frame[] = (() => {
  const a = [...START];
  const out: Frame[] = [{ order: [...a], cmp: null }];
  for (let end = N - 1; end > 0; end--)
    for (let i = 0; i < end; i++) {
      out.push({ order: [...a], cmp: [a[i], a[i + 1]] });
      if (a[i] > a[i + 1]) {
        [a[i], a[i + 1]] = [a[i + 1], a[i]];
        out.push({ order: [...a], cmp: [a[i], a[i + 1]] });
      }
    }
  out.push({ order: [...a], cmp: null });
  return out;
})();
const LAST = FRAMES.length - 1;
if (FRAMES[LAST].order.join() !== [...START].sort((x, y) => x - y).join()) throw new Error("IteraMini: sort frames are wrong");

/** Itera miniature: plays once in view, pauses offscreen, never loops. Sorted end state without JS or with reduced motion. */
export function IteraMini() {
  const allowed = useMotionAllowed();
  const [step, setStep] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const auto = useRef({ started: false, paused: false });
  const shown = step ?? (allowed ? 0 : LAST);

  useEffect(() => {
    if (!playing || shown >= LAST) return;
    const t = setTimeout(() => {
      setStep(shown + 1);
      if (shown + 1 === LAST) setPlaying(false);
    }, STEP_MS);
    return () => clearTimeout(t);
  }, [playing, shown]);

  useEffect(() => {
    const el = box.current;
    if (!allowed || !el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        const a = auto.current;
        if (e.isIntersecting) {
          if (!a.started || a.paused) setPlaying(true);
          a.started = true;
          a.paused = false;
        } else
          setPlaying((p) => {
            if (p) a.paused = true; // resume when it comes back
            return false;
          });
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [allowed]);

  const frame = FRAMES[shown];
  const status = playing ? "Sorting" : shown === LAST ? "Sorted" : shown === 0 ? "" : "Paused";

  return (
    <>
      <div ref={box} role="img" aria-label="Sorting example (bubble sort): eight bars" className="relative aspect-[16/10] overflow-hidden px-4 pt-3">
        <p aria-hidden="true" className="text-meta text-muted italic">
          Sorting example (bubble sort)
        </p>
        <div className="absolute inset-x-6 top-14 bottom-0">
          {START.map((v) => (
            <span
              key={v}
              className="itera-bar absolute bottom-0 left-0 px-[3%]"
              style={{ width: `${100 / N}%`, height: `${(v / N) * 100}%`, transform: `translateX(${frame.order.indexOf(v) * 100}%)` }}
            >
              <span className={`block size-full rounded-t-sm ${frame.cmp?.includes(v) ? "bg-fg" : "bg-deco"}`} />
            </span>
          ))}
        </div>
      </div>
      <div className="needs-js flex items-center gap-3 border-t border-line p-3">
        <Button
          variant="secondary"
          disabled={!playing && shown === LAST}
          onClick={() => {
            auto.current.paused = false;
            auto.current.started = true;
            setPlaying(!playing);
          }}
          className="px-4 py-2.5 disabled:opacity-50"
        >
          {playing ? "Pause" : "Play"}
        </Button>
        <Button
          variant="secondary"
          onClick={() => {
            auto.current.started = true;
            setStep(0);
            setPlaying(true);
          }}
          className="px-4 py-2.5"
        >
          Replay
        </Button>
        <span role="status" className="sr-only">
          {status}
        </span>
      </div>
    </>
  );
}
