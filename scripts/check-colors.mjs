// Colour check, run by `npm run lint` and before `npm run build` (no dependencies). Fails when:
// - a body-text pair (docs/Design.md, contrast table) falls under 4.5:1 in either theme, also over the parchment
//   grain at its peak alpha, or the light-theme accent under 3:1;
// - the @theme palette isn't exactly the five colours, or lib/palette.ts drifts from it; Olive appears anywhere;
// - a lotus-only colour is used as text;
// - a hex outside the five appears anywhere, or any hex outside the allowed files;
// - a component uses a palette utility (bg-rose …) instead of a semantic token, or an rgb()/hsl() literal.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const FIVE = { rose: "#D2A7A7", rust: "#6D382B", tan: "#A18261", maroon: "#3D1515", gold: "#D39237" };
const LOTUS = ["#4E1221", "#5D2222", "#621841", "#AB6068"]; // lotus and backdrop drawings only, defined in globals.css
const HEX_ALLOWED = new Set(["app/globals.css", "lib/palette.ts", "app/icon.svg", "scripts/check-colors.mjs"]);
const errors = [];
const css = readFileSync("app/globals.css", "utf8");

// 1. The palette is the five, here and in lib/palette.ts.
const themeHex = Object.fromEntries([...css.matchAll(/--color-([a-z]+):\s*(#[0-9a-fA-F]{6})/g)].map((m) => [m[1], m[2].toUpperCase()]));
const paletteTs = readFileSync("lib/palette.ts", "utf8");
const tsHex = Object.fromEntries([...paletteTs.matchAll(/([a-z]+):\s*"(#[0-9a-fA-F]{6})"/g)].map((m) => [m[1], m[2].toUpperCase()]));
for (const [name, hex] of Object.entries(FIVE)) {
  if (themeHex[name] !== hex) errors.push(`globals.css: --color-${name} should be ${hex}, is ${themeHex[name]}`);
  if (tsHex[name] !== hex) errors.push(`lib/palette.ts: ${name} should be ${hex}, is ${tsHex[name]}`);
}
for (const name of Object.keys(themeHex)) if (!(name in FIVE)) errors.push(`globals.css: extra palette colour --color-${name}`);

// 2. Contrast of the semantic pairs, per theme, from the variables as written in globals.css.
const block = (selector) => {
  const i = css.indexOf(selector + " {");
  if (i < 0) throw new Error(`no ${selector} block in globals.css`);
  const body = css.slice(i, css.indexOf("}", i));
  return Object.fromEntries([...body.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]));
};
const rgb = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
function resolve(value, vars) {
  value = value.trim();
  if (/^#[0-9a-fA-F]{6}$/.test(value)) return rgb(value);
  let m = value.match(/^var\((--[a-z0-9-]+)\)$/);
  if (m) return m[1].startsWith("--color-") ? rgb(themeHex[m[1].slice(8)]) : resolve(vars[m[1]], vars);
  m = value.match(/^color-mix\(in srgb,\s*(var\([^)]+\))\s+(\d+)%,\s*(var\([^)]+\))\)$/);
  if (m) {
    const [a, p, b] = [resolve(m[1], vars), Number(m[2]) / 100, resolve(m[3], vars)];
    return a.map((x, i) => x * p + b[i] * (1 - p));
  }
  throw new Error(`can't resolve colour: ${value}`);
}
const lum = (c) => {
  const [r, g, b] = c.map((x) => {
    x /= 255;
    return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const light = block(":root");
const themes = { light, dark: { ...light, ...block(':root[data-theme="dark"]') } };
// "--grain" is the worst grain pixel: bg mixed with paper-a at the grain's peak alpha (--paper-alpha)
const alpha = Number(light["--paper-alpha"]);
if (!(alpha > 0 && alpha <= 0.15)) errors.push(`--paper-alpha should be a number up to 0.15, is ${light["--paper-alpha"]}`);
const accentMin = { light: 3, dark: 4.5 }; // light: Rust is large text and UI only; dark: Gold may be any text
const PAIRS = (theme) => [
  ...["--fg", "--muted", "--action"].flatMap((t) => ["--bg", "--surface", "--grain"].map((b) => [t, b, 4.5, "body"])),
  ["--bg", "--action", 4.5, "body (button)"],
  ...["--bg", "--surface", "--grain"].map((b) => ["--accent", b, accentMin[theme], theme === "light" ? "large text, UI" : "text"]),
];
const rows = [];
for (const [theme, vars] of Object.entries(themes)) {
  const col = (v) => (v === "--grain" ? resolve(vars["--bg"], vars).map((x, i) => x * (1 - alpha) + resolve(vars["--paper-a"], vars)[i] * alpha) : resolve(vars[v], vars));
  for (const [fg, bg, min, use] of PAIRS(theme)) {
    const r = ratio(col(fg), col(bg));
    rows.push(`${theme.padEnd(6)} ${fg.slice(2).padEnd(7)} on ${bg.slice(2).padEnd(8)} ${r.toFixed(2).padStart(5)}  (${use}, min ${min})`);
    if (r < min) errors.push(`${theme}: ${fg} on ${bg} is ${r.toFixed(2)}:1, under ${min}:1 (${use})`);
  }
}

// 3. Stray colours in source files.
const walk = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
const files = ["app", "components", "content", "lib", "scripts"].flatMap(walk).filter((f) => /\.(tsx?|css|svg|mjs)$/.test(f));
const fiveHex = new Set(Object.values(FIVE));
const lotusHex = new Set(LOTUS);
for (const f of files) {
  const src = readFileSync(f, "utf8");
  for (const [hex] of src.matchAll(/#[0-9a-fA-F]{6}\b/g)) {
    if (!HEX_ALLOWED.has(f)) errors.push(`${f}: raw hex ${hex} (use a semantic token)`);
    else if (lotusHex.has(hex.toUpperCase())) {
      if (f !== "app/globals.css" && f !== "scripts/check-colors.mjs") errors.push(`${f}: lotus colour ${hex} belongs in globals.css only`);
    } else if (!fiveHex.has(hex.toUpperCase())) errors.push(`${f}: ${hex} is not one of the five colours`);
  }
  if (/\.(tsx?)$/.test(f) && f !== "lib/palette.ts") {
    for (const [u] of src.matchAll(/\b(?:bg|text|border|fill|stroke|outline|decoration|ring|from|to|via|marker:text)-(?:rose|rust|tan|maroon|gold)\b/g))
      errors.push(`${f}: palette utility "${u}" (use bg, surface, fg, muted, action, accent, line, deco, deco-2)`);
  }
  if (f !== "scripts/check-colors.mjs" && /\b(?:rgba?|hsla?)\(\s*\d/.test(src)) errors.push(`${f}: rgb()/hsl() literal`);
  if (f !== "scripts/check-colors.mjs" && /olive|6C714F/i.test(src)) errors.push(`${f}: Olive was removed from the palette`);
  if (/\btext-\[var\(--lotus|(?<![\w-])color:\s*var\(--lotus/.test(src)) errors.push(`${f}: lotus colours are never text`);
  if (/\.css$/.test(f) && /:\s*(?:white|black|gr[ae]y)\b/.test(src)) errors.push(`${f}: named colour (white/black/grey)`);
}

console.log("Contrast (WCAG 2.x):\n" + rows.join("\n"));
if (errors.length) {
  console.error("\nColour check failed:\n- " + errors.join("\n- "));
  process.exit(1);
}
console.log("\nColour check passed: five colours, semantic tokens, body text 4.5:1 or better (also over the grain).");
