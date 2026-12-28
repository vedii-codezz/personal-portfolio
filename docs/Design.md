# Design

## Concept
**Lotus and alpona, editorial.** Alpona is the rice-paste floor art drawn at Bengali thresholds and festivals: pale single-stroke lines on an earthen floor, symmetrical, hand-made. The site borrows that line language (single strokes, petal curves, radial symmetry, lotus buds) and sets it on a calm editorial layout.

Feel: calm, warm, crafted. Generous margins. **One accent per screen**: at any scroll position, only one `accent` element should draw the eye.

## Palette (updated 2026-12-10: Olive removed, Gold added; two themes)

Use **only** these 5 site colours, in both themes. No white, no black, no grey, no Tailwind defaults, no other hex. Soft tints exist only as `color-mix()` or opacity of these. Olive (#6C714F) is gone everywhere.

| Name | Token | Hex |
|---|---|---|
| Rose | `rose` | #D2A7A7 |
| Rust | `rust` | #6D382B |
| Tan | `tan` | #A18261 |
| Maroon | `maroon` | #3D1515 |
| Gold | `gold` | #D39237 |

**Vedii's V2 handbook (2026-12-10) mapping:** the handbook's Ivory, Champagne and Burgundy hexes are **not** added. Ivory maps to Rose, Champagne to Tan, Burgundy to Maroon.

**Gold:** on the dark theme it may be large text, links, buttons and accents (6.03:1 on Maroon). On the light theme it is decoration only (1.24:1 on Rose); light-theme text accents are Maroon or Rust.

**Lotus-only colours** (never text; only the lotus and backdrop drawings; plain CSS variables, not Tailwind colours):

| Name | Variable | Hex | Role |
|---|---|---|---|
| Shade | `--lotus-shade` | #4E1221 | Petal base, shadows |
| Deep | `--lotus-deep` | #5D2222 | Petal base, shadows |
| Wine | `--lotus-wine` | #621841 | Petal body |
| Blush | `--lotus-blush` | #AB6068 | Tips, highlights |

**Honest tradeoff:** the light theme is a rosy mid-tone, not near-white, because white isn't in the palette. No lighter colour is added.

### Mix (60 / 30 / 10)
- 60% `bg` and `surface`, 30% `fg` and `muted`, 10% `accent`, `action` and decoration (`deco`, `deco-2`).

### Semantic tokens (components use only these)
Defined per theme in `app/globals.css` and exposed as Tailwind colours (`bg-bg`, `text-fg`, `border-line`, …). The palette utilities exist but components may not use them (checked by `scripts/check-colors.mjs`).

| Token | Light | Dark | Use |
|---|---|---|---|
| `bg` | Rose | Maroon | Page background |
| `surface` | Rose 88% + Tan | Maroon 88% + Rust | Cards, tags, frames |
| `fg` | Maroon | Rose | Body text, headings |
| `muted` | Maroon 85% + Rose | Rose 85% + Maroon | Secondary text, labels, captions |
| `action` | Maroon | Gold | Link text, primary button fill (button text is `bg`) |
| `accent` | Rust | Gold | Light: large text (24px+, or 18.66px bold) and UI only. Dark: may be any text (6.03). Focus ring, progress, underlines |
| `line` | Tan 60% + Rose | Rust 60% + Maroon | Hairlines, borders |
| `deco` | Rust | Gold | Line art: alpona, vine, ornaments (decoration only) |
| `deco-2` | Gold | Tan | Secondary ornament fills, vine blossoms (decoration only) |
| `lotus-*` | see Loading page lotus | | The lotus (3D and SVG) and backdrops |

### Contrast (verified, WCAG 2.x; also enforced by `npm run lint`)
Mixes are `color-mix(in srgb, …)`, so the numbers are exact. Text sits on solid `bg` or `surface` only (the parchment grain was removed in V2 Phase 01).

| Pair | Light | Dark | Allowed for |
|---|---|---|---|
| fg on bg / surface | 7.46 / 7.05 | 7.46 / 7.07 | Body text (AAA) |
| muted on bg / surface | 5.62 / 5.30 | 5.77 / 5.46 | Body text, labels |
| action on bg / surface | 7.46 / 7.05 | 6.03 / 5.71 | Body text, links |
| bg on action (primary button) | 7.46 | 6.03 | Body text |
| accent on bg / surface | 4.37 / 4.12 | 6.03 / 5.71 | Light: large text and UI (3:1). Dark: body text |
| deco on bg | 4.37 | 6.03 | Decoration only |
| deco-2 on bg | 1.24 | 4.47 | Decoration only |

- Body text pairs must be 4.5:1 or better: `scripts/check-colors.mjs` (run by `npm run lint` and before `npm run build`) recomputes every pair above from `globals.css` and fails under 4.5 (accent in light under 3). It also fails on any hex outside the five site colours and four lotus colours, on Olive, on palette utilities in components, on lotus colours used as text, and on raw hex outside `app/globals.css`, `lib/palette.ts` and `app/icon.svg`.
- **Buttons:** labels are Lora semibold at body size, not "large" in WCAG terms, so the primary button is `action` fill with `bg` text (7.46 light, 6.03 dark); the accent is its hover ring.
- **No texture or backdrop sits under any text** (V2 Phase 01): the corner lotuses and vine frames sit in the margins and corners, the work wash behind the visual only. Verified on screenshots by sampling each text box's background with the text hidden.

### Theme
- Default follows `prefers-color-scheme`. A sun/moon toggle in the nav saves the choice in `localStorage` (`theme`). An inline script sets `html[data-theme]` before first paint (no flash) and keeps `<meta name="theme-color">` in step. Without JS, the CSS media query picks the theme.
- **Theme change: lotus-bloom reveal (2026-12-10, replaces the 200ms colour ease).** The new theme opens outward from the toggle's centre in the shape of a lotus (timing in `Motion.md`); the old theme stays visible until the bloom covers it.
  - **Shape (our own drawing, `--bloom-mask` in `globals.css`):** two rings of 8 petals, the outer ring offset half a step. Each petal is one of two slightly different hand-drawn shapes, with its own small rotation and size, so the edge is irregular and organic, not a geometric star. A soft disc fills the centre; a trailing circle fills the gaps between petals at the end, so the page is always fully covered. No filter (an `feTurbulence` mask would be re-rasterised at up to about 4000px every frame).
  - **Ripple:** one thin 2px ring just ahead of the petal tips, fading out. Colour `--ripple`, read from the theme being covered: on Rose a Rust ring (Rust 55%), on Maroon a Gold ring (Gold 40%). Decoration only.

## Typography

### Faces
| Role | Font | Source | Use |
|---|---|---|---|
| Display (V2 Phase 01) | Bodoni Moda, weight 600, latin | `next/font/google` (self-hosted at build time) | The hero name only |
| Heading | Cormorant Garamond, weight 600 to 700 (italic for the hero tagline) | `next/font/local`, Latin-subset woff2 in `fonts/cormorant-garamond/` | Hero tagline, section titles, card titles |
| Body | Lora, weight 400 (600 for emphasis, italic for captions) | `next/font/google` (self-hosted at build time) | Paragraphs, captions, nav, buttons, labels, tags |

- Cormorant has real capitals, so headings use normal mixed or title case ("Selected Work").
- Headings: Cormorant 600 by default, 700 allowed for extra weight. Never Cormorant for body text.
- Body: **Lora, 18px on phones up to 22px on desktop** (`clamp`, V2 Phase 01: 20 to 24px on desktop), weight 400, line-height 1.7, `fg` (Maroon in light, Rose in dark).
- Minimum size for any text: **16px**, except the small caps labels (`text-label`, 12 to 14px, V2 Phase 01, Vedii 2026-12-10), always in `muted` (5.6:1 or better). Tailwind's `text-xs` and `text-sm` are removed.
- Theme tokens: `--font-display` (Bodoni Moda), `--font-heading` (Cormorant) and `--font-body` (Lora).
- Font budget: total font files loaded on the page under 250 KB (if Bodoni pushed it over, the name would go back to Cormorant).
- `font-synthesis: none`: both families ship real weights and italics.

### Font files
| File | Format | Weights | Size | Licence |
|---|---|---|---|---|
| `fonts/cormorant-garamond/CormorantGaramond-Latin-wght.woff2` | woff2 variable, Latin subset | wght 300 to 700 | 66.8 KB | SIL OFL 1.1 |
| `fonts/cormorant-garamond/CormorantGaramond-Italic-Latin-wght.woff2` | woff2 variable, Latin subset | wght 300 to 700 | 49.9 KB | SIL OFL 1.1 |
| Lora (normal + italic) | woff2, downloaded by `next/font/google` at build | variable 400 to 700 | managed by Next | SIL OFL 1.1 |
| Bodoni Moda (V2 Phase 01) | woff2, latin, downloaded by `next/font/google` at build | 600 | 15.0 KB | SIL OFL 1.1 |

- Fonts loaded on the home page (V2 Phase 01, measured): Cormorant 66.8 + 49.9, Lora 37.8 + 40.6, Bodoni Moda 15.0 = **210 KB**, under 250 KB.

- Cormorant total: **116.6 KB**, under the 150 KB target. Made with `pyftsubset` (fonttools 4.69, brotli) from the variable TTFs, Google's "latin" unicode range, all layout features kept, full weight axis kept. Cormorant's OFL declares no Reserved Font Name, so a modified (subset) version is allowed.
- Originals stay in `fonts/cormorant-garamond/source/` (variable and static TTFs, README) with `OFL.txt` alongside. They are outside `public/` and not imported, so they are not in the build.
- Rebuild the subsets with:
  `pyftsubset <source TTF> --unicodes="U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2191,U+2193,U+2212,U+2215,U+FEFF,U+FFFD" --layout-features='*' --flavor=woff2 --output-file=<out>.woff2`
- `next/font/google` fetches Lora during `npm run build`, so the build machine needs network access. No font request goes to Google at runtime.

### Scale (base 16px; tokens in `app/globals.css`)
| Token | Font | Size / line-height | Weight |
|---|---|---|---|
| Hero name | Bodoni Moda | clamp(4rem, …, 7.5rem): 64px phones to 120px desktop / 0.95 | 600 |
| Hero tagline | Cormorant italic | clamp(1.75rem, …, 2.25rem): 28 to 36px / 1.2 | 500 |
| `text-label` | Lora, caps, tracked 0.14em | clamp(0.75rem, …, 0.875rem): 12 to 14px / 1.4 | 600 |
| `text-hero` | Cormorant | clamp(3rem, 8vw, 6rem) / 1.0 | 600 (large numerals) |
| `text-h2` | Cormorant | clamp(2.25rem, 4.5vw, 3.5rem) / 1.1 | 600 |
| `text-h3` | Cormorant | 1.75rem / 1.2 | 600 |
| `text-lead` | Lora | 1.375rem / 1.6 | 400 |
| `text-body` | Lora | clamp(1.125rem, 0.9rem + 0.75vw, 1.375rem): 18px phones, 20 to 22px desktop / 1.7 | 400 |
| `text-meta` (caption, label, tag) | Lora | 1rem (16px) / 1.5 | 400, italic allowed |
| Button | Lora | body size / 1 | 600 |
| Nav | Lora | 1rem to 1.0625rem (16 to 17px) | 400 |

- Measure: body max ~65 characters.
- No all-caps tracked text except `text-label`. For emphasis use italic or weight 600.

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
- `sm` 4px: tags, buttons (V2 Phase 01: restrained, no pills)
- `md` 12px: cards, images

## Borders and shadows
- 1px `line` borders. At most one soft shadow: `0 1px 2px` Maroon at 10% (`color-mix`).
- No glow, no coloured shadows, no gradients on text.

## Component styles
- **Button primary:** `action` fill, `bg` text (7.46 light, 6.03 dark), Lora semibold at body size, padding 14px 24px, radius sm (V2 Phase 01; was full). Hover: 2px `accent` ring. Focus: 2px `accent` outline, 3px offset.
- **Button secondary:** transparent, 1px `fg` border, `fg` text. Hover: `surface` fill.
- **Link:** `fg` text, 1px underline, offset 4px. Hover: `accent` underline.
- **Tag / stack chip:** `surface` fill, `fg` text, radius sm, Lora 16px.
- **Small labels (eyebrows):** `muted`, never `accent` (too little contrast at 16px).
- **Large numerals and the loading prompt:** `accent` (large text).
- **Section divider:** `deco` alpona line, 1px, drawn on scroll; `deco-2` fills.
- **Theme toggle:** sun/moon icon button in the nav, 44px target, `fg` icon, `accent` focus ring.
- **Navigation (V2 Phase 01):** sticky. Left: a compact geometric lotus mark (three petals on a base line, `deco`, 28px; a link to the top, labelled "Bedantika Mondal, back to top"). Right: Work, Story, Stack, Contact and the theme toggle. The current section's link gets `aria-current="true"` and a 2px `accent` underline 6px below the text (IntersectionObserver). At the top of the page the bar has no fill or border; after 8px of scroll it gets a solid `bg` fill and a `line` border (no blur, no glass). No hamburger: the four links and the toggle fit down to 360px. Focus: the site-wide 2px `accent` outline.

## Imagery
- Portrait: natural light, no filters (see Hero layout).
- Screenshots: `line`-bordered frame, radius md, Lora italic caption (16px).
- Illustrations: SVG only. `deco` line colour plus at most one `deco-2` fill.

## Loading page lotus (Phase 8, reworked 2026-12-09)
Our own procedural lotus, after two reference images Vedii gave (a pearl-white lotus with gold rims, a pink lotus with layered petals). Not copied from either.

- **First paint:** the `bg` overlay with a tiny pulsing `accent` ring in the centre, until the 3D bud is ready (about 0.5 to 1s).
- **Layout:** full-screen `bg` overlay, lotus centred in a square box of `min(78vw, 56svh, 34rem)`. A soft elliptical shadow (`--lotus-shadow`, a `color-mix`) sits under it. "Scroll To Load More" near the bottom centre, Skip bottom right.
- **Shape, five layers, outside in:** 4 broad base petals lying nearly flat; 6 large cupped petals leaning out; 6 mid petals more upright; 5 tall inner petals nearly closed; a small closed bud in the centre. Each layer is offset by half a step so petals interleave. Match the pink reference lotus, not a star or a lily.
- **Petal (reworked 2026-12-09, after Vedii's video review: the first version read as flat pointy stars):** a smooth, broad, cupped ovate petal from a parametric surface, 24 segments along the length and 12 across. Width profile is a superellipse, widest at about 40% of the length, with a rounded, softly pointed tip and a narrow base. A real cup across the width and a lengthwise curve: outer layers lie nearly flat with a slight tip curl out; inner layers curve in and stay upright. Smooth shading (computed vertex normals).
- **Centre:** a small stamen crown around the bud, visible once open, and a warm glow (the `--lotus-pearl` light) that grows with the fill.
- **Colour (lotus colours, 2026-12-10; role tokens `--lotus-*`, read live by the 3D worker on theme change):** base and shadows Shade #4E1221 and Deep #5D2222, body Wine #621841, tips and highlights Blush #AB6068; pearl and seed pod (stamen crown) Gold #D39237. A smooth three-stop gradient base → body → tip, no outlines.
  - **Light (on Rose):** the dark lotus colours read richly (Shade 6.86, Wine 5.69, Blush 2.13 against Rose). Bud before the fill Blush; base Shade 60% + Deep; body Wine; tip Blush from about 60% of the length. Lights tinted Rose at normal strength; shadow Maroon at 18%; no halo.
  - **Dark (on Maroon):** these colours alone sink into Maroon (Deep 1.30, Wine 1.31; Blush 3.50). So: a soft gold radial halo behind the lotus (Gold about 35% at the centre fading to nothing by the petal tips, so the dark centre reads as a silhouette against it); body Wine 65% + Blush; Blush on the tips from about 40% of the length and a brighter Blush 70% + Rose sheen; key and rim lights 1.45× stronger. Measured rendered contrast is in Memory.md.
  - **Gold rim in orbit:** as petals pass near the pearl they catch a gold light on their grazing edges (a fresnel term weighted by distance to the pearl, only while orbiting): a light effect, not an outline.
  - A colour front rises from base to tip, outer layers first; one soft darker midrib streak; a fresnel brightening toward the sheen at grazing angles. No dark edge shading.
- **No outlines (2026-12-09):** no rim, edge or outline lines on the petals, in 3D or SVG.
- **3D material:** `MeshStandardMaterial`, opaque (opacity 1, depth write on, so no sorting seams between overlapping petals), satin roughness 0.6, no hard speculars, smooth vertex normals, 24×12 segments. Hemisphere, key and a gentle rim light, plus the warm centre light. Antialiasing on, devicePixelRatio capped at 2. No environment map.
- **Pearl (detailed 2026-12-09; Gold since 2026-12-10):** the visual anchor the petals orbit, at the centre, about the size of the centre bud. A smooth sphere (radius 0.11, 32×24 segments) in `--lotus-pearl` (Gold), lit from inside by a soft `--lotus-glow` emissive; around it a radial glow sprite from `--lotus-pearl` to `--lotus-glow` to transparent, drawn in code. No outline, no hard edge. Very slow 4s pulse. Interactive from the burst to 0.48 of the stage (follows the pointer within 35% of the shorter side, glows brighter near it, hold tightens the orbits; docs/Motion.md), then it stays where the cursor left it and hands over to the DOM pearl that descends to the portrait. Every petal's ellipse is centred on it (each with its own lag); petals pass in front of and behind it, nearer ones larger and brighter, farther ones smaller and softer.
- **Orbit:** each petal on its own ellipse (semi-major about 1.3 to 2.3 lotus radii, flattened 35 to 70%, own tilt and phase): a soft halo or galaxy around the pearl. The 3D canvas covers the whole viewport square during the orbit so petals are never cut at a box edge.
- **SVG fallback (never shown to capable browsers; no strokes since 2026-12-09: smooth gradient fills only, the burst cloud orbits the lotus centre, where the DOM pearl sits):** the same five layers in a three-quarter side view, each petal a teardrop path with a linear gradient (`--lotus-base` to `--lotus-tip`) (no strokes); the halo is the same CSS element as in 3D.
- **Prompt:** "Scroll To Load More" in Cormorant Garamond italic, `accent` at 1.5rem (24px: large text, 4.37 light / 4.47 dark); Skip in `fg`, with a small chevron below. A real button.
- **One accent per screen:** the overlay is its own screen; the lotus is the accent.

## Pearl descent and portrait burst (step 4, 2026-12-10)
The loading pearl carries the visitor from the lotus to the portrait (timing in `Motion.md`). No outline, no hard edge.
- **DOM pearl:** a round core (radial gradient, lighter toward the top left) in a soft radial glow 3× its size, fading to transparent; 4s glow pulse. It takes over the 3D pearl's screen size (about 47px at 1440, 40px at 390) and keeps it; the glow grows 25% on the way down.
- **Colour tokens** (decoration only, never text): `--pearl-core`, `--pearl-glow`, `--pearl-spark`.
  - Dark (on Maroon): core Gold #D39237, glow the loading pearl's glow (Gold 70% + Rose).
  - Light (on Rose): core Gold 60% + Tan (warmer), glow and halo Rust 55% + Gold.
- **Burst:** a soft flash (radial `--pearl-glow` to transparent, about 3× the pearl), one thin ring (1.5px border) and 12 sparks (10×3px, along their path), both in `--pearl-spark` (light: the Rust-Gold glow mix, so they read on Rose; dark: Gold). All decorative, `aria-hidden`, inside the loading overlay, removed at `done`.
- **Portrait forming:** a soft radial mask (opaque from the centre to `--pm`, fading over the next 25%) centred on the burst point grows past the box while the portrait fades in. At `done` the mask is `none`: the portrait ends fully visible and unmasked, its space reserved throughout (no layout shift).
- No pearl anywhere after the hero reveal.

## Hero layout (V2 Phase 01, 2026-12-10)
- **Order:** label "Creative developer · AI/ML" (`text-label`, `muted`), the name (Bodoni Moda, two lines, `fg`, solid), the tagline (Cormorant italic, `fg`), the intro "Creating intelligent systems and expressive digital experiences." (body, `muted`), then the actions: a solid primary "Explore my work" and an underlined text link "Get in touch".
- **Asymmetry:** desktop (1024px and up) text spans columns 1 to 7, the portrait columns 8 to 12, set 4rem lower than the text block. The portrait has a thin `deco` offset frame (1px, 16px up and left of the photo) that the photo overlaps. Nothing decorative sits behind any text.
- **Portrait:** 4:5 box reserved from the start (no layout shift), radius md, no border and no surface fill. Behind it, a faint alpona halo: an inline SVG ring of 16 petals with dots and two circles, in `deco`, 35% opacity, 1.25× the portrait's width, centred on it (the hero clips it sideways on phones, so the page never scrolls sideways). It is the hero's only lotus motif: the corner lotus left the hero in V2 Phase 01. The pearl-burst reveal is unchanged (the halo and frame are inside the portrait wrapper, so they appear with it).
- **Below 1024px:** one column, portrait under the text, no offset.

## Hero name: photo in the letters (2026-12-10; hover-only since V2 Phase 01)
- **V2 Phase 01:** the name is solid `fg` in Bodoni Moda. The photo fill below is kept only as an optional hover treatment on fine pointers (the text colour fades out over 400ms to show the photo; the drift runs only while hovered). Never on touch, never under reduced motion.
- (Superseded where it differs from V2 Phase 01 above.) "BEDANTIKA MONDAL" in caps (CSS `uppercase`; the text stays "Bedantika Mondal" for the accessible name), Cormorant Garamond 700, two lines (first name, last name), line-height 0.9. Sized to its column with container units (`clamp(3rem, 17cqi, 9rem)`; "BEDANTIKA" is 5.74em wide, so it fills 98% of the column), so "BEDANTIKA" never overflows; at 1024px and up the name sits left and the portrait right, below that the name stacks above the portrait.
- **Fill:** Vedii's landscape photo (night skyline), pre-rendered as a palette duotone, fills the letters with `background-clip: text` (each line shows its own band of the photo). Stops (Vedii, 2026-12-10), switched with the theme: dark theme Rust (shadows) to Rose (highlights); light theme Maroon to Tan. Never the lotus-only colours, never true grey. The colour portrait beside it stays untouched: monochrome type and colour portrait read as a pair.
- **Why pre-rendered:** a CSS filter can't apply to just the clipped image, an SVG `<text>` mask can't wrap lines responsively, and a filter on the whole heading would be recomputed every frame of the drift. Two WebP files (`public/images/landscape-dark.webp`, `-light.webp`, 1600×900, about 27 KB each) render the same in Chrome, Safari and Firefox. The source is `public/images/landscape.jpg`, saved with no metadata.
- **Fallbacks:** a `background-color` of `fg` sits under the photo, so the name is solid `fg` until the photo loads (the tiny blur placeholder shows first) or if it fails. Without `background-clip: text` support, the name is plain `fg` text.
- **Legibility:** the dark-theme shadows (Rust) are close to Maroon, so each line is aimed at a bright band of the photo: the first at the skyline lights (`--band: 38%`), the second at the light shirt (70%). Checked on screenshots in both themes.

## Backdrops (added 2026-12-10)
Original artwork in our own SVG, after the mood of hand-painted Indian lotus illustration (a warm parchment page, a lotus-and-vine frame, corner lotuses on stems, soft watercolour lotuses). Nothing copied or traced. All decorative: `aria-hidden`, `pointer-events: none`, behind content, never under text beyond the grain's alpha, each SVG under 20 KB, no image files, both theme colourways from tokens.

- **Parchment grain: removed (V2 Phase 01, 2026-12-10).** No texture may sit behind text.
- **Vine frame (the golden border):** a thin hand-drawn vine with small lotus blossoms and curling tendrils, `deco` vine and `deco-2` blossoms (light: Rust and Gold; dark: Gold and Tan). Full frame on desktop (`md` and up: four corner pieces joined by repeating vine edges), corner pieces only on mobile. On My Story and Contact (on Contact it wipes in once, V2 Phase 03).
- **Corner lotuses:** one large painterly lotus on a curved stem entering from the top-right of Contact (the hero's bottom-left one was removed in V2 Phase 01: its box reached under the hero text). Lotus colours with a gold seed pod, leaves in Rust and Tan (no green, no hands), and an `feTurbulence` + `feDisplacementMap` on the edges plus a soft blur wash for a watercolour look.
- **Work wash: removed (V2 Phase 02).** The project screenshots are the focal point; florals stay in framing only (one alpona accent in the gallery).
- **Shared defs:** gradients, filters and patterns live once in an always-rendered hidden SVG in the layout (never `display: none`, so references keep working while sections are hidden during the intro).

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

## Selected Work gallery (V2 Phase 02, handbook Option B)
- **Two layouts, one HTML.** The server renders five `<article id="work-1…5">` cards in normal flow (the fallback). After hydration, fonts and a media check, a small client component switches the section to the **pinned** layout. Fallback whenever any of: narrower than 1024px or shorter than 700px, no fine pointer (touch), reduced motion, or no JS.
- **Pinned (desktop):** a stage stuck under the 3rem header, 100svh − 3rem tall, for 350vh of extra scroll (70vh per project). Top bar: odometer "01 / 05", a 2px progress bar (`action`, `scaleX`, origin left), chapter buttons 01 to 05 (the active one `aria-current`, filled), and "View all projects" (a link to the plain list after the gallery). Below: media column 57% and info column 43%, gap 4rem.
- **Media:** the real 16:10 desktop screenshot in a radius-md frame with a 1px `line` border on `surface`; native screenshot colours, palette only on the frame. Behind it one alpona ring (the hero halo shape, `deco`, 20% opacity, 76% of the stage height, kept inside the media column) that turns 10° per project. No other floral.
- **Info:** "Project 01" (`text-label`, caps, `muted`), title (Cormorant 600, `text-h2`) in an overflow-hidden mask, one-line outcome (`text-lead`), then a meta line (category · role · Team or Solo project) and a status chip (`Tag`: Shipped or Prototype). The GitHub (secondary) and Live (primary) buttons are always visible. Then a compact `dl` (Problem, What I built, My contribution, Stack, Results), 1.0625rem, each row as a run-in label ("Problem: …") clamped to 2 lines in pinned mode only (1 line when the window is under 820px tall) (full text in the panel and the fallback), and the text button "Read the case study".
- **Tint:** each project has its own very faint stage tint from tokens only: `color-mix()` of `deco`, `accent` or `deco-2` at 6 to 8% into `bg`, alternating. Text contrast stays at the `bg` values (tints change luminance by under 2%).
- **Fallback cards:** media on top (full width), info below; on `lg` without pin (reduced motion): media 7 columns, info 5. All content and actions visible, nothing clamped, every control focusable, 44px targets, no hover dependency.
- **Placeholder (no real capture):** the same 16:10 frame on `surface` with a dashed `line` border and the text "Screenshot coming" (`muted`), and screen-reader text saying no screenshot is available yet.
- **Case study panel:** a native modal `<dialog>`, max 48rem wide, `bg` with a 1px `line` border, radius md, backdrop `color-mix(fg 45%, transparent)`. Heading = project title; sections as `h3` (`text-h3`); the desktop and mobile screenshots at the end (a project with a `study`, Assay, shows its own sections and captioned images instead); the heading row is sticky so Close stays reachable; a "Close" button top-right (44px).

## V2 Phase 03: remaining sections (handbook pages 10 to 12, 2026-12-10)
Same overrides: the five colours plus the lotus-only four, Motion not GSAP, no dependencies, nothing invented.

### Transition into Selected Work
- The alpona divider between the hero and Selected Work is replaced by one thin golden line at the top of Selected Work: 1px on dark, 2px on light (Gold on Rose is decoration only, 1.24:1), the container width, growing from the left as it scrolls in (Motion.md).

### The Creative Lab (replaces Minor Project Works and Fun)
- Heading "The Creative Lab" (`SectionHeading`). Three cards in one row from `lg` (one column below), each an `article`: the miniature on top (a 16:10 visual and a control row under it, radius md, 1px `line` border, `bg` inside), then title (`text-h3`), summary (body), stack (`text-meta`, `muted`), and GitHub (link) and Live (link), always visible. The cards are `surface` with a 1px `line` border, radius md.
- **Chroma Lab:** five equal swatches filling the miniature, with "Generate palette" (secondary button) under the strip. Swatch colours are demo content: OKLCH values made in the browser (not site colours, never text). The first palette (server) is a fixed OKLCH ramp.
- **Itera:** eight bars on the miniature's floor (`deco`; the two being compared `fg`), with Pause (Play when paused) and Replay (secondary buttons, 44px). A screen-reader status says Sorting, Paused or Sorted.
- **Pengu:** a real screenshot of the live page as the poster, with "Meet Pengu" (secondary button) in the row under it, like the other two cards; a tap or click on the poster does the same. Once pressed the poster is replaced by the live page in a sandboxed iframe of the same 16:10 size, and the row reads "Running from its live site."
- Buttons that need JS exist only after hydration or are hidden without JS; the cards, text and links never depend on JS.

### My Story (simplified)
- Kept: the oversized year (Cormorant 600, `fg`), the milestones, the golden vine border (`VineFrame`).
- Removed: the sliding lotus marker, the mobile sticky band and the dimming of inactive chapters (everything reads at full strength).
- Body text: subtitles, bullets and links at the site's body size (`text-body`, 18 to 22px); titles `text-h3`.
- **Desktop (motion allowed):** the left column is sticky (label, heading, the big year as an odometer, the date range, "01 / 03" and a short progress bar). The right column has the vine (wavy, `deco`: Gold on dark, Rust on light) and one lotus bud per milestone (`deco` strokes, `deco-2` centre petal: gold on light, tan on dark).
- **Mobile, reduced motion and no JS:** one column. Each milestone shows its own year (Cormorant 600, `text-h2`, `accent`) above the date range; no sticky year. On mobile the vine is a straight 1px `deco` line on the left.

### Tech Stack ("Tools I reach for.")
- Four editorial cards (2 columns from `md`, 4 from `xl`; one below `md`): `surface`, 1px `line` border, radius md, padding 2rem. Each has its own Alpona-inspired line icon (48px, `deco`, 1.5px round strokes): Languages: two petal-curved chevrons around a bindu; Creative development: an unrolling curl with a leaf; AI/ML and backend: three bindu nodes joined by petal arcs; Tools and deployment: a lotus bud on a stem rising from a base line. Then the card title (`text-h3`), the chips (`Tag`), and "Used in: …" (`text-meta`, `muted`) when there is a match. No bars, percentages or levels.

### Contact and footer
- Kept: the heading, the vine frame (the golden border), the large serif email, GitHub and LinkedIn as large text links.
- Added: "Copy email" (secondary button) beside the email; it reads "Copied" for 2s. The lotus above the heading is a five-petal `LotusBud` (64 to 80px) that blooms once.
- Footer: "Back to top" with an up-arrow icon, a 44px link, focus outline as everywhere.
