# Rules

## Build principles
- Prefer small, reusable components. One job per component. Split when a file passes about 150 lines or repeats markup.
- Server components by default. Add `"use client"` only where state, effects or Motion need it.
- Content in `content/`, not hardcoded in components.
- Five colours only, in both themes: Rose, Rust, Tan, Maroon, Gold (Design.md, updated 2026-12-10; Olive removed). Four lotus-only colours (Shade, Deep, Wine, Blush) for the lotus and backdrop drawings, never text. No white, black or grey; tints only as `color-mix()` or opacity of the five. Components use only the semantic tokens (`bg`, `surface`, `fg`, `muted`, `accent`, `line`, `deco`, `deco-2`, `lotus-*`). No raw hex outside `app/globals.css` (exceptions checked by the script: `lib/palette.ts`, `app/icon.svg`). `npm run lint` runs `scripts/check-colors.mjs`.
- Fonts: Bodoni Moda (600) for the hero name only (V2 Phase 01); Cormorant Garamond (600 to 700, italic for the hero tagline) for headings; Lora for everything else: body 18 to 22px (clamp), weight 400, line-height 1.7. No text below 16px except `text-label` (12 to 14px caps labels, `muted`). Total font files on the page under 250 KB.
- Font loading: `next/font/local` for our own files, and Google-hosted OFL fonts via `next/font/google`, which self-hosts them at build time. No CDN `<link>`s or runtime font requests. Ship woff2 subsets, never raw TTF/OTF.
- Headings are plain Cormorant Garamond 600. Letter ornaments and the hero flourish are **deferred, revisit after launch**: don't use `OrnamentedHeading` or the ornament SVGs on the site. If revisited, they stay our own artwork, never copied from the reference image or another font.
- Keep the diff small. Do not refactor unrelated code in a feature change.

## Dependencies
- No new dependencies without asking Vedii first. Approved: `motion`; `three` for the Phase 8 lotus only, now the loading page (2026-12-09).
- Prefer platform features (native `<dialog>`, CSS, `next/font`, `next/image`) over libraries.

## Accessibility (required)
- WCAG 2.2 AA contrast for all text. Check pairs with a contrast tool when colors change.
- Follow the contrast table in `Design.md`. Body text 4.5:1 or better: `fg`, `muted` and `action` on `bg` or `surface`, and `bg` on `action` (buttons). `accent` is large text and UI only on the light theme (Rust 4.37); Gold on dark may be any text (6.03). `deco` and `deco-2` are decoration only. The lint fails if a body-text pair falls under 4.5:1.
- Backdrops (grain, vine frames, corner lotuses, work washes) are decorative: `aria-hidden`, `pointer-events: none`, behind content, never reducing text contrast below 4.5:1, each SVG under 20 KB, no image files.
- Every interactive element has a visible focus style and is reachable by keyboard.
- Images have meaningful `alt`. Decorative SVG uses `aria-hidden="true"`.
- One `h1` (name) and logical heading order below it.
- Respect `prefers-reduced-motion`: the loading page shows the coloured SVG lotus still, with the prompt; no burst or orbit; the hero reveal is a plain scroll-linked cross-fade. No scroll-linked strokes, no looping motion. Content and line art still appear, static.
- Decorative SVGs (lotus, alpona, vine) are `aria-hidden`.
- Touch targets at least 44 by 44 px.
- Page language set (`lang="en"`). Skip link to main content.

## Performance (required)
- Use `next/image` for all raster images with explicit width and height.
- Portrait and screenshots: WebP or AVIF, under 200 KB each where possible.
- SVG alpona and lotus files optimized (SVGO-style) and under 20 KB each.
- No layout shift: reserve space for images and fonts (`next/font` with `display: swap`).
- Animate only `transform` and `opacity` (plus colour on the loading-page lotus).
- Budgets are in `Motion.md`.

## 3D lotus (Phase 8, the only WebGL on the site)
- One procedural lotus built in code (five petal layers, gold rims, stamen crown), on the loading page only. No model files, textures, environment maps, loaders or downloaded assets.
- `three` only; named imports from `"three"`. No OrbitControls, loaders or react-three-fiber unless required (and explained).
- Loaded with a dynamic `import()` after the page is interactive (`requestIdleCallback`), in its own client chunk. three.js runs in a Web Worker on an OffscreenCanvas, so it never blocks the main thread. First-load JS must not grow beyond the small gate in `Preloader` (+0.7 KB brotli over the pre-3D site); the 3D chunk has its own budget in `Motion.md`.
- devicePixelRatio capped at 2. Render only while the tab is visible and the overlay is up. One renderer and one loop; dispose geometries, materials, renderer and listeners when the overlay closes.
- Capable browsers never see the SVG lotus: first paint is the pink overlay with a tiny pulsing ring until the 3D bud is ready. The SVG lotus plays the same sequence (bloom, fill, prompt, burst and orbit) with CSS transform, opacity and colour only, but only as the fallback: no WebGL, no OffscreenCanvas, fewer than 4 cores or Save-Data, software WebGL, a slow frame check, or 3D not ready within 3.5s; and as the still under reduced motion.
- The loading overlay never hides the hero from the DOM: the hero is rendered (opacity 1) underneath, so SEO and LCP are unaffected.
- Without JS there is no overlay and no pinned stage: the hero shows at once (an overlay could not be dismissed without JS).
- The loading page plays on every load and reload (no session flag). `history.scrollRestoration = "manual"` and scroll to 0 on load, so a reload never lands mid-page behind the overlay.
- Input is locked during the burst only (about 1.2s): wheel and touch momentum are swallowed meanwhile. The landing stage holds at its end until scrolling stops, and nothing after the hero is rendered until then, so no flick can carry the page past the hero.
- Never shifts layout: the lotus box is sized in CSS. The canvas and SVG are decorative and `aria-hidden`; Skip and the prompt are real buttons.
- Palette only: colours are read from the theme's CSS variables, no raw hex in components.

## Pearl and portrait burst (2026-12-10)
- The pearl exists only on the loading page and step 4 of the reveal (Motion.md). After the burst every pearl and burst element is removed from the DOM, with its listeners: no pearl anywhere else on the site.
- The DOM pearl and burst animate transform and opacity only; the portrait's forming mask is the one exception (a radial mask on one image for 0.9s), and it is `none` once the reveal is done.
- The portrait's space is reserved from the start (CLS 0) and it always ends fully visible with its alt text; without JS or under reduced motion it never depends on the burst.

## Readability (V2 Phase 01, 2026-12-10)
- No texture or decorative backdrop behind the name or any text (the parchment grain is gone; backdrops stay in margins and behind visuals).
- Body text never fades with the scroll: entrance animations only, once.
- Body text 4.5:1 or better in both themes, enforced by `npm run lint`.
- Dev markers ("TODO: ask Vedii", "draft from README, confirm") render only in `npm run dev`; production builds never show them (checked on the built HTML).

## Theme bloom (2026-12-10)
- The theme is applied once per click, inside the View Transition callback; the inline no-flash script, the `localStorage` save and the theme-color update stay as they are.
- Never leave the page half-themed: every path (View Transition, lotus-veil fallback, error) ends with the new theme applied.
- No dependency; under 3 KB gzip. Animate only mask, clip-path and opacity. Reduced motion: instant.

## Hero name photo (2026-12-10)
- The heading is real text (`<h1>`, accessible name "Bedantika Mondal"); the photo is only its background, and since V2 Phase 01 only on hover (fine pointers). It must stay readable when the photo is missing (solid `fg` underneath) and without `background-clip: text`.
- The photo's colours are the duotone stops in Design.md; images under 50 KB each, pre-rendered (no runtime filter), and no metadata in any image file.

## SEO (required)
- Unique `<title>` and meta description. Open Graph and Twitter card tags.
- No structured data (JSON-LD): Vedii wants only the invisible link-preview basics, title and description (2026-12-09).
- Never show a location: not in the copy, metadata or structured data.
- `sitemap.ts` and `robots.ts`.
- Semantic HTML: `main`, `section` with headings, `nav`, `footer`.
- Real text for all content. Do not hide copy inside images or animations.

## Visual avoid list
- No terminal, cyberpunk, neon or scanline effects.
- No 3D carousels or tilt cards. The only WebGL is the loading-page lotus, under "3D lotus" below.
- No color overuse. Follow the 60 / 30 / 10 split in `Design.md`.
- No gradient text, glassmorphism or glowing shadows.
- No emoji as decoration in headings or labels.

## Copy
- Plain, specific sentences. Results and numbers only when true and sourced in `Content.md`.
- Never invent facts, metrics, dates or quotes. Use `TODO: ask Vedii`.

## Definition of done (every change)
- Builds with no TypeScript or lint errors.
- Checked at mobile and desktop widths.
- Keyboard pass and reduced-motion pass.
- `docs/Memory.md` updated.

## Selected Work gallery (V2 Phase 02)
- Only real screenshots of public pages (no logins) or a labelled "Screenshot coming" placeholder. Never a made-up interface or cover. Exception (approved by Vedii 2026-12-28): Assay's app is not online, so its case study uses screenshots of the local app, on real data from a database copy, and its cover is its own 3D still. Images are WebP, under 120 KB, no metadata, with alt text and fixed dimensions; the first project's image is not lazy-loaded.
- No screenshot may show a location (so Nikot-e-Metro's map is not published).
- The pinned layout is an enhancement of semantic HTML cards; with no JS, touch, small screens or reduced motion, the cards are the page. Actions (GitHub, Live) are always visible, never behind an animation or hover.
- The active project is derived only from the scroll progress; chapter buttons and deep links scroll, they never set a separate state. No scroll hijacking, no forced snap.
- Case-study text comes only from the README or Vedii's fields; an unknown field shows nothing in production. Team work keeps its "What the team built" label; Luma's planned features stay labelled planned.
- The case study is a native modal `<dialog>` (focus moves in, Escape closes, focus returns, background inert). This is the one exception to "no modals" in `Architecture.md`.

## Remaining sections (V2 Phase 03)
- Every animation must communicate, orient or reveal (Bloom, Grow, Unfold, Drift). No autoplay loops and no constant motion: the Itera demo plays once and stops offscreen; Pengu loads only on request.
- Creative Lab miniatures are demos, not claims: generated swatches may use any colour (OKLCH, made in the browser, never text); the site chrome stays on the palette. The Itera sort is our own small example. Pengu runs from its own live URL in a sandboxed iframe (`allow-scripts allow-same-origin`, `referrerpolicy="no-referrer"`), never copied.
- Contact actions (email, Copy email, GitHub, LinkedIn) are never hidden, delayed or animated.
- My Story facts, dates, scores, certificates and links are exactly as in Content.md.
- "Used in:" is derived from `content/work.ts` by whole-word matches only; nothing hand-picked.
- No percentage bars, skill levels or ratings anywhere.
- `/type-specimen` stays out of production (`page.dev.tsx`, checked on the build output).
