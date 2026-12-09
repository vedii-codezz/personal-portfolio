// DEFERRED (2026-12-09): letter ornaments are shelved until after launch; this file is kept, unused.
// See docs/Design.md, "Deferred: letter ornaments".
// Letter-ornament placements for Cormorant Garamond (weight 600), the only heading font.
// x / y: the ornament's centre, as % of the letter's box (advance width × 1em; OrnamentedHeading
// forces line-height 1 on the letter so the map holds at every heading size).
// size: ornament width and height in em of the heading. rotate: degrees.
//
// Measured, not eyeballed: each letter was rendered at 400px, its counter extracted from the pixels,
// and the ornament's real path traced against the outline (docs/Design.md, "Positions").
// clearance = distance from the stroke centreline to the nearest outline pixel, in em.
//
// Not usable in Cormorant: the eye of `e` (too small, ornaments read as punctuation) and the
// insides of stems (too thin). Prefer bowls and counters (d, o, b, p, q, D, O, P) and the V notch.

export type OrnamentName = "bud" | "bloom" | "tendril" | "bindu";

export type Placement = {
  ornament: OrnamentName;
  x: number;
  y: number;
  size: number;
  rotate?: number;
};

export const placements: Record<string, Placement> = {
  // stands in the notch, base towards the vertex; clearance 0.059em (fits up to 0.43em)
  V: { ornament: "bud", x: 55, y: 28.5, size: 0.34 },
  // centre of the bowl; 0.20em is the largest that keeps clear of the bowl's sides (0.035em)
  d: { ornament: "bloom", x: 45.6, y: 61, size: 0.2 },
  // centre of the counter; 0.21em keeps a 1px gap at h2 size (0.034em). 0.225em would touch.
  o: { ornament: "bloom", x: 49.5, y: 62.5, size: 0.21 },
};

// Which letters carry ornaments, by index, and where they may show.
// Rule: an ornament shows only where it renders at 8px+ AND keeps a 1px+ gap between its stroke
// and the outline. Heading sizes are vw-based, so that becomes a viewport breakpoint:
// - hero: first ornament always (V bud: 16px, 2px gap at the 48px minimum); others from 640px
//   (d bloom: 1.04px gap at 51px). `hideBelow` unset keeps that default.
// - h2: the o bloom needs h2 >= 48.5px for a 1px gap, i.e. viewport >= 1080px.
// shortcut: sample name until the full name is confirmed (docs/Content.md, TODO: ask Vedii).
export const headingOrnaments = {
  hero: { text: "Vedii", at: [0, 2], strokeWidth: 1.5 },
  selectedWork: { text: "Selected Work", at: [10], hideBelow: "max-[1079px]:hidden" },
  myStory: { text: "My Story", at: [5], hideBelow: "max-[1079px]:hidden" },
};
