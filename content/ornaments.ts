// Letter-ornament placements for Cormorant Garamond (weight 600), the only heading font.
// x / y: the ornament's centre, as % of the letter's inline box (width × line box height).
// size: ornament width and height in em of the heading. rotate: degrees.
// Tuned on /type-specimen at hero and h2 sizes. Add letters here as real headings need them.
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
  // bud stands in the notch, base towards the vertex; the V's thick left stroke shifts the space right
  V: { ornament: "bud", x: 54, y: 32, size: 0.17 },
  d: { ornament: "bloom", x: 36, y: 62, size: 0.14 },
  // 0.15em keeps it at 8px+ at desktop h2 size
  o: { ornament: "bloom", x: 50, y: 64, size: 0.15 },
};

// Which letters carry ornaments, by index. The first index is the one kept on mobile;
// mobile: false drops them all below 640px (h2 blooms would be ~5px there).
// shortcut: sample name until the full name is confirmed (docs/Content.md, TODO: ask Vedii).
export const headingOrnaments = {
  hero: { text: "Vedii", at: [0, 2] },
  selectedWork: { text: "Selected Work", at: [10], mobile: false },
  myStory: { text: "My Story", at: [5], mobile: false },
};
