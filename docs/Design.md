# Design

## Concept
**Lotus and alpona, editorial.** Alpona is the rice-paste floor art drawn at Bengali thresholds and festivals: pale single-stroke lines on an earthen floor, symmetrical, hand-made. The site borrows that line language (single strokes, petal curves, radial symmetry, lotus buds) and sets it on a calm editorial layout.

Feel: calm, warm, crafted. Generous margins. **One accent per screen**: at any scroll position, only one rose-coloured element should draw the eye.

## Palette

Use **only** these 27 colours. No Tailwind default colours, no other hex values.

### Tokens (kebab-case, Tailwind v4 theme)
| Name | Token | Hex | Role |
|---|---|---|---|
| Ivory Bloom | `ivory-bloom` | #FFF0F5 | Background (primary) |
| Honey Oatmilk | `honey-oatmilk` | #F5EDD9 | Background (alternate sections) |
| Chalk | `chalk` | #E3D6BF | Background, borders, card edges |
| Waterlight | `waterlight` | #E5D8C9 | Background (quiet panels) |
| Espresso | `espresso` | #482226 | Body text on light, dark sections |
| Rose Ink | `rose-ink` | #3A071F | Body text on light, darkest sections |
| Wineblossom | `wineblossom` | #621841 | Headings, links, primary buttons, dark sections |
| Cacao Bark | `cacao-bark` | #4A2C2A | Secondary text, dark sections |
| Petal Dust | `petal-dust` | #B65A7C | Lotus, ornaments, fills, large text only |
| Thulian Pink | `thulian-pink` | #B5728A | Lotus, fills, large text on Ivory/Honey only |
| Amaranth | `amaranth` | #933B5B | Accent text (passes AA on all light bgs), hover |
| Powder Rose | `powder-rose` | #E2A6BA | Lotus, ornaments, fills. Never text on light |
| Olive Grove | `olive-grove` | #595528 | Leaf and water details only |
| Pomelo Olive | `pomelo-olive` | #9F9679 | Leaf and water details only |
| Brook Green | `brook-green` | #AABAAE | Leaf and water details only |
| Blush Wine | `blush-wine` | #6F1F3B | Reserved. No role yet. TODO: ask Vedii before use |
| Desert Rose | `desert-rose` | #E8CFC8 | Reserved. TODO: ask Vedii before use |
| Mauve Ash | `mauve-ash` | #C99A92 | Reserved. TODO: ask Vedii before use |
| Marsala | `marsala` | #7A4E4A | Reserved. TODO: ask Vedii before use |
| Carafe | `carafe` | #1E1A1A | Reserved. TODO: ask Vedii before use |
| Dusty Rose | `dusty-rose` | #BA7D7D | Reserved. TODO: ask Vedii before use |
| Dark Coffee | `dark-coffee` | #2E2418 | Reserved. TODO: ask Vedii before use |
| Wine Plum | `wine-plum` | #762937 | Reserved. TODO: ask Vedii before use |
| Peach Fuzz | `peach-fuzz` | #FFD2BE | Reserved. TODO: ask Vedii before use |
| Light Coral | `light-coral` | #E5938F | Reserved. TODO: ask Vedii before use |
| Pondstone | `pondstone` | #BFAA8F | Reserved. TODO: ask Vedii before use |
| Silvermist | `silvermist` | #AFAFAB | Reserved. TODO: ask Vedii before use |

### Mix
- ~60% light: Ivory Bloom, Honey Oatmilk, Chalk, Waterlight
- ~30% wine and ink: Espresso, Rose Ink, Wineblossom, Cacao Bark
- ~10% rose: Petal Dust, Thulian Pink, Amaranth, Powder Rose
- Olive Grove, Pomelo Olive and Brook Green appear only as thin leaf, stem and water lines. They never fill an area and never carry text.

### Contrast (computed, WCAG 2.x relative luminance)
AA body text needs 4.5:1. Large text (24px+, or 18.66px+ bold) needs 3:1. "Decor only" means it must not carry text.

#### Dark text on light backgrounds
| Text \ Background | Ivory Bloom | Honey Oatmilk | Chalk | Waterlight |
|---|---|---|---|---|
| Espresso #482226 | 12.4 AAA | 11.7 AAA | 9.6 AAA | 9.8 AAA |
| Rose Ink #3A071F | 15.5 AAA | 14.6 AAA | 11.9 AAA | 12.2 AAA |
| Wineblossom #621841 | 11.0 AAA | 10.4 AAA | 8.5 AAA | 8.7 AAA |
| Cacao Bark #4A2C2A | 11.3 AAA | 10.7 AAA | 8.7 AAA | 8.9 AAA |

#### Accent text on light backgrounds
| Text \ Background | Ivory Bloom | Honey Oatmilk | Chalk | Waterlight |
|---|---|---|---|---|
| Petal Dust #B65A7C | 4.0 Large only | 3.8 Large only | 3.1 Large only | 3.2 Large only |
| Thulian Pink #B5728A | 3.3 Large only | 3.1 Large only | 2.6 Decor only | 2.6 Decor only |
| Amaranth #933B5B | 6.3 AA | 6.0 AA | 4.9 AA | 5.0 AA |
| Powder Rose #E2A6BA | 1.8 Decor only | 1.7 Decor only | 1.4 Decor only | 1.4 Decor only |

#### Light and accent text on dark backgrounds
| Text \ Background | Espresso | Rose Ink | Wineblossom | Cacao Bark |
|---|---|---|---|---|
| Ivory Bloom #FFF0F5 | 12.4 AAA | 15.5 AAA | 11.0 AAA | 11.3 AAA |
| Honey Oatmilk #F5EDD9 | 11.7 AAA | 14.6 AAA | 10.4 AAA | 10.7 AAA |
| Chalk #E3D6BF | 9.6 AAA | 11.9 AAA | 8.5 AAA | 8.7 AAA |
| Waterlight #E5D8C9 | 9.8 AAA | 12.2 AAA | 8.7 AAA | 8.9 AAA |
| Powder Rose #E2A6BA | 6.8 AA | 8.5 AAA | 6.0 AA | 6.2 AA |
| Thulian Pink #B5728A | 3.7 Large only | 4.7 AA | 3.3 Large only | 3.4 Large only |
| Petal Dust #B65A7C | 3.1 Large only | 3.9 Large only | 2.7 Decor only | 2.8 Decor only |

Rules from the table:
- Body text: Espresso or Rose Ink on light. Ivory Bloom or Honey Oatmilk on dark.
- Accent text at body size: Amaranth on light, Powder Rose on dark.
- Petal Dust: large text and fills only (4.0:1 on Ivory Bloom). Never on Wineblossom or Cacao Bark.
- Powder Rose: never text on light backgrounds.
- Lotus and alpona art are decorative (`aria-hidden`), so their contrast is not a WCAG requirement. Keep them legible anyway: on Chalk or Waterlight, use Petal Dust rather than Powder Rose.

### CSS (Tailwind v4, `app/globals.css`)
The `@theme` block is the single source: Tailwind generates the CSS variables (`--color-rose-ink`) and utilities (`bg-rose-ink`, `text-rose-ink`) from it. `--color-*: initial` removes Tailwind's default palette so only our colours exist.

```css
@import "tailwindcss";

@theme {
  --color-*: initial;

  --color-rose-ink: #3A071F;
  --color-blush-wine: #6F1F3B;
  --color-petal-dust: #B65A7C;
  --color-powder-rose: #E2A6BA;
  --color-ivory-bloom: #FFF0F5;
  --color-desert-rose: #E8CFC8;
  --color-mauve-ash: #C99A92;
  --color-marsala: #7A4E4A;
  --color-cacao-bark: #4A2C2A;
  --color-carafe: #1E1A1A;
  --color-honey-oatmilk: #F5EDD9;
  --color-dusty-rose: #BA7D7D;
  --color-olive-grove: #595528;
  --color-dark-coffee: #2E2418;
  --color-wine-plum: #762937;
  --color-peach-fuzz: #FFD2BE;
  --color-light-coral: #E5938F;
  --color-espresso: #482226;
  --color-amaranth: #933B5B;
  --color-thulian-pink: #B5728A;
  --color-brook-green: #AABAAE;
  --color-chalk: #E3D6BF;
  --color-pomelo-olive: #9F9679;
  --color-pondstone: #BFAA8F;
  --color-waterlight: #E5D8C9;
  --color-silvermist: #AFAFAB;
  --color-wineblossom: #621841;
}

@theme inline {
  /* semantic aliases, so components say what, not which colour */
  --color-bg: var(--color-ivory-bloom);
  --color-surface: var(--color-honey-oatmilk);
  --color-border: var(--color-chalk);
  --color-text: var(--color-espresso);
  --color-heading: var(--color-wineblossom);
  --color-accent: var(--color-amaranth);
  --color-ornament: var(--color-petal-dust);
  --color-focus: var(--color-wineblossom);
}
```

## Typography

### Faces
| Role | Font | Source | Use |
|---|---|---|---|
| Heading | Cormorant Garamond, weight 600 to 700 | `next/font/local`, Latin-subset woff2 in `fonts/cormorant-garamond/` | Hero name, section titles, card titles |
| Body | Lora, weight 400 (600 for emphasis, italic for captions) | `next/font/google` (self-hosted at build time) | Paragraphs, captions, nav, buttons, labels, tags |

- Cormorant has real capitals, so headings use normal mixed or title case ("Selected Work").
- Headings: Cormorant 600 by default, 700 allowed for extra weight. Never Cormorant for body text.
- Body: **Lora 18px, weight 400, line-height 1.7**, Espresso or Rose Ink on light backgrounds.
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
- Hero name and section titles in plain Cormorant Garamond 600, on Ivory Bloom and on Wineblossom.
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
- 1px Chalk borders. At most one soft shadow: `0 1px 2px rgb(72 34 38 / 0.08)` (Espresso at 8%).
- No glow, no coloured shadows, no gradients on text.

## Component styles
- **Button primary:** Wineblossom fill, Ivory Bloom text, Lora 18px weight 600, padding 14px 24px, radius full. Hover: Rose Ink fill. Focus: 2px Wineblossom outline, 3px offset.
- **Button secondary:** transparent, 1px Wineblossom border, Wineblossom text. Hover: Honey Oatmilk fill.
- **Button on dark:** Ivory Bloom fill, Wineblossom text. Focus outline Powder Rose.
- **Link:** Wineblossom text, 1px underline, offset 4px. Hover: Amaranth.
- **Tag:** Honey Oatmilk fill, Espresso text, radius sm, Lora 16px.
- **WorkCard:** Ivory Bloom, 1px Chalk border, radius md, padding 32px. Title Cormorant 600, `text-h3`. Hover: top rule turns Petal Dust.
- **Section divider:** Brook Green or Pomelo Olive alpona line, 1px, drawn on scroll.
- **Story lotus:** Petal Dust and Thulian Pink petals, Powder Rose fill, Olive Grove stem.
- **Dark section:** Rose Ink or Espresso background, Ivory Bloom text, Powder Rose accents.

## Imagery
- Portrait: natural light, Ivory or Honey background, no filters. Placeholder until supplied.
- Screenshots: Chalk-bordered frame, radius md, Lora italic caption (16px).
- Illustrations: SVG only. Single line colour plus at most one rose fill.

## Loading page lotus (Phase 8, reworked 2026-12-09)
Our own procedural lotus, after two reference images Vedii gave (a pearl-white lotus with gold rims, a pink lotus with layered petals). Not copied from either.

- **First paint:** the Ivory Bloom overlay with a tiny pulsing Petal Dust ring in the centre, until the 3D bud is ready (about 0.5 to 1s).
- **Layout:** full-screen Ivory Bloom overlay, lotus centred in a square box of `min(78vw, 56svh, 34rem)`. A soft elliptical shadow (CSS radial gradient of Espresso at low alpha via `color-mix`) sits under it. "Scroll To Load More" near the bottom centre, Skip bottom right.
- **Shape, five layers, outside in:** 4 broad base petals lying nearly flat; 6 large cupped petals leaning out; 6 mid petals more upright; 5 tall inner petals nearly closed; a small closed bud in the centre. Each layer is offset by half a step so petals interleave. Match the pink reference lotus, not a star or a lily.
- **Petal (reworked 2026-12-09, after Vedii's video review: the first version read as flat pointy stars):** a smooth, broad, cupped ovate petal from a parametric surface, 24 segments along the length and 12 across. Width profile is a superellipse, widest at about 40% of the length, with a rounded, softly pointed tip and a narrow base. A real cup across the width and a lengthwise curve: outer layers lie nearly flat with a slight tip curl out; inner layers curve in and stay upright. Smooth shading (computed vertex normals).
- **Centre:** a small stamen crown around the bud, visible once open, and a warm glow (Honey Oatmilk light) that grows with the fill.
- **Colour:**
  - Bloom: pearl, near-white Ivory Bloom, glossy.
  - Fill: a colour front rises from base to tip, outer layers first. Base deep Petal Dust, fading to light Powder Rose at the tip; the inner layers and the bud lighten toward Ivory Bloom at the tip. (Vedii's brief said "deep Powder Rose at the base, lighter Petal Dust at the tip"; in our palette Petal Dust is the deeper of the two, so the lightness was followed, not the names. To confirm.)
  - Polish (2026-12-09, orbit rework): the gradient spans the whole petal; tips lighter and warmer (toward Honey Oatmilk). Softness is faked on opaque petals: a soft fresnel brightening toward Ivory Bloom at grazing angles, and a gentle sheen from satin roughness. No dark edge shading.
  - One soft darker midrib streak up the middle of each petal (no side veins).
- **No outlines (2026-12-09):** no rim, edge or outline lines on the petals, in 3D or SVG. Stamens: Pomelo Olive (no gold token; Pondstone is reserved).
- **3D material:** `MeshStandardMaterial`, opaque (opacity 1, depth write on, so no sorting seams between overlapping petals), satin roughness 0.6, no hard speculars, smooth vertex normals, 24×12 segments. Hemisphere, key and a gentle rim light, plus the warm centre light. Antialiasing on, devicePixelRatio capped at 2. No environment map.
- **Pearl (detailed 2026-12-09):** the visual anchor the petals orbit, at the centre, about the size of the centre bud. A smooth sphere (radius 0.11, 32×24 segments) in Honey Oatmilk (the warm tan token) mixed 30% toward Ivory Bloom, lit from inside by a soft Powder Rose emissive; around it a radial glow sprite (0.85 wide): a warm core (Honey Oatmilk with 35% Powder Rose), then Powder Rose mixed 20 to 50% toward Ivory Bloom fading to transparent. An Ivory Bloom core vanished against the Ivory Bloom background, so the glow is tinted. Colours from theme tokens only; the glow texture is drawn in code (no texture files). No outline, no hard edge. Very slow 4s pulse. Every petal's ellipse is centred on it; petals pass in front of and behind it, nearer ones larger and brighter, farther ones smaller and softer.
- **Orbit:** each petal on its own ellipse (semi-major about 1.3 to 2.3 lotus radii, flattened 35 to 70%, own tilt and phase): a soft halo or galaxy around the pearl. The 3D canvas covers the whole viewport square during the orbit so petals are never cut at a box edge.
- **SVG fallback (never shown to capable browsers; no strokes since 2026-12-09: smooth gradient fills only, the burst cloud turns around a pearl circle as its orbit):** the same five layers in a three-quarter side view, each petal a teardrop path with a linear gradient (ivory to rose, by layer) over a pearl base and a Pomelo Olive hairline stroke.
- **Prompt:** "Scroll To Load More" in Cormorant Garamond italic, Amaranth (AA at body size on Ivory Bloom), 1.5rem, with a small chevron below. A real button.
- **One accent per screen:** the overlay is its own screen; the lotus is the accent.

## Open design questions
- Body font: Lora confirmed, or switch to Source Serif 4 after comparing on `/type-specimen`?
- Roles for the 12 reserved colours, or leave them unused.

## Deferred: letter ornaments (revisit after launch)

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
