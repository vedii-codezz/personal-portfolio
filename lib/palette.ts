// The five site colours as values, for places that can't read CSS variables: generated images
// (apple-icon, opengraph-image) and <meta name="theme-color">. The source of truth is the @theme block in
// app/globals.css; scripts/check-colors.mjs fails the lint and build if these drift from it.
export const PALETTE = {
  rose: "#D2A7A7",
  rust: "#6D382B",
  tan: "#A18261",
  maroon: "#3D1515",
  gold: "#D39237",
} as const;
