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
| Role | Font | Use |
|---|---|---|
| Display A | Samarkan | Hero name, section headings, accents |
| Display B | Burgundia | Hero name, section headings, accents |
| Body | Cormorant Garamond | Everything else: paragraphs, captions, buttons, nav, labels |

- **Main heading font is not decided.** Vedii chooses between Samarkan and Burgundia using the `/type-specimen` page (built in Phase 2). Until then, components read the display font from one CSS variable (`--font-display`) so the switch is a one-line change.
- Display fonts are never used for paragraphs, captions, buttons, nav or form text.
- Body: Cormorant Garamond, **minimum 18px**, **weight 500 or heavier**, line-height ~1.6, Espresso or Rose Ink on light backgrounds.

### Loading
- All three load with `next/font/local` from `public/fonts/`. No font downloads from any CDN or Google Fonts.
- Font files in `public/fonts/` (received 2026-12-09; metadata read with `fc-scan`):

| Path | Family | Format | Weight | Licence |
|---|---|---|---|---|
| `samarkan/SAMAN___.ttf` | Samarkan | TrueType | 400 (Normal), single style | Shareware (Titivillus Foundry, 1993/1995), see `samarkan/README.TXT`. Free to redistribute unaltered with the readme. **Use asks for a $7.50 registration.** Converting to woff2 counts as altering. File extension lowercased from `.TTF` (next/font rejects uppercase); font bytes unchanged. |
| `burgundia/Burgundia_PERSONAL_USE_ONLY.otf` | Burgundia PERSONAL USE | OpenType (CFF) | 400 (Regular), single style | **Personal use only, per the file name. No licence file was included.** Not committed to git. Loaded only on the dev-only `/type-specimen` page. |

Glyph findings from the specimen (2026-12-09):
- **Samarkan has no true capitals.** The A–Z slots show lowercase-style letterforms, so "Vedii" and "Selected Work" render all-lowercase.
- **Burgundia's digits 0–9 are watermark glyphs** ("PERSONAL USE ONLY / MK.SG/BURGUNDIA"). This demo build can't set numbers. A licensed full version would be needed.
| `cormorant-garamond/CormorantGaramond-VariableFont_wght.ttf` | Cormorant Garamond | TrueType variable | wght axis 300 to 700 | SIL OFL 1.1 (`OFL.txt`): web and commercial use allowed |
| `cormorant-garamond/CormorantGaramond-Italic-VariableFont_wght.ttf` | Cormorant Garamond Italic | TrueType variable | wght axis 300 to 700 | SIL OFL 1.1 |
| `cormorant-garamond/static/CormorantGaramond-{Light,Regular,Medium,SemiBold,Bold}.ttf` | Cormorant Garamond | TrueType static | 300, 400, 500, 600, 700 | SIL OFL 1.1 |
| `cormorant-garamond/static/CormorantGaramond-{LightItalic,Italic,MediumItalic,SemiBoldItalic,BoldItalic}.ttf` | Cormorant Garamond Italic | TrueType static | 300, 400, 500, 600, 700 | SIL OFL 1.1 |

- **Cormorant weights 500, 600 and 700 are all present** (static Medium, SemiBold and Bold, and the variable font covers 300 to 700). None missing.
- Samarkan and Burgundia have one weight each, so headings use their single regular weight. Never synthesize bold for them (`font-synthesis: none`).
- The folders are split by family because the Samarkan readme (`README.TXT`) and the Cormorant readme (`README.txt`) differ only by case. They would collide on macOS and Windows.
- **No woff2 files yet.** The TTFs are large (Cormorant static ~400 to 670 KB each, variable ~1 MB). Phase 2 must use either the variable font alone or only the 500/600/700 statics, and decide on woff2 conversion (needs a converter tool, and Samarkan's licence forbids altering). TODO: ask Vedii.
- Licence blockers before deploy: Burgundia (personal use only) and Samarkan (shareware registration). TODO: ask Vedii.
- `display: "swap"`. Fallbacks: display `Georgia, serif`; body `"Times New Roman", serif`. Use `adjustFontFallback` to limit layout shift.
- Exposed as CSS variables `--font-samarkan`, `--font-burgundia`, `--font-cormorant`, then mapped in `@theme` as `--font-display` and `--font-body`.
- Check that Samarkan and Burgundia cover every character in Vedii's name and section titles (Latin only assumed; TODO: ask Vedii if any Bengali text appears in headings).

### Scale (base 16px)
| Role | Font | Size / line-height | Weight |
|---|---|---|---|
| Hero name | Display | clamp(3rem, 8vw, 6rem) / 1.0 | font's regular |
| H2 section title | Display | clamp(2.25rem, 4.5vw, 3.5rem) / 1.1 | regular |
| H3 card title | Cormorant | 1.75rem / 1.2 | 600 |
| Lead paragraph | Cormorant | 1.5rem / 1.5 | 500 |
| Body | Cormorant | 1.25rem desktop, 1.125rem (18px) mobile / 1.6 | 500 |
| Caption, label, meta | Cormorant | 1.125rem (18px) / 1.4 | 500, italic allowed |
| Button, nav | Cormorant | 1.125rem (18px) / 1 | 600 |

- Measure: body max ~65 characters.
- No all-caps tracked labels by default. If a label needs emphasis, use italic or weight 600.

### `/type-specimen` page (Phase 2)
Built in Phase 2 as `app/type-specimen/page.dev.tsx`. **Dev only**: `next.config.ts` adds the `dev.tsx` page extension only under `next dev`, so the route (and Burgundia) is never part of `next build`. A `postbuild` script fails the build if any `.otf` file reaches production output. Unlinked, `robots: noindex, nofollow`. Shows, side by side:
- Vedii's name (hero size) in Samarkan and in Burgundia, on Ivory Bloom and on Wineblossom.
- A sample section title ("Selected Work", "My Story") in both.
- One hero name with letter ornaments in each display font, so the ornament fit can be judged.
- Cormorant Garamond body paragraph at 18px and 20px, weights 500 / 600 / 700, plus caption and button samples.
- Full character set of each font (A–Z, a–z, 0–9, punctuation).

No default chosen. Remove or keep unlinked after Vedii decides (TODO: ask Vedii).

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
Sizes are in `em` so ornaments scale with the heading.
| Ornament | Size | Stroke |
|---|---|---|
| `bud` | 0.22em tall | 1.25px (`vector-effect: non-scaling-stroke`) |
| `bloom` | 0.20em wide | 1.25px |
| `tendril` | 0.32em long | 1px |
| `bindu` | 0.10em | 1px |
| `flourish` | 40% of the hero name width, max 320px, ~0.3em tall | 1.5px |

Minimum rendered size: **8px**. If an ornament would render smaller, it is hidden.

### Positions
- Ornaments sit in letter counters (the enclosed space of letters like a, b, d, e, g, o, p, q, A, B, D, O, P, R) or ride along a stem or bowl curve.
- Each ornamented letter is wrapped in a `<span>` with `position: relative`; the ornament is an absolutely positioned `aria-hidden` SVG inside it. Offsets are percentages of the letter box, stored per font in one placement map (`content/ornaments.ts`), because counters sit in different places in Samarkan and Burgundia.
- **Hero name:** flourish centred above the name (gap 0.15em), plus ornaments on **2 to 3 letters** at most, one of each type (for example `bud` in one counter, `bloom` in another, `tendril` along a stem). Which letters: TODO, decided after the name and display font are confirmed.
- **Section titles (H2):** **1 ornament per title**, on one letter. No flourish.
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
| Mobile (<640px) | Hero: flourish (scaled, max 200px) + 1 letter ornament. Section titles: ornament kept only if ≥ 8px, otherwise hidden. |
| `prefers-reduced-motion` | Ornaments shown fully drawn and static. No stroke animation. |
| No JavaScript | SVGs are server-rendered fully drawn. JS only adds the dash animation after hydration. |
| Forced colours / high contrast | Ornaments hidden (`@media (forced-colors: active)`). |
| Font not loaded (fallback font) | Ornaments hidden until the display font is ready (`document.fonts` check), since placements are font-specific. |
| Print | Static, fully drawn, Petal Dust. |
| Screen readers | Ornament SVGs are `aria-hidden="true"`. Heading text stays real text. Verify that wrapping single letters in spans does not make VoiceOver or NVDA spell the word letter by letter; if it does, set `aria-label` on the heading and `aria-hidden` on the inner spans. |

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
- **Button primary:** Wineblossom fill, Ivory Bloom text, Cormorant 18px weight 600, padding 14px 24px, radius full. Hover: Rose Ink fill. Focus: 2px Wineblossom outline, 3px offset.
- **Button secondary:** transparent, 1px Wineblossom border, Wineblossom text. Hover: Honey Oatmilk fill.
- **Button on dark:** Ivory Bloom fill, Wineblossom text. Focus outline Powder Rose.
- **Link:** Wineblossom text, 1px underline, offset 4px. Hover: Amaranth.
- **Tag:** Honey Oatmilk fill, Espresso text, radius sm, 18px.
- **WorkCard:** Ivory Bloom, 1px Chalk border, radius md, padding 32px. Title Cormorant 600. Hover: top rule turns Petal Dust.
- **Section divider:** Brook Green or Pomelo Olive alpona line, 1px, drawn on scroll.
- **Story lotus:** Petal Dust and Thulian Pink petals, Powder Rose fill, Olive Grove stem.
- **Dark section:** Rose Ink or Espresso background, Ivory Bloom text, Powder Rose accents.

## Imagery
- Portrait: natural light, Ivory or Honey background, no filters. Placeholder until supplied.
- Screenshots: Chalk-bordered frame, radius md, Cormorant italic caption.
- Illustrations: SVG only. Single line colour plus at most one rose fill.

## Open design questions
- Main display font: Samarkan or Burgundia (decide from `/type-specimen`).
- Licences: Burgundia (personal use only) and Samarkan (shareware registration). See the font table above.
- Font file format and size: woff2 conversion and which Cormorant files to ship.
- Which letters of the name get ornaments (after font choice).
- Roles for the 12 reserved colours, or leave them unused.
