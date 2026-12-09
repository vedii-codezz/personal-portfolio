import type { CSSProperties } from "react";

/** Original five-petal lotus. Petals fan open with --p (globals.css .lotus-petal); unset --p = fully open. */
const petal = (h: number, w: number) => `M0 0C${-w} ${-h * 0.25} ${-w} ${-h * 0.7} 0 ${-h}C${w} ${-h * 0.7} ${w} ${-h * 0.25} 0 0Z`;

// outer petals first so the centre petal sits on top
const PETALS = [
  { a: -62, h: 20, w: 5.5 },
  { a: 62, h: 20, w: 5.5 },
  { a: -32, h: 26, w: 6.5 },
  { a: 32, h: 26, w: 6.5 },
  { a: 0, h: 30, w: 7.5 },
];

export function LotusBud({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="-32 -34 64 40" aria-hidden="true" className={`overflow-visible ${className}`}>
      <g strokeWidth="1.25" strokeLinejoin="round" className="stroke-petal-dust">
        {PETALS.map((p) => (
          <path
            key={p.a}
            d={petal(p.h, p.w)}
            className={`lotus-petal ${p.a === 0 ? "fill-powder-rose" : "fill-ivory-bloom"}`}
            style={{ "--a": `${p.a}deg` } as CSSProperties}
          />
        ))}
      </g>
    </svg>
  );
}
