# Rules

## Build principles
- Prefer small, reusable components. One job per component. Split when a file passes about 150 lines or repeats markup.
- Server components by default. Add `"use client"` only where state, effects or Motion need it.
- Content in `content/`, not hardcoded in components.
- Five colours only, in both themes: Rose, Rust, Tan, Maroon, Gold (Design.md, updated 2026-12-10; Olive removed). Four lotus-only colours (Shade, Deep, Wine, Blush) for the lotus and backdrop drawings, never text. No white, black or grey; tints only as `color-mix()` or opacity of the five. Components use only the semantic tokens (`bg`, `surface`, `fg`, `muted`, `accent`, `line`, `deco`, `deco-2`, `lotus-*`). No raw hex outside `app/globals.css` (exceptions checked by the script: `lib/palette.ts`, `app/icon.svg`). `npm run lint` runs `scripts/check-colors.mjs`.
- Fonts: Instrument Serif (one weight, 400, and its italic) for the name and every heading; Lora for everything else: body 18 to 22px (clamp), weight 400, line-height 1.7. No text below 16px except `text-label` (12 to 14px caps labels, `muted`). Total font files on the page under 250 KB.
- Font loading: OFL fonts via `next/font/google`, which self-hosts them at build time. No CDN `<link>`s or runtime font requests.
- Headings are plain text in Instrument Serif. Letter ornaments and the hero flourish are **deferred, revisit after launch**: don't use `OrnamentedHeading` or the ornament SVGs on the site. If revisited, they stay our own artwork, never copied from the reference image or another font.
- Keep the diff small. Do not refactor unrelated code in a feature change.

## Dependencies
- No new dependencies without asking Vedii first. Approved: `motion`; `three` for the pond only (2026-12-28; first approved for one lotus, 2026-12-09).
- Prefer platform features (native `<dialog>`, CSS, `next/font`, `next/image`) over libraries.

## Accessibility (required)
- WCAG 2.2 AA contrast for all text. Check pairs with a contrast tool when colors change.
- Follow the contrast table in `Design.md`. Body text 4.5:1 or better: `fg`, `muted` and `action` on `bg` or `surface`, and `bg` on `action` (buttons). `accent` is large text and UI only on the light theme (Rust 4.37); Gold on dark may be any text (6.03). `deco` and `deco-2` are decoration only. The lint fails if a body-text pair falls under 4.5:1.
- Decorative drawings (the pond's canvas, the alpona rings) are `aria-hidden`, `pointer-events: none` and behind content. Each SVG under 20 KB.
- Every interactive element has a visible focus style and is reachable by keyboard.
- Images have meaningful `alt`. Decorative SVG uses `aria-hidden="true"`.
- One `h1` (name) and logical heading order below it.
- Respect `prefers-reduced-motion`: the pond is a still per section; no scroll-linked or looping motion anywhere. All content still appears.
- Decorative SVGs (lotus, alpona) are `aria-hidden`.
- Touch targets at least 44 by 44 px.
- Page language set (`lang="en"`). Skip link to main content.

## Performance (required)
- Use `next/image` for all raster images with explicit width and height.
- Portrait and screenshots: WebP or AVIF, under 200 KB each where possible.
- SVG alpona and lotus files optimized (SVGO-style) and under 20 KB each.
- No layout shift: reserve space for images and fonts (`next/font` with `display: swap`).
- Outside the pond, animate only `transform` and `opacity` (exceptions are named in `Motion.md`).
- Budgets are in `Motion.md`.

## The pond (2026-12-28, the only WebGL on the site)
- **The page comes first.** It is complete and readable before, without and after the 3D: no JS, no WebGL, a weak device, a failed download. Anything the 3D waits on has a time limit, with one clean retry. A word is handed to the 3D only once a frame has been drawn, and handed back if the 3D stops. The swap never shifts the layout.
- **Every word stays HTML.** The name is the `<h1>` and the tools are a real list, also while the 3D draws them.
- **One scene, one worker, one loop.** three.js runs in a Web Worker on an OffscreenCanvas, loaded lazily, never in first-load JS. It stops while covered, hidden or in a background tab. Budgets are in `Motion.md`.
- **Made in code.** No model files, textures, environment maps or loaders. The only images it loads are the project covers.
- **Palette only:** colours are read from the CSS tokens at run time, no raw hex in components.
- **Nothing is locked:** no scroll hijacking, no loading page, no input lock. The camera follows the scroll; it never drives it.
- **Text over the scene** sits on a soft patch of the page's own `bg`. Contrast is measured on the rendered pixels, in both themes: 4.5:1, or 3:1 for large text. This covers the page's text; check the words the 3D draws by eye.
- Decorative: the canvas is `aria-hidden` and takes no pointer events.

## Readability (V2 Phase 01, 2026-12-10)
- No texture or line art directly behind body text; over the pond, text gets its patch of `bg` (see "The pond").
- Body text never fades with the scroll: entrance animations only, once. One exception (2026-12-28): the landing text stays through the opening and steps aside as the dive starts, just before the gold, and the Selected Work opener while the gold fills the view.
- Body text 4.5:1 or better in both themes, enforced by `npm run lint`.
- Dev markers ("TODO: ask Vedii", "draft from README, confirm") render only in `npm run dev`; production builds never show them (checked on the built HTML).

## Theme bloom (2026-12-10)
- The theme is applied once per click, inside the View Transition callback; the inline no-flash script, the `localStorage` save and the theme-color update stay as they are.
- Never leave the page half-themed: every path (View Transition, lotus-veil fallback, error) ends with the new theme applied.
- No dependency; under 3 KB gzip. Animate only mask, clip-path and opacity. Reduced motion: instant.

## SEO (required)
- Unique `<title>` and meta description. Open Graph and Twitter card tags.
- No structured data (JSON-LD): Vedii wants only the invisible link-preview basics, title and description (2026-12-09).
- Never show a location: not in the copy, metadata or structured data.
- `sitemap.ts` and `robots.ts`.
- Semantic HTML: `main`, `section` with headings, `nav`, `footer`.
- Real text for all content. Do not hide copy inside images or animations.

## Visual avoid list
- No terminal, cyberpunk, neon or scanline effects.
- No 3D carousels or tilt cards. The only WebGL is the pond.
- No color overuse. Follow the 60 / 30 / 10 split in `Design.md`.
- No gradient text, glassmorphism or glowing shadows. (Glow inside the 3D scene is light, not a shadow.)
- No emoji as decoration in headings or labels.

## Copy
- Plain, specific sentences. Results and numbers only when true and sourced in `Content.md`.
- Never invent facts, metrics, dates or quotes. Use `TODO: ask Vedii`.

## Definition of done (every change)
- Builds with no TypeScript or lint errors.
- Checked at mobile and desktop widths.
- Keyboard pass and reduced-motion pass.
- `docs/Memory.md` updated.

## Selected Work: the grain gallery (2026-12-29, replaces the V2 Phase 02 gallery)
- Only real screenshots of public pages (no logins) or a labelled "Screenshot coming" placeholder. Never a made-up interface or cover. Exception (approved by Vedii 2026-12-28): Assay's app is not online, so its case study uses screenshots of the local app, on real data from a database copy, and its cover is its own 3D still. Images are WebP, under 120 KB, no metadata, with alt text and fixed dimensions; the first project's image is not lazy-loaded.
- No screenshot may show a location.
- Grains may take a screenshot's true colours (no light or tone mapping). Everything else stays on the palette.
- The pinned layout is an enhancement of plain HTML cards; with no JS, no WebGL or reduced motion, the cards are the page. The HTML image is only ever hidden with opacity, and only while the grains own it.
- Only the visible project's links can be clicked; they work during a change. No scroll hijacking, no forced snap.
- Text is never shrunk to fit. A card too tall for the screen saves height one step at a time, only as far as needed: on wide screens Stack goes (it stays in the case study), then the short "What I built" if there is one. On phones: team or solo moves to the number's line, Stack goes, the short "What I built", the case-study link joins the buttons (44px targets kept), the picture at 75%, then "What I built" goes to the case study (picture back at full width if that fits). "My contribution", GitHub, the live link and the case study always show. If a card still does not fit, the gallery does not pin: plain stacked cards with all the text. A short version (`builtShort`) is Vedii's wording only; the case study keeps the full text.
- Case-study text comes only from the README or Vedii's fields; an unknown field shows nothing in production. Team work keeps its "What the team built" label; Luma's planned features stay labelled planned.
- The case study is a native modal `<dialog>` (focus moves in, Escape closes, focus returns, background inert). This is the one exception to "no modals" in `Architecture.md`.

## Remaining sections (V2 Phase 03)
- Every animation must communicate, orient or reveal (Bloom, Grow, Unfold, Drift). No autoplay loops outside the pond's water: the Itera demo plays once and stops offscreen; Pengu loads only on request.
- Creative Lab miniatures are demos, not claims: generated swatches may use any colour (OKLCH, made in the browser, never text); the site chrome stays on the palette. The Itera sort is our own small example. Pengu runs from its own live URL in a sandboxed iframe (`allow-scripts allow-same-origin`, `referrerpolicy="no-referrer"`), never copied.
- Contact actions (email, Copy email, GitHub, LinkedIn) are never hidden, delayed or animated.
- My Story facts, dates, scores, certificates and links are exactly as in Content.md.
- "Used in:" is derived from `content/work.ts` by whole-word matches only; nothing hand-picked.
- No percentage bars, skill levels or ratings anywhere.
- `/type-specimen` stays out of production (`page.dev.tsx`, checked on the build output).
