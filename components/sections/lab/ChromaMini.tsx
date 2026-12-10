"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/Button";

// Demo content, not site colours (docs/Rules.md, V2 Phase 03): OKLCH swatches made in the browser, never text.
const LIGHTNESS = [0.9, 0.78, 0.66, 0.54, 0.42];
const FIRST = ramp(28, 0.1, 1);
const FINE = "(hover: hover) and (pointer: fine)";

/** A tonal ramp around one hue, with a small hue turn per step (analogous harmony). */
function ramp(hue: number, chroma: number, turn: number) {
  return LIGHTNESS.map((l, i) => `oklch(${l} ${(chroma * (1 - Math.abs(i - 2) * 0.15)).toFixed(3)} ${((hue + i * turn * 12) % 360).toFixed(0)})`);
}

/** Chroma Lab miniature: five swatches and "Generate palette" (also on hover/focus on fine pointers). */
export function ChromaMini() {
  const [palette, setPalette] = useState(FIRST);
  const [count, setCount] = useState(0);
  const hovered = useRef(false);
  const generate = () => {
    setPalette(ramp(Math.random() * 360, 0.06 + Math.random() * 0.1, Math.random() < 0.5 ? -1 : 1));
    setCount((c) => c + 1);
  };
  const fine = () => matchMedia(FINE).matches;

  return (
    <>
      <div
        aria-hidden="true"
        className="flex aspect-[16/10]"
        onPointerEnter={() => {
          if (!hovered.current && fine()) generate();
          hovered.current = true;
        }}
        onPointerLeave={() => (hovered.current = false)}
      >
        {palette.map((c, i) => (
          <span key={i} className="chroma-swatch flex-1" style={{ backgroundColor: c }} />
        ))}
      </div>
      <div className="needs-js flex items-center gap-4 border-t border-line p-3">
        <Button variant="secondary" onClick={generate} onFocus={(e) => fine() && e.currentTarget.matches(":focus-visible") && generate()} className="px-4 py-2.5">
          Generate palette
        </Button>
        <span role="status" className="sr-only">
          {count > 0 ? `New palette ${count}` : ""}
        </span>
      </div>
    </>
  );
}
