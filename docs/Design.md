# Design

## Concept
**Lotus and alpona, editorial.** Alpona is the rice-paste floor art drawn at Bengali thresholds and festivals: pale single-stroke lines on an earthen floor, symmetrical, hand-made. The site borrows that line language (single strokes, petal curves, radial symmetry, lotus buds) and sets it on a calm editorial layout.

Feel: calm, warm, crafted. Generous margins. **One accent per screen**: at any scroll position, only one `accent` element should draw the eye.

## Palette (replaced 2026-12-09: five colours, two themes)

Use **only** these 5 colours, in both themes. No white, no black, no grey, no Tailwind defaults, no other hex. Soft tints exist only as `color-mix()` or opacity of these five. The old 27-colour palette is gone.

| Name | Token | Hex |
|---|---|---|
| Olive | `olive` | #6C714F |
| Rose | `rose` | #D2A7A7 |
| Rust | `rust` | #6D382B |
| Tan | `tan` | #A18261 |
| Maroon | `maroon` | #3D1515 |

**Honest tradeoff:** the light theme is a rosy mid-tone, not near-white, because white isn't in the palette. No lighter colour is added.

### Mix (60 / 30 / 10)
- 60% `bg` and `surface`, 30% `fg` and `muted`, 10% `accent` and decoration (`deco`, `deco-2`).

### Semantic tokens (components use only these)
Defined per theme in `app/globals.css` and exposed as Tailwind colours (`bg-bg`, `text-fg`, `border-line`, …). The five palette utilities exist but components may not use them (checked by `scripts/check-colors.mjs`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | Rose | Maroon | Page background |
| `surface` | Rose 88% + Tan | Maroon 88% + Rust | Cards, tags, frames |
| `fg` | Maroon | Rose | Body text, headings, links, primary button fill |
| `muted` | Maroon 85% + Rose | Rose 85% + Maroon | Secondary text, labels, captions |
| `accent` | Rust | Tan | Large text (24px+, or 18.66px bold), UI: focus ring, progress, underlines, borders. Never small text |
| `line` | Tan 60% + Rose | Rust 60% + Maroon | Hairlines, borders |
| `deco` | Olive | Olive | Line art, ornaments (decoration only) |
| `deco-2` | Tan | Rust | Secondary ornament strokes and fills (decoration only) |
| `lotus-*` | see Loading page lotus | | The loading lotus (3D and SVG) |

### Contrast (verified, WCAG 2.x; also enforced by `npm run lint`)
Mixes are `color-mix(in srgb, …)`, so the numbers are exact.

| Pair | Light | Dark | Allowed for |
|---|---|---|---|
| fg on bg | 7.46 | 7.46 | Body text (AAA) |
| fg on surface | 7.05 | 7.07 | Body text |
| muted on bg | 5.62 | 5.77 | Body text |
| muted on surface | 5.30 | 5.46 | Body text |
| bg on fg (primary button) | 7.46 | 7.46 | Body text |
| accent on bg | 4.37 | 4.47 | Large text and UI only (3:1) |
| accent on surface | 4.12 | 4.23 | Large text and UI only |
| deco on bg | 2.39 | 3.12 | Decoration only |
| deco-2 on bg | 1.67 | 1.71 | Decoration only |

- Body text pairs must be 4.5:1 or better: `scripts/check-colors.mjs` (run by `npm run lint` and before `npm run build`) recomputes the body-text pairs from `globals.css` and fails under 4.5. It also fails on any hex outside the five, on palette utilities in components, and on raw hex outside `app/globals.css`, `lib/palette.ts` (values for generated images and theme-color, checked equal to globals.css) and `app/icon.svg`.
- **Buttons:** labels are Lora 18px semibold, which is not "large" in WCAG terms, so the primary button is `fg` fill with `bg` text (7.46), not the accent; the accent is its hover ring.

### Theme
- Default follows `prefers-color-scheme`. A sun/moon toggle in the nav saves the choice in `localStorage` (`theme`). An inline script sets `html[data-theme]` before first paint (no flash) and keeps `<meta name="theme-color">` in step. Without JS, the CSS media query picks the theme.
- A theme change transitions background and text colour over 200ms; instant under reduced motion.

## Typography

### Faces
| Role | Font | Source | Use |
|---|---|---|---|
| Heading | Cormorant Garamond, weight 600 to 700 | `next/font/local`, Latin-subset woff2 in `fonts/cormorant-garamond/` | Hero name, section titles, card titles |
| Body | Lora, weight 400 (600 for emphasis, italic for captions) | `next/font/google` (self-hosted at build time) | Paragraphs, captions, nav, buttons, labels, tags |

- Cormorant has real capitals, so headings use normal mixed or title case ("Selected Work").
- Headings: Cormorant 600 by default, 700 allowed for extra weight. Never Cormorant for body text.
- Body: **Lora 18px, weight 400, line-height 1.7**, `fg` (Maroon in light, Rose in dark).
- Minimum size for any text, including captions and labels: **16px**. Tailwind's `text-xs` and `text-sm` are removed.
- Theme tokens: `--font-heading` (Cormorant) and `--font-body` (Lora), so `font-heading` / `font-body`.
- `font-synthesis: none`: both families ship real weights and italics.

### Font files
| File | Format | Weights | Size | Licence |
|---|---|---|---|---|
| `fonts/cormorant-garamond/CormorantGaramond-Latin-wght.woff2` | woff2 variable, Latin subset | wght 300 to 700 | 66.8 KB | SIL OFL 1.1 |
| `fonts/cormorant-garamond/CormorantGaramond-Italic-Latin-wght.woff2` | woff2 variable, Latin subset | wght 300 to 700 | 49.9 KB | SIL OFL 1.1 |
| Lora (normal + italic) | woff2, downloaded by `next/font/google` at build | variable 400 to 700 | managed by Next | SIL OFL 1.1 |

- Cormorant total: **116.6 KB**, under the 150 KB target. Made with `pyftsubset` (fonttools 4.69, brotli) from the variable TTFs, Google's "latin" unicode range, all layout features kept, full weight axis kept. Cormorant's OFL declares no Reserved Font Name, so a modified (subset) version is allowed.
- Originals stay in `fonts/cormorant-garamond/source/` (variable and static TTFs, README) with `OFL.txt` alongside. They are outside `public/` and not imported, so they are not in the build.
- Rebuild the subsets with:
  `pyftsubset <source TTF> --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" --layout-features='*' --flavor=woff2 --output-file=<out>.woff2`
- `next/font/google` fetches Lora during `npm run build`, so the build machine needs network access. No font request goes to Google at runtime.

### Scale (base 16px; tokens in `app/globals.css`)
| Token | Font | Size / line-height | Weight |
|---|---|---|---|
| `text-hero` | Cormorant | clamp(3rem, 8vw, 6rem) / 1.0 | 600 |
| `text-h2` | Cormorant | clamp(2.25rem, 4.5vw, 3.5rem) / 1.1 | 600 |
| `text-h3` | Cormorant | 1.75rem / 1.2 | 600 |
| `text-lead` | Lora | 1.375rem / 1.6 | 400 |
| `text-body` | Lora | 1.125rem (18px) / 1.7 | 400 |
| `text-meta` (caption, label, tag) | Lora | 1rem (16px) / 1.5 | 400, italic allowed |
| Button, nav | Lora | 1.125rem (18px) / 1 | 600 |

- Measure: body max ~65 characters.
- No all-caps tracked labels by default. For emphasis use italic or weight 600.

### `/type-specimen` page
`app/type-specimen/page.dev.tsx`. Unlinked, `robots: noindex, nofollow`, excluded from the sitemap. Dev only: available in `npm run dev`, left out of the production build. Shows:
- Hero name and section titles in plain Cormorant Garamond 600, in `fg`, in both themes.
- A short note that letter ornaments are deferred.
- Body comparison: Lora (chosen) and Source Serif 4 (alternative, loaded only on this page) at 17, 18 and 20px, weight 400, line-height 1.7, plus italic and 600.
- UI primitives: caption, buttons, link, tags, plain section heading.

Keep or delete after the body font is confirmed: TODO: ask Vedii.

## Spacing and layout
- 4px base grid. Steps: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Container max width 1120px. Side padding 24px mobile, 48px desktop.
- Section vertical padding: 128px desktop, 80px mobile (generous margins).
- Editorial grid: 12 columns desktop. Text usually spans columns 1 to 7, figures 8 to 12. Single column on mobile.

## Radii
- `sm` 4px: tags
- `md` 12px: cards, images
- `full`: buttons, pills

## Borders and shadows
- 1px `line` borders. At most one soft shadow: `0 1px 2px` Maroon at 10% (`color-mix`).
- No glow, no coloured shadows, no gradients on text.

## Component styles
- **Button primary:** `fg` fill, `bg` text (7.46), Lora 18px weight 600, padding 14px 24px, radius full. Hover: 2px `accent` ring. Focus: 2px `accent` outline, 3px offset.
- **Button secondary:** transparent, 1px `fg` border, `fg` text. Hover: `surface` fill.
- **Link:** `fg` text, 1px underline, offset 4px. Hover: `accent` underline.
- **Tag / stack chip:** `surface` fill, `fg` text, radius sm, Lora 16px.
- **Small labels (eyebrows):** `muted`, never `accent` (too little contrast at 16px).
- **Large numerals and the loading prompt:** `accent` (large text).
- **Section divider:** `deco` alpona line, 1px, drawn on scroll; `deco-2` fills.
- **Theme toggle:** sun/moon icon button in the nav, 44px target, `fg` icon, `accent` focus ring.

## Imagery
- Portrait: natural light, no filters, on a `surface` frame.
- Screenshots: `line`-bordered frame, radius md, Lora italic caption (16px).
- Illustrations: SVG only. `deco` line colour plus at most one `deco-2` fill.

## Loading page lotus (Phase 8, reworked 2026-12-09)
Our own procedural lotus, after two reference images Vedii gave (a pearl-white lotus with gold rims, a pink lotus with layered petals). Not copied from either.

- **First paint:** the `bg` overlay with a tiny pulsing `accent` ring in the centre, until the 3D bud is ready (about 0.5 to 1s).
- **Layout:** full-screen `bg` overlay, lotus centred in a square box of `min(78vw, 56svh, 34rem)`. A soft elliptical shadow (`--lotus-shadow`, a `color-mix`) sits under it. "Scroll To Load More" near the bottom centre, Skip bottom right.
- **Shape, five layers, outside in:** 4 broad base petals lying nearly flat; 6 large cupped petals leaning out; 6 mid petals more upright; 5 tall inner petals nearly closed; a small closed bud in the centre. Each layer is offset by half a step so petals interleave. Match the pink reference lotus, not a star or a lily.
- **Petal (reworked 2026-12-09, after Vedii's video review: the first version read as flat pointy stars):** a smooth, broad, cupped ovate petal from a parametric surface, 24 segments along the length and 12 across. Width profile is a superellipse, widest at about 40% of the length, with a rounded, softly pointed tip and a narrow base. A real cup across the width and a lengthwise curve: outer layers lie nearly flat with a slight tip curl out; inner layers curve in and stay upright. Smooth shading (computed vertex normals).
- **Centre:** a small stamen crown around the bud, visible once open, and a warm glow (the `--lotus-pearl` light) that grows with the fill.
- **Colour (five-colour palette, 2026-12-09; tokens `--lotus-*`, read live by the 3D worker on theme change):**
  - **Light (on Rose):** bud before the fill Tan 75% + Rose; base Maroon 50% + Rust; tip Rose 55% + Tan, warming toward Tan at the very tip; so the petals stand out darker than the Rose background. Pearl Tan with a Tan-to-Rose glow; seed pod (stamen crown) Olive; lights tinted Rose; shadow Maroon at 16%.
  - **Dark (on Maroon):** bud Rose 70% + Tan; base Rust; tip Rose; pearl Tan, glow Tan to Rose; seed pod Olive; lights tinted Rose; shadow Rust at 40%.
  - A colour front rises from base to tip, outer layers first; one soft darker midrib streak; a fresnel brightening toward Rose at grazing angles. No dark edge shading.
- **No outlines (2026-12-09):** no rim, edge or outline lines on the petals, in 3D or SVG.
- **3D material:** `MeshStandardMaterial`, opaque (opacity 1, depth write on, so no sorting seams between overlapping petals), satin roughness 0.6, no hard speculars, smooth vertex normals, 24×12 segments. Hemisphere, key and a gentle rim light, plus the warm centre light. Antialiasing on, devicePixelRatio capped at 2. No environment map.
- **Pearl (detailed 2026-12-09; colours from the five-colour palette):** the visual anchor the petals orbit, at the centre, about the size of the centre bud. A smooth sphere (radius 0.11, 32×24 segments) in `--lotus-pearl` (Tan), lit from inside by a soft `--lotus-glow` emissive; around it a radial glow sprite from `--lotus-pearl` to `--lotus-glow` to transparent, drawn in code. No outline, no hard edge. Very slow 4s pulse. Every petal's ellipse is centred on it; petals pass in front of and behind it, nearer ones larger and brighter, farther ones smaller and softer.
- **Orbit:** each petal on its own ellipse (semi-major about 1.3 to 2.3 lotus radii, flattened 35 to 70%, own tilt and phase): a soft halo or galaxy around the pearl. The 3D canvas covers the whole viewport square during the orbit so petals are never cut at a box edge.
- **SVG fallback (never shown to capable browsers; no strokes since 2026-12-09: smooth gradient fills only, the burst cloud turns around a pearl circle as its orbit):** the same five layers in a three-quarter side view, each petal a teardrop path with a linear gradient (`--lotus-base` to `--lotus-tip`) over a pearl base and a Pomelo Olive hairline stroke.
- **Prompt:** "Scroll To Load More" in Cormorant Garamond italic, `accent` at 1.5rem (24px: large text, 4.37 light / 4.47 dark); Skip in `fg`, with a small chevron below. A real button.
- **One accent per screen:** the overlay is its own screen; the lotus is the accent.

## Open design questions
- Body font: Lora confirmed, or switch to Source Serif 4 after comparing on `/type-specimen`?
- Roles for the 12 reserved colours, or leave them unused.

## Deferred: letter ornaments (revisit after launch)

(Colour names below are from the old palette; with the five-colour palette, Petal Dust and Powder Rose read as `deco` and `deco-2`.)

> **Status: deferred (2026-12-09).** Not in any phase, task or "done when" check. Headings are plain Cormorant Garamond 600. The code is kept in the repo, unused: `components/illustrations/ornaments.tsx`, `components/typography/OrnamentedHeading.tsx`, `content/ornaments.ts`. The spec below is kept as it was when shelved, so the feature can be picked up again. If it is revisited, the artwork stays our own, never copied from the reference image.
>
> Not affected: the loading-page lotus, the alpona section dividers and the My Story vine with one lotus per chapter all stay in the plan.


Small hand-drawn ornaments live inside a few headline letters, and a small flourish sits above the hero name. All artwork is our own lotus and alpona line art. Do not trace or copy the reference image, and do not imitate any existing font's ornament artwork.

### Ornament set
All are single-stroke SVG paths on a 24×24 viewBox (flourish: 120×24), stroke only, round caps and joins, no fill except where noted. Stored in `components/illustrations/ornaments.tsx` (one file, five exports). Colour comes from `currentColor`, so set it with a `text-*` class. `Flourish` fills its wrapper's width; the wrapper sets the 50% / 400px limit.

| ID | Name | Drawing | Default colour |
|---|---|---|---|
| `bud` | Lotus bud | Three petal curves rising from one point; centre petal taller. One path. | Petal Dust |
| `bloom` | Five-petal flower | Five identical petal curves in radial symmetry around a small open circle (bindu). | Petal Dust, optional Powder Rose fill at 40% opacity |
| `tendril` | Vine tendril | A single S-curve ending in a spiral, with one small petal-shaped leaf on the curve. | Powder Rose |
| `bindu` | Alpona dot-curl | A dot with a short spiral unwinding from it. Smallest ornament, used as a filler. | Petal Dust |
| `flourish` | Title flourish | Horizontally mirrored alpona sweep: two petal-curve arms from a central small lotus. Radial and mirror symmetry. | Petal Dust |

### Sizes
Sizes are in `em` so ornaments scale with the heading. Component defaults (used outside headings):
| Ornament | Default size | Stroke |
|---|---|---|
| `bud` | 0.22em | 1.25px (`vector-effect: non-scaling-stroke`) |
| `bloom` | 0.20em | 1.25px |
| `tendril` | 0.32em | 1px |
| `bindu` | 0.10em | 1px |
| `flourish` | 50% of the hero name width, max 400px (240px below 640px) | 1.5px default; 2px above the hero name |

Inside headings, `OrnamentedHeading` uses the per-letter size from the placement map. Strokes: **1.5px** for hero-name ornaments (2px flourish), **1.25px** for section titles.

**Visibility rule (retuned 2026-12-09):** an ornament shows only where it renders at **8px or more** *and* keeps **at least a 1px gap** between its stroke and the letter outline. Heading sizes are viewport-based, so the rule becomes a breakpoint per heading. The mobile fallback still applies on top: hero shows the flourish plus its first ornament only, below 640px.

| Ornament | Heading size range | Rendered size | Gap to outline | Shows |
|---|---|---|---|---|
| V bud (hero) | 48 to 96px | 16 to 33px | 2.1 to 4.9px | Always |
| d bloom (hero) | 51px at 640px wide, up to 96px | 10 to 19px | 1.0 to 2.6px | From 640px (also the mobile fallback) |
| o bloom (h2) | 36 to 56px | 7.6 to 11.8px | 0.6 to 1.3px | From 1080px wide, where h2 ≥ 48.5px gives a 1px gap |

### Positions
- One placement map for Cormorant Garamond 600: `content/ornaments.ts`. Each mapped letter has an ornament, a centre (x, y as % of the letter's box), a size in em and an optional rotation.
- `components/typography/OrnamentedHeading.tsx` wraps each chosen letter in a `position: relative` span and places the `aria-hidden` SVG inside it. Screen readers read a visually hidden copy of the plain text, and the letter-split copy is `aria-hidden`, so the word is never spelled out letter by letter.
- The letter wrapper is forced to line-height 1, so a letter's box is always advance width × 1em and the map's y% holds at every heading size (h2 has line-height 1.1).
- **How placements are measured:** each letter is rendered in Cormorant 600 at 400px. Its counter is extracted from the pixels (for V, the notch closed at cap height) to get the largest circle that fits and its centre. Then the ornament's actual SVG path is traced against the outline to find the largest size that keeps a set clearance. Clearance = distance from the stroke centreline to the nearest outline pixel, in em. Gap in px = clearance × font size − half the stroke.

| Letter | Ornament | x, y | Size | Clearance | Counter | Notes |
|---|---|---|---|---|---|---|
| `V` | bud | 55%, 28.5% | 0.34em | 0.059em | notch: largest circle r 0.136em at 54.5%, 33.5% | 2× the previous size; fits up to 0.43em. Shifted right because the left stroke is the thick one |
| `d` | bloom | 45.6%, 61% | 0.20em | 0.035em | bowl: r 0.111em at 45.6%, 60.5% (0.22 × 0.34em) | Centre of the bowl (was 36%, off-centre). 0.20em is the largest that clears the bowl's sides, so 1.4×, not 2× |
| `o` | bloom | 49.5%, 62.5% | 0.21em | 0.034em | counter: r 0.113em at 49.5%, 61.3% (0.23 × 0.37em) | 1.4×. 1.5× (0.225em) leaves under 1px at h2 size, i.e. visually touching |

- Not usable in Cormorant: the eye of `e` (too small, an ornament reads as punctuation) and the inside of stems (too thin). Use bowls and counters (d, o, b, p, q, D, O, P) and the V notch. Add letters to the map when the real name and titles are known.
- **Hero name:** flourish (50% of the name width) centred above the name (gap 0.12em), plus ornaments on **2 to 3 letters**. Sample "Vedii": bud in `V`, bloom in `d`. Final letters: TODO, after Vedii confirms the full name.
- **Section titles (H2):** **1 ornament per title**, on one letter ("Selected Work": the `o`; "My Story": the `o`). No flourish.
- Nowhere else: not on H3, body, buttons, nav or footer.
- Ornaments never overlap a neighbouring letter and never cross the letter's outline.
- One accent per screen still applies: ornaments count as the screen's rose accent.

### Animation
Stroke-draw on `stroke-dashoffset` (details and timing in `Motion.md`):
- Hero: after the name appears, the flourish draws, then letter ornaments draw one after another.
- Section titles: the ornament draws once when the title enters the viewport.

### Fallbacks
| Condition | Behaviour |
|---|---|
| Mobile (<640px) | Hero: flourish (max 240px) + the first letter ornament only. Section titles: ornaments hidden below 1080px by the visibility rule above. Built in Phase 2. |
| `prefers-reduced-motion` | Ornaments shown fully drawn and static. No stroke animation. |
| No JavaScript | SVGs are server-rendered fully drawn. JS only adds the dash animation after hydration. |
| Forced colours / high contrast | Ornaments hidden (`@media (forced-colors: active)`). |
| Font not loaded (fallback font) | Ornaments hidden until Cormorant is ready (`document.fonts` check), since placements are tuned to its letter shapes. Phase 3. |
| Print | Static, fully drawn, Petal Dust. |
| Screen readers | Ornament SVGs and the letter-split copy are `aria-hidden`; a visually hidden plain-text copy carries the heading. Built in Phase 2. Spot check with VoiceOver/NVDA in Phase 6. |
