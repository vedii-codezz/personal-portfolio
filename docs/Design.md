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
- Ornaments and lotus art are decorative (`aria-hidden`), so their contrast is not a WCAG requirement. Keep them legible anyway: on Chalk or Waterlight, use Petal Dust rather than Powder Rose.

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
`app/type-specimen/page.tsx`. Unlinked, `robots: noindex, nofollow`, to be excluded from the sitemap. It ships with the site (there is nothing unlicensed on it any more). Shows:
- Hero name and section titles in Cormorant 600 with ornaments, on Ivory Bloom (Petal Dust ornaments) and on Wineblossom (Powder Rose ornaments). Resize below 640px for the mobile set.
- Placement close-ups: each mapped letter at 12rem.
- The five ornaments, enlarged.
- Body comparison: Lora (chosen) and Source Serif 4 (alternative, loaded only on this page) at 17, 18 and 20px, weight 400, line-height 1.7, plus italic and 600.
- UI primitives: caption, buttons, link, tags, plain section heading.

Keep or delete after the body font is confirmed: TODO: ask Vedii.

## Signature detail: letter ornaments

Small hand-drawn ornaments live inside a few headline letters, and a small flourish sits above the hero name. All artwork is our own lotus and alpona line art. Do not trace or copy the reference image, and do not imitate any existing font's ornament artwork.

### Ornament set
All are single-stroke SVG paths on a 24×24 viewBox (flourish: 120×24), stroke only, round caps and joins, no fill except where noted. Stored in `components/illustrations/ornaments.tsx` (one file, five exports). Colour comes from `currentColor`, so set it with a `text-*` class. `Flourish` fills its wrapper's width; the wrapper sets the 40% / 320px limit.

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
| `flourish` | 40% of the hero name width, max 320px (200px below 640px) | 1.5px |

Inside headings, `OrnamentedHeading` uses the per-letter size from the placement map and a **1px** stroke, so the line stays thin and never touches the letter outline.

Minimum rendered size: **8px**. If an ornament would render smaller, it is hidden.

### Positions
- One placement map for Cormorant Garamond 600: `content/ornaments.ts`. Each mapped letter has an ornament, a centre (x, y as % of the letter's box), a size in em and an optional rotation.
- `components/typography/OrnamentedHeading.tsx` wraps each chosen letter in a `position: relative` span and places the `aria-hidden` SVG inside it. Screen readers read a visually hidden copy of the plain text, and the letter-split copy is `aria-hidden`, so the word is never spelled out letter by letter.
- Tuned placements (checked at 2× on `/type-specimen` at hero, h2 and 12rem sizes, 1440px and 390px wide):

| Letter | Ornament | x, y | Size | Where |
|---|---|---|---|---|
| `V` | bud | 54%, 32% | 0.17em | Stands in the V notch, base towards the vertex; shifted right because the left stroke is the thick one |
| `d` | bloom | 36%, 62% | 0.14em | Centred in the bowl |
| `o` | bloom | 50%, 64% | 0.15em | Centred in the counter; 0.15em keeps it at 8px+ at desktop h2 size |

- Not usable in Cormorant: the eye of `e` (too small, an ornament reads as punctuation) and the inside of stems (too thin). Use bowls and counters (d, o, b, p, q, D, O, P) and the V notch. Add letters to the map when the real name and titles are known.
- **Hero name:** flourish centred above the name (gap 0.12em), plus ornaments on **2 to 3 letters**. Sample "Vedii": bud in `V`, bloom in `d`. Final letters: TODO, after Vedii confirms the full name.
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
| Mobile (<640px) | Hero: flourish (max 200px) + the first letter ornament only. Section titles: ornaments hidden (`mobile: false`; they would be ~5px). Built in Phase 2. |
| `prefers-reduced-motion` | Ornaments shown fully drawn and static. No stroke animation. |
| No JavaScript | SVGs are server-rendered fully drawn. JS only adds the dash animation after hydration. |
| Forced colours / high contrast | Ornaments hidden (`@media (forced-colors: active)`). |
| Font not loaded (fallback font) | Ornaments hidden until Cormorant is ready (`document.fonts` check), since placements are tuned to its letter shapes. Phase 3. |
| Print | Static, fully drawn, Petal Dust. |
| Screen readers | Ornament SVGs and the letter-split copy are `aria-hidden`; a visually hidden plain-text copy carries the heading. Built in Phase 2. Spot check with VoiceOver/NVDA in Phase 6. |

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

## Open design questions
- Body font: Lora confirmed, or switch to Source Serif 4 after comparing on `/type-specimen`?
- Which letters of the full name get ornaments (after the name is confirmed).
- Roles for the 12 reserved colours, or leave them unused.
