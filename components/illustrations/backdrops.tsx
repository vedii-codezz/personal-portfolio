// Decorative backdrops (docs/Design.md, "Backdrops"): our own SVG after the mood of hand-painted lotus
// illustration, nothing copied. Colours come from theme tokens, so each piece has a light and a dark
// colourway. All aria-hidden, pointer-events none, behind content. Parallax and lazy rendering: globals.css.

// petal pointing up from the origin; the gradient (objectBoundingBox) follows it when rotated
const petal = (l: number, w: number) => `M0 0C${w * 0.9} ${-l * 0.22} ${w * 0.75} ${-l * 0.78} 0 ${-l}C${-w * 0.75} ${-l * 0.78} ${-w * 0.9} ${-l * 0.22} 0 0Z`;
const stop = (offset: number, v: string, opacity = 1) => <stop offset={offset} style={{ stopColor: `var(${v})`, stopOpacity: opacity }} />;

/** One hidden SVG with the shared gradients, filters and vine patterns. Never display:none (references
 *  into a display:none subtree stop working), so it's a zero-size absolutely positioned SVG. */
export function BackdropDefs() {
  return (
    <svg aria-hidden="true" focusable="false" className="pointer-events-none absolute size-0 overflow-hidden">
      <defs>
        <linearGradient id="bd-petal" x1="0" y1="1" x2="0" y2="0">
          {stop(0, "--lotus-base")}
          {stop(0.45, "--lotus-body")}
          {stop(1, "--lotus-tip")}
        </linearGradient>
        <linearGradient id="bd-petal-back" x1="0" y1="1" x2="0" y2="0">
          {stop(0, "--lotus-base")}
          {stop(0.6, "--lotus-body")}
          {stop(1, "--lotus-sheen")}
        </linearGradient>
        <linearGradient id="bd-leaf" x1="0" y1="1" x2="1" y2="0">
          {stop(0, "--color-rust")}
          {stop(1, "--color-tan")}
        </linearGradient>
        <radialGradient id="bd-halo">
          {stop(0, "--lotus-halo")}
          {stop(1, "--lotus-halo", 0)}
        </radialGradient>
        {/* watercolour: wobbly edges (turbulence displacement) over a soft bled copy */}
        <filter id="bd-watercolour" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="3" seed="7" result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="9" xChannelSelector="R" yChannelSelector="G" result="edge" />
          <feGaussianBlur in="edge" stdDeviation="4" result="bleed" />
          <feComponentTransfer in="bleed" result="wash">
            <feFuncA type="linear" slope="0.45" />
          </feComponentTransfer>
          <feMerge>
            <feMergeNode in="wash" />
            <feMergeNode in="edge" />
          </feMerge>
        </filter>
        <LotusSymbol from="bottom-left" />
        <LotusSymbol from="top-right" />
        <pattern id="bd-vine-h" width="160" height="28" patternUnits="userSpaceOnUse">
          <VineTile />
        </pattern>
        <pattern id="bd-vine-v" width="28" height="160" patternUnits="userSpaceOnUse">
          <g transform="translate(28 0) rotate(90)">
            <VineTile />
          </g>
        </pattern>
      </defs>
    </svg>
  );
}

/** 160×28 vine segment: a wavy stem, a curling tendril, a leaf and a small lotus blossom. */
function VineTile() {
  return (
    <>
      <path d="M0 14C27 6 53 6 80 14S133 22 160 14" fill="none" strokeWidth="1.2" strokeLinecap="round" style={{ stroke: "var(--deco)" }} />
      <path d="M38 9c-3-7 7-10 9-4 1.6 3.8-3 5.4-4.3 2.3" fill="none" strokeWidth="1" strokeLinecap="round" style={{ stroke: "var(--deco)" }} />
      <path d="M112 19q10 7 18 2q-8-8-18-2Z" style={{ fill: "var(--deco-2)" }} opacity="0.7" />
      <g transform="translate(80 13)" style={{ fill: "var(--deco-2)" }}>
        <path d={petal(9, 3.4)} />
        <path d={petal(7.5, 3)} transform="rotate(-40)" />
        <path d={petal(7.5, 3)} transform="rotate(40)" />
      </g>
    </>
  );
}

/** 80×80 corner: a blossom at the corner with vines running along both edges, ending where the edge
 *  patterns begin (y 14 and x 14 at 80). Drawn for the top-left; the other corners mirror it in CSS. */
function VineCorner({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 80 80" className={`vine-corner absolute ${className}`}>
      <g fill="none" strokeWidth="1.2" strokeLinecap="round" style={{ stroke: "var(--deco)" }}>
        <path d="M18 18C34 10 52 18 80 14M18 18C10 34 18 52 14 80" />
        <path d="M44 14c2-8 12-8 12-1 0 4-5 4-5 1M14 44c-8 2-8 12-1 12 4 0 4-5 1-5" strokeWidth="1" />
      </g>
      <g transform="translate(17 17) rotate(-45)" style={{ fill: "var(--deco-2)" }}>
        <path d={petal(15, 5.5)} />
        <path d={petal(12, 5)} transform="rotate(-38)" />
        <path d={petal(12, 5)} transform="rotate(38)" />
        <path d={petal(9, 4)} transform="rotate(-72)" opacity="0.7" />
        <path d={petal(9, 4)} transform="rotate(72)" opacity="0.7" />
      </g>
    </svg>
  );
}

/** Parchment grain over the page background (behind content): two token-tinted layers masked by a tiny
 *  tiling turbulence (globals.css, ".paper-grain"). Peak alpha --paper-alpha, checked by the lint. */
export function PaperGrain() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10">
      <div className="paper-grain paper-grain-a absolute inset-0" />
      <div className="paper-grain paper-grain-b absolute inset-0" />
    </div>
  );
}

/** Vine border for a section (`relative isolate`): four corners; the edges join them from `lg` up. */
export function VineFrame() {
  return (
    <div aria-hidden="true" className="vine-frame bd-lazy pointer-events-none absolute -z-10">
      <div className="bd-drift absolute inset-0">
        <VineCorner className="top-0 left-0" />
        <VineCorner className="top-0 right-0 -scale-x-100" />
        <VineCorner className="bottom-0 left-0 -scale-y-100" />
        <VineCorner className="right-0 bottom-0 -scale-100" />
        <div className="vine-edge absolute top-0 right-20 left-20 h-7">
          <svg className="size-full">
            <rect width="100%" height="100%" fill="url(#bd-vine-h)" />
          </svg>
        </div>
        <div className="vine-edge absolute right-20 bottom-0 left-20 h-7">
          <svg className="size-full -scale-y-100">
            <rect width="100%" height="100%" fill="url(#bd-vine-h)" />
          </svg>
        </div>
        <div className="vine-edge absolute top-20 bottom-20 left-0 w-7">
          <svg className="size-full">
            <rect width="100%" height="100%" fill="url(#bd-vine-v)" />
          </svg>
        </div>
        <div className="vine-edge absolute top-20 right-0 bottom-20 w-7">
          <svg className="size-full -scale-x-100">
            <rect width="100%" height="100%" fill="url(#bd-vine-v)" />
          </svg>
        </div>
      </div>
    </div>
  );
}

// side view: back petals (lighter, behind), then front petals fanned around the base
const BACK = [-52, -18, 18, 52];
const FRONT: [number, number, number][] = [
  [-78, 70, 30],
  [-40, 96, 34],
  [0, 112, 34],
  [40, 96, 34],
  [78, 70, 30],
];

// two entries: the stem rises from the bottom-left (hero, work washes) or hangs from the top-right (Contact)
const ENTRY = {
  "bottom-left": {
    at: [232, 196],
    stems: ["M-10 410C40 330 120 300 190 250 210 236 224 214 230 196", "M-10 410C30 360 60 330 96 318"],
    leaves: ["M96 318C70 270 110 222 168 236 150 250 150 280 176 300 150 330 116 336 96 318Z", "M60 372C30 330 34 280 70 262 72 300 84 336 60 372Z"],
    rib: "M96 318C120 290 150 270 172 262",
  },
  "top-right": {
    at: [196, 250],
    stems: ["M410 -10C380 80 320 120 270 170 240 200 214 226 198 248", "M410 -10C380 30 350 56 312 70"],
    leaves: ["M312 70C330 30 384 26 400 66 370 70 352 92 350 122 330 118 306 100 312 70Z", "M360 150C392 130 404 96 396 70 380 96 360 116 360 150Z"],
    rib: "M312 70C334 62 360 62 384 66",
  },
} as const;

/** The two lotus drawings, once, as symbols in BackdropDefs (each instance is then a tiny <use>). */
function LotusSymbol({ from }: { from: keyof typeof ENTRY }) {
  const e = ENTRY[from];
  const [x, y] = e.at;
  return (
    <symbol id={`bd-lotus-${from}`} viewBox="0 0 400 400">
      <circle cx={x} cy={y - 46} r="150" fill="url(#bd-halo)" />
      <g filter="url(#bd-watercolour)">
        {e.stems.map((d, i) => (
          <path key={d} d={d} fill="none" strokeWidth={i ? 5 : 7} strokeLinecap="round" style={{ stroke: "var(--color-tan)" }} />
        ))}
        {e.leaves.map((d, i) => (
          <path key={d} d={d} fill="url(#bd-leaf)" opacity={i ? 0.85 : 1} />
        ))}
        <path d={e.rib} fill="none" strokeWidth="1.5" style={{ stroke: "var(--color-tan)" }} opacity="0.8" />
        <g transform={`translate(${x} ${y})`}>
          {BACK.map((r) => (
            <path key={r} d={petal(104, 30)} transform={`rotate(${r})`} fill="url(#bd-petal-back)" />
          ))}
          <ellipse cx="0" cy="-34" rx="26" ry="12" style={{ fill: "var(--lotus-pod)" }} />
          {FRONT.map(([r, l, w]) => (
            <path key={r} d={petal(l, w)} transform={`rotate(${r}) scale(1 0.92)`} fill="url(#bd-petal)" />
          ))}
        </g>
      </g>
    </symbol>
  );
}

/** A painterly lotus on a curved stem with two leaves, entering a 400×400 box from one corner.
 *  Lotus colours, a gold seed pod, Rust-to-Tan leaves, watercolour edges; a gold halo on the dark theme. */
export function CornerLotus({ from = "bottom-left", className = "", slice = false }: { from?: keyof typeof ENTRY; className?: string; slice?: boolean }) {
  return (
    <svg viewBox="0 0 400 400" preserveAspectRatio={slice ? "xMidYMid slice" : undefined} className={className} aria-hidden="true" focusable="false">
      <use href={`#bd-lotus-${from}`} />
    </svg>
  );
}
