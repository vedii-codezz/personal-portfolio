# Design

## Concept
**Lotus and alpona, editorial.** Alpona is the rice-paste floor art drawn at Bengali thresholds and festivals: pale single-stroke lines on an earthen floor, symmetrical, hand-made. The site borrows that line language (single strokes, petal curves, radial symmetry, lotus buds) and sets it on a calm editorial layout.

Since 2026-12-28 the whole page stands over one 3D pond: rice-grain alpona on dark water, lotuses, garlands. The page's own type and layout stay calm on top of it.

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
| `--lotus-shade`, `-deep`, `-wine`, `-blush` | same in both | | The pond's drawings; never text |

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
- **Over the pond**, each text block sits on a patch of `bg`. Contrast is measured on the rendered pixels at 375 to 1920px in both themes: 4.5:1 or better, 3:1 for large text (2026-12-28). The words the 3D draws are checked by eye only.

### Theme
- Default follows `prefers-color-scheme`. A sun/moon toggle in the nav saves the choice in `localStorage` (`theme`). An inline script sets `html[data-theme]` before first paint (no flash) and keeps `<meta name="theme-color">` in step. Without JS, the CSS media query picks the theme.
- **Theme change: lotus-bloom reveal (2026-12-10, replaces the 200ms colour ease).** The new theme opens outward from the toggle's centre in the shape of a lotus (timing in `Motion.md`); the old theme stays visible until the bloom covers it.
  - **Shape (our own drawing, `--bloom-mask` in `globals.css`):** two rings of 8 petals, the outer ring offset half a step. Each petal is one of two slightly different hand-drawn shapes, with its own small rotation and size, so the edge is irregular and organic, not a geometric star. A soft disc fills the centre; a trailing circle fills the gaps between petals at the end, so the page is always fully covered. No filter (an `feTurbulence` mask would be re-rasterised at up to about 4000px every frame).
  - **Ripple:** one thin 2px ring just ahead of the petal tips, fading out. Colour `--ripple`, read from the theme being covered: on Rose a Rust ring (Rust 55%), on Maroon a Gold ring (Gold 40%). Decoration only.

## Typography

### Faces (Vedii, 2026-12-28)
| Role | Font | Source | Use |
|---|---|---|---|
| Heading | Instrument Serif, weight 400 (its only weight) and its italic for the tagline | `next/font/google` (self-hosted at build time) | The name, section titles, card titles, the words the pond draws |
| Body | Lora, weight 400 (600 for emphasis, italic for captions) | `next/font/google` (self-hosted at build time) | Paragraphs, captions, nav, buttons, labels, tags |

- Headings use normal mixed case ("Selected Work"). Instrument Serif is never used for body text.
- Body: **Lora, 18px on phones up to 22px on desktop** (`clamp`), weight 400, line-height 1.7, `fg` (Maroon in light, Rose in dark). Text standing in the pond is 18px / 1.6.
- Minimum size for any text: **16px**, except the small caps labels (`text-label`, 12 to 14px, Vedii 2026-12-10), always in `muted`. Tailwind's `text-xs` and `text-sm` are removed.
- Theme tokens: `--font-heading` (Instrument Serif) and `--font-body` (Lora).
- `font-synthesis: none`: weights and italics are never faked.
- Font files on the page: about 166 KB, under the 250 KB budget. Both are SIL OFL 1.1. No font request goes to Google at run time; `npm run build` needs network access to fetch them.
- `fonts/cormorant-garamond/` keeps the previous heading font's originals. Only the Open Graph image still uses it (static SemiBold TTF).

### Scale (base 16px; tokens in `app/globals.css`)
| Token | Font | Size / line-height | Weight |
|---|---|---|---|
| The name | Instrument Serif | min(12.3vw, 19.8svh) / 0.95; narrow: min(21.5vw, 12svh) / 0.86. The same with and without 3D | 400 |
| Tagline | Instrument Serif italic | 1.72rem / 1.2 | 400 |
| `text-label` | Lora, caps, tracked 0.14em | clamp(0.75rem, …, 0.875rem): 12 to 14px / 1.4 | 600 |
| `text-hero` | Instrument Serif | clamp(3rem, 8vw, 6rem) / 1.0 | 400 (large numerals) |
| `text-h2` | Instrument Serif | clamp(2.25rem, 4.5vw, 3.5rem) / 1.1 | 400 |
| `text-h3` | Instrument Serif | 1.75rem / 1.2 | 400 |
| `text-lead` | Lora | 1.375rem / 1.6 | 400 |
| `text-body` | Lora | clamp(1.125rem, 0.9rem + 0.75vw, 1.375rem): 18px phones, 20 to 22px desktop / 1.7 | 400 |
| `text-meta` (caption, label, tag) | Lora | 1rem (16px) / 1.5 | 400, italic allowed |
| Button | Lora | body size / 1 | 600 |
| Nav | Lora | 1rem to 1.0625rem (16 to 17px) | 400 |

- Measure: body max ~65 characters.
- No all-caps tracked text except `text-label`. For emphasis use italic or weight 600.

### `/type-specimen` page
`app/type-specimen/page.dev.tsx`. Unlinked, `robots: noindex, nofollow`, excluded from the sitemap. Dev only: available in `npm run dev`, left out of the production build. Shows:
- Name and section titles in Instrument Serif, in `fg`, in both themes.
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
- **Section divider:** none; the scene carries the eye from section to section.
- **Theme toggle:** sun/moon icon button in the nav, 44px target, `fg` icon, `accent` focus ring.
- **Navigation (V2 Phase 01):** sticky. Left: a compact geometric lotus mark (three petals on a base line, `deco`, 28px; a link to the top, labelled "Bedantika Mondal, back to top"). Right: Work, Story, Stack, Contact and the theme toggle. The current section's link gets `aria-current="true"` and a 2px `accent` underline 6px below the text (IntersectionObserver). At the top of the page the bar has no fill or border; after 8px of scroll it gets a solid `bg` fill and a `line` border (no blur, no glass). Over the pond's landing it stays clear until the dive starts, with only a soft fade of `bg` behind the menu (`pond.css`). No hamburger: the four links and the toggle fit down to 360px. Focus: the site-wide 2px `accent` outline.

## Imagery
- Portrait: natural light, no filters, never altered. It stands in My Story's first chapter.
- Screenshots: `line`-bordered frame, radius md, Lora italic caption (16px).
- Illustrations: SVG only. `deco` line colour plus at most one `deco-2` fill.

## The pond (2026-12-28)
Chosen by Vedii: the "pond" and "alpona" directions combined. The lotuses follow pictures Vedii sent (full, many-petalled, pink with warm centres), made in our own code; nothing is copied. Timing and states are in `Motion.md`.
- **Water:** dark and still, in the page's own `bg` colour, with a soft gold horizon and a real reflection. Never blue.
- **Alpona:** thousands of rice grains, Rose with Tan and Gold (Maroon and Gold on the light theme), poured in rings of petals around the lotus.
- **Lotuses:** pink petals from the lotus-only colours and Rose, gold stamens, a warm glow inside.
- **Garlands:** marigold balls in Gold with one plate per tool, `fg` with `bg` text; group plates in Gold with Maroon text.
- **Layout over it:** desktop text stands bottom left and the scene fills the rest; on narrow screens the scene is above and the text below. Section padding is 7vw, 22 to 110px, in line with the header.
- **Text patches:** a gradient of `bg` behind each text block, only as large as the text needs.
- **The name's face:** its letters are cut from Instrument Serif and inlined in `pond.css` ("Name Serif"), so it is never drawn in a fallback font. Redo the cut if the name changes.
- **The landing (2026-12-28):** the name centred and large (`min(12.3vw, 19.8svh)`, one line; two on narrow screens), label, tagline and actions bottom left, over a soft patch of the page colour sized from the text itself. Where the lotus will be: a soft gold glow; then a closed bud that opens as the visitor scrolls, with a small "Scroll" cue (label size, `muted`) at the bottom. The open petals have broad, rounded tips; the bud keeps a gentle point.
- **Plain page (no 3D):** the name centred, over the glow with a one-stroke line lotus (`lotus.ts`) in `deco`.
- **Rejected on the way:** a grain vine for My Story and four grain tiers for Tech Stack (Vedii: "i don't like this two screen").

## Open design questions
- Body font: Lora confirmed, or switch to Source Serif 4 after comparing on `/type-specimen`?
- Roles for the 12 reserved colours, or leave them unused.

## Deferred: letter ornaments (revisit after launch)

(Colour names below are from the old palette; with the five-colour palette, Petal Dust and Powder Rose read as `deco` and `deco-2`.)

> **Status: deferred (2026-12-09).** Not in any phase, task or "done when" check. Headings are plain Instrument Serif; the placements below were made for Cormorant Garamond and would need measuring again. The code is kept in the repo, unused: `components/illustrations/ornaments.tsx`, `components/typography/OrnamentedHeading.tsx`, `content/ornaments.ts`. The spec below is kept as it was when shelved, so the feature can be picked up again. If it is revisited, the artwork stays our own, never copied from the reference image.
>
> Not affected: the pond.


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
- **Media:** the real 16:10 desktop screenshot in a radius-md frame with a 1px `line` border on `surface`; native screenshot colours, palette only on the frame. Behind it one alpona ring (the plain landing's ring, `deco`, 20% opacity, 76% of the stage height, kept inside the media column) that turns 10° per project. No other floral.
- **Info:** "Project 01" (`text-label`, caps, `muted`), title (`text-h2`) in an overflow-hidden mask, one-line outcome (`text-lead`), then a meta line (category · role · Team or Solo project) and a status chip (`Tag`: Shipped or Prototype). The GitHub (secondary) and Live (primary) buttons are always visible. Then a compact `dl` (Problem, What I built, My contribution, Stack, Results), 1.0625rem, each row as a run-in label ("Problem: …") clamped to 2 lines in pinned mode only (1 line when the window is under 820px tall) (full text in the panel and the fallback), and the text button "Read the case study".
- **Tint:** each project has its own very faint stage tint from tokens only: `color-mix()` of `deco`, `accent` or `deco-2` at 6 to 8% into `bg`, alternating. Text contrast stays at the `bg` values (tints change luminance by under 2%).
- **Fallback cards:** media on top (full width), info below; on `lg` without pin (reduced motion): media 7 columns, info 5. All content and actions visible, nothing clamped, every control focusable, 44px targets, no hover dependency.
- **Placeholder (no real capture):** the same 16:10 frame on `surface` with a dashed `line` border and the text "Screenshot coming" (`muted`), and screen-reader text saying no screenshot is available yet.
- **Case study panel:** a native modal `<dialog>`, max 48rem wide, `bg` with a 1px `line` border, radius md, backdrop `color-mix(fg 45%, transparent)`. Heading = project title; sections as `h3` (`text-h3`); the desktop and mobile screenshots at the end (a project with a `study`, Assay, shows its own sections and captioned images instead); the heading row is sticky so Close stays reachable; a "Close" button top-right (44px).

## V2 Phase 03: remaining sections (handbook pages 10 to 12, 2026-12-10)
Same overrides: the five colours plus the lotus-only four, Motion not GSAP, no dependencies, nothing invented.

### The Creative Lab (replaces Minor Project Works and Fun)
- Heading "The Creative Lab" (`SectionHeading`). Three cards in one row from `lg` (one column below), each an `article`: the miniature on top (a 16:10 visual and a control row under it, radius md, 1px `line` border, `bg` inside), then title (`text-h3`), summary (body), stack (`text-meta`, `muted`), and GitHub (link) and Live (link), always visible. The cards are `surface` with a 1px `line` border, radius md.
- **Chroma Lab:** five equal swatches filling the miniature, with "Generate palette" (secondary button) under the strip. Swatch colours are demo content: OKLCH values made in the browser (not site colours, never text). The first palette (server) is a fixed OKLCH ramp.
- **Itera:** eight bars on the miniature's floor (`deco`; the two being compared `fg`), with Pause (Play when paused) and Replay (secondary buttons, 44px). A screen-reader status says Sorting, Paused or Sorted.
- **Pengu:** a real screenshot of the live page as the poster, with "Meet Pengu" (secondary button) in the row under it, like the other two cards; a tap or click on the poster does the same. Once pressed the poster is replaced by the live page in a sandboxed iframe of the same 16:10 size, and the row reads "Running from its live site."
- Buttons that need JS exist only after hydration or are hidden without JS; the cards, text and links never depend on JS.

### Footer
- "Back to top" with an up-arrow icon, a 44px link, focus outline as everywhere.
