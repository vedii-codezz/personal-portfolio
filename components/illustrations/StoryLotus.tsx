import type { CSSProperties } from "react";

/**
 * Original lotus node for the My Story vine: five petals fanned from one base, a spiral
 * tendril, two teardrop leaves and dots. Petals open and the tendril draws with --p.
 */
const petal = (h: number, w: number) => `M0 0C${-w} ${-h * 0.25} ${-w} ${-h * 0.7} 0 ${-h}C${w} ${-h * 0.7} ${w} ${-h * 0.25} 0 0Z`;

// outer petals first so the centre petal sits on top
const PETALS = [
  { a: -58, h: 22, w: 6 },
  { a: 58, h: 22, w: 6 },
  { a: -30, h: 28, w: 7 },
  { a: 30, h: 28, w: 7 },
  { a: 0, h: 32, w: 8 },
];

export function StoryLotus({ flip = false, className = "" }: { flip?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 80 96" className={`overflow-visible ${className}`} style={flip ? { transform: "scaleX(-1)" } : undefined}>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.25" className="stroke-petal-dust">
        {/* spiral tendril and leaves below the flower */}
        <path pathLength={1} className="draw-path" d="M40 52C46 60 56 62 60 70C64 78 58 86 52 84C46 82 48 74 54 76" />
        <path pathLength={1} className="draw-path" d="M40 60C34 66 26 66 22 72" />
        <path className="draw-dot fill-ivory-bloom" d="M22 72C16 70 14 64 18 60C22 64 24 68 22 72Z" />
        <path className="draw-dot fill-ivory-bloom" d="M60 70C66 66 72 68 72 74C66 76 62 74 60 70Z" />
      </g>
      <g className="draw-dot fill-petal-dust">
        <circle cx="14" cy="80" r="1.3" />
        <circle cx="20" cy="86" r="1" />
        <circle cx="68" cy="88" r="1.3" />
      </g>
      <g transform="translate(40 52)" strokeWidth="1.25" strokeLinejoin="round" className="stroke-petal-dust">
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
