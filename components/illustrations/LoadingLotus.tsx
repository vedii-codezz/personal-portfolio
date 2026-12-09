import type { CSSProperties } from "react";

// The loading page's SVG lotus, the fallback for the 3D one (lotus.worker.ts): the same five layers,
// seen from the front, smooth gradient fills, no strokes. CSS (app/globals.css, "Loading page") opens it,
// fills it, bursts it and turns the burst cloud around the pearl, per petal, from the CSS variables set
// here. Its default (no animation) is the open, coloured lotus, which is also the reduced-motion still.
// Server component: no client JS.

// Outside in. a: open angles in degrees from upright, l: length, w: half width.
const LAYERS = [
  { a: [-84, 84, -68, 68], l: 104, w: 30 },
  { a: [-62, 62, -40, 40, -16, 16], l: 112, w: 27 },
  { a: [-46, 46, -28, 28, -9, 9], l: 96, w: 23 },
  { a: [-24, 24, -12, 12, 0], l: 82, w: 19 },
  { a: [-7, 7, 0], l: 40, w: 13 },
];

// Pointed teardrop pointing up from its base at (0, 0): widest low, sharp tip.
const petal = (l: number, w: number) =>
  `M0 0C${w * 1.15} ${-l * 0.12} ${w * 0.95} ${-l * 0.62} 0 ${-l}C${-w * 0.95} ${-l * 0.62} ${-w * 1.15} ${-l * 0.12} 0 0Z`;

// colours from the theme's --lotus-* tokens (app/globals.css), so the fallback follows light and dark
const stop = (offset: number, token: string, opacity = 1) => <stop offset={offset} style={{ stopColor: `var(--lotus-${token})`, stopOpacity: opacity }} />;

// Stamen crown: small anthers fanning above the centre (dots only: no strokes).
const STAMENS = [-20, -14, -8, -3, 3, 8, 14, 20].map((x) => [x, -24 - (20 - Math.abs(x)) * 0.35]);

export function LoadingLotus() {
  let n = 0;
  return (
    <svg viewBox="-130 -170 260 260" className="lotus-svg absolute inset-0 size-full overflow-visible" aria-hidden="true" focusable="false">
      <defs>
        {LAYERS.map((layer, i) => (
          <path key={i} id={`lotus-p${i}`} d={petal(layer.l, layer.w)} />
        ))}
        {/* before the fill: the bud colour */}
        <linearGradient id="lotus-pearl" x1="0" y1="1" x2="0" y2="0">
          {stop(0, "bud")}
          {stop(1, "bud", 0.85)}
        </linearGradient>
        {/* base (Shade/Deep) → body (Wine) → tip (Blush); the inner layers end in the sheen */}
        <linearGradient id="lotus-rose" x1="0" y1="1" x2="0" y2="0">
          {stop(0, "base")}
          {stop(0.4, "body")}
          {stop(1, "tip")}
        </linearGradient>
        <linearGradient id="lotus-rose-inner" x1="0" y1="1" x2="0" y2="0">
          {stop(0, "base")}
          {stop(0.35, "body")}
          {stop(0.8, "tip")}
          {stop(1, "sheen")}
        </linearGradient>
        <radialGradient id="lotus-pearl-glow">
          {stop(0, "pearl")}
          {stop(0.25, "glow", 0.85)}
          {stop(0.55, "glow", 0.4)}
          {stop(1, "glow", 0)}
        </radialGradient>
        <radialGradient id="lotus-glow">
          {stop(0, "pearl", 0.8)}
          {stop(1, "pearl", 0)}
        </radialGradient>
      </defs>
      <g className="lotus-breathe">
        {LAYERS.map((layer, i) => (
          <g key={i} style={{ "--layer": i } as CSSProperties}>
            {i === 2 && <circle className="lotus-glow" cx="0" cy="-22" r="46" fill="url(#lotus-glow)" />}
            {i === 3 && (
              <g className="lotus-crown fill-[var(--lotus-pod)]">
                {STAMENS.map(([x, y]) => (
                  <circle key={x} cx={x} cy={y} r="2.2" />
                ))}
              </g>
            )}
            {layer.a.map((a) => {
              const k = n++;
              // burst: each petal flies out in its own direction (golden-angle spread, all the way round the
              // pearl) by its own distance, with its own spin; the stage then turns the cloud (its orbit)
              const style = { "--a": `${a}deg`, "--o": `${(k * 137.5) % 360}deg`, "--d": `${-95 - ((k * 37) % 5) * 16}px`, "--s": `${(((k * 53) % 7) - 3) * 55}deg` };
              return (
                <g key={a} className="lotus-petal" style={style as CSSProperties}>
                  <use href={`#lotus-p${i}`} fill="url(#lotus-pearl)" />
                  <use href={`#lotus-p${i}`} className="lotus-tint" fill={i > 2 ? "url(#lotus-rose-inner)" : "url(#lotus-rose)"} />
                </g>
              );
            })}
          </g>
        ))}
      </g>
      {/* the pearl: appears with the burst; the petals orbit it. The group follows the pointer (pearl-follow-svg.ts) */}
      <g className="lotus-pearl-follow">
        <circle className="lotus-pearl" cx="0" cy="0" r="34" fill="url(#lotus-pearl-glow)" />
      </g>
    </svg>
  );
}
