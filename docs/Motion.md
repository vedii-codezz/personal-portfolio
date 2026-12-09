# Motion

Motion is a supporting element, not decoration. Every animation must help the reader understand order or focus. Use Motion (framer-motion) for component animation and plain SVG stroke-dash for the alpona and lotus line drawings.

## Loading page (Phase 8 rework, replaces the Phase 3 preloader)
- **States on `html[data-intro]`**, set first by the inline script (`components/motion/intro-script.ts`) before first paint when `sessionStorage["intro-played"]` is unset (then it sets the flag):
  - unset: no JS, or already played this session (reloads too). No overlay, hero visible.
  - `play`: the full sequence.
  - `still`: `prefers-reduced-motion`. Coloured lotus and prompt shown at once, no animation.
  - `burst` (from `play`) and `fade` (from `still`): the visitor asked to go on. Scroll unlocks now.
  - `skip`: Skip pressed.
  - `done`: overlay closed; client navigation never replays it.
- **Scroll lock:** `overflow: hidden` on `html` in `play` and `still`, with `scrollbar-gutter: stable` so unlocking doesn't shift layout.
- **Hero under the overlay:** fully rendered at opacity 1 (LCP and SEO unaffected). When the burst, fade or Skip starts, its intro animations begin (`both`), hidden behind the still-opaque overlay.
- **SVG first:** the SVG lotus paints with the first frame and its sequence is pure CSS. When the 3D worker is ready, the canvas cross-fades over it (600ms) and continues on the same clock (the host sends the elapsed time of the CSS timeline). If 3D fails at any point, the SVG shows again, still in sync.

## Sequence on first visit (`play`)
1. **Bloom, 0 to 2.5s:** the bud opens, outer layer first (layers start 0.2s apart, each 1.7s, ease-out). Petals are pearl ivory.
2. **Fill, 2.5 to 5.5s:** a colour front rises from base to tip, layer by layer outward in (layers 0.45s apart, each 1.2s). The centre glow grows with it. Then the lotus rests: a gentle breathe (6s cycle) and a slow turn.
3. **Prompt, from 5.5s:** "Scroll To Load More" fades in (500ms) with a chevron that bobs gently. Input is accepted from here. After 10 more seconds with no input, the pulse becomes stronger. Nothing ever auto-advances.
4. **Burst (`burst`), 0 to 1.2s after input:** each petal flies outward along its own direction with its own spin and fades; outer layers first, inner layers up to 150ms later (each flight 1.05s); rims fade with the petals. The overlay fades 0.8 to 1.2s.
5. **Hero intro:** name rises at 1.0s, text at 1.25s, portrait last at 1.5s (600ms). Focus moves to the hero heading when the overlay closes.
- **Input that bursts:** wheel, touch swipe, ArrowDown, PageDown, Space (anywhere), click or tap on the prompt, Enter on the prompt. Before the prompt: ignored, except Skip.
- **Skip:** visible from the first frame. Overlay fades in 250ms; name, text and portrait reveal at 0.1s, 0.25s and 0.4s.

## Scroll behaviour## Scroll behaviour
The page is one continuous scroll. Scroll-linked effects use Motion `useScroll` / `useTransform` and animate only transform and opacity (plus `pathLength` for line drawings). They follow the scroll in both directions: nothing is gated behind a click.

- **Scroll progress:** a fixed 2px Petal Dust line at the very top of the viewport, above the header. `scaleX` = page `scrollYProgress`, origin left. Hidden with reduced motion and without JS.
- **Selected Work chapters:** each project is its own tall section (at least one viewport high).
  - The project number ("01") and title stick: in a left column on desktop (`md` and up), and in a slim band under the header on mobile. They stay put while you scroll through that project.
  - The details flow beside or under the title: tagline, Problem, What I built, My contribution, Stack, Result, the screenshot placeholder, then the GitHub and Live buttons. Each item reveals as it scrolls into view: `useScroll({ target: item, offset: ["start 90%", "start 60%"] })` → opacity 0 → 1 and translateY 24px → 0. The screenshot rises 32px.
  - Details never sit inside a pinned, fixed-height panel, so long text can't be clipped on small screens.
  - **Implementation (Phase 4):** `ScrollReveal` and `ScrollProgress` call Motion `useScroll` and write `opacity` / `transform` straight onto the element in a `scrollYProgress.on("change")` handler, instead of using `<motion.div>`. Same effect, but the full motion component would add about 36 KB gzip; this way Phase 4 adds about 5 KB. `lib/useMotionAllowed.ts` gates everything: styles are applied only after hydration and only without reduced motion. `.scroll-reveal:focus-within` forces full visibility when a link inside gets keyboard focus.
  - Keyboard: tabbing to a button scrolls it into view, which reveals it.
- **Alpona dividers:** between the main sections, two mirrored Pomelo Olive arms (waves ending in curls, with dots) and a small Petal Dust lotus at the centre draw from 0% to 100% as the divider moves from 95% to 55% of the viewport height. The lotus draws first, then the arms grow outward. Scroll-linked, not time-based. The footer has one static alpona line with the preloader lotus at its centre.
- **My Story timeline (Phase 5 step A):** one client component (`StoryTimeline`) runs a single `useScroll` on the chapter list (offset "start 55%" to "end 55%"), with the 55% line of the viewport as the "reading line".
  - The vine spine (Olive Grove, stretched SVG, `pathLength=1`) draws via `stroke-dashoffset` = 1 − progress, so its tip sits on the reading line.
  - The lotus marker moves with `translateY` to the reading line, clamped to the list. Within the active chapter it opens from bud to bloom over the first 20% of the chapter and closes over the last 20% (it stays open in the last chapter). Petals use `rotate` via `--p`.
  - The active chapter is the last one whose top has passed the reading line. It sets the big year and date range (opacity cross-fade, 300ms), the "01 / 03" counter, and the dimming of the other chapters (an instant colour swap to Marsala; colour is never animated). The progress bar under the counter is `scaleX` = progress.
  - Reduced motion, no JS and before hydration: no marker, a small static open lotus at each chapter node, full vine, every chapter at full strength, year = chapter 1, counter "3 chapters".
- **Implementation (dividers):** `ScrollVar` (client) writes its own scroll progress into the CSS variable `--p`; CSS in `globals.css` ("Scroll-drawn line art") maps it to `stroke-dashoffset` (`.draw-path`, with `pathLength=1`), `opacity` (`.draw-dot`) and petal `rotate` (`.lotus-petal`). When `--p` is unset (no JS, reduced motion, before hydration) CSS treats it as 1: fully drawn, lotuses open. The story vine uses the same CSS classes but its own handler in `StoryTimeline`.
- **Reveal:** text blocks fade in with 16px rise, once, when 20% visible. No re-trigger on scroll up.

## Interaction
- Buttons and links: colour and underline transitions, 150ms ease-out.
- Work cards: top rule grows from left, 200ms.
- No hover-only information. Everything reachable by keyboard shows the same state on focus.

## Timing and easing
| Type | Duration | Easing |
|---|---|---|
| Micro (hover, focus) | 150ms | ease-out |
| Reveal | 500 to 700ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Stroke draw | scroll-linked or 1200 to 1800ms | ease-in-out |
| Loading page | bloom 2.5s, fill 3s, burst 1.2s | ease-out |

Do not animate: layout properties (width, height, top, left), box-shadow, or filter on large areas.

## Reduced motion
When `prefers-reduced-motion: reduce`:
- Loading page (`still`): the coloured lotus still, with the prompt and Skip; the burst is a plain 400ms fade; the hero appears without its rise. three.js is never loaded.
- Stroke draws render fully drawn (static): alpona dividers, the vine and the lotuses.
- No vine animation. All three chapters visible at once and at full strength; year shows chapter 1; counter reads "3 chapters".
- Selected Work: every detail, screenshot and button visible; no reveal. Sticky title and number stay (that's layout, not movement).
- No scroll-progress line.
- No looping or autoplay motion anywhere.

Implement with one shared hook in `lib/` (reduced motion via Motion's `useReducedMotion`, plus a mounted flag) and a CSS media query fallback.

## No JavaScript
- Scroll-linked components render their final, fully visible state on the server. Motion styles are applied only after hydration, and only when motion is allowed. Content is never hidden waiting for JS.

## Performance budgets (targets; measured in Phase 6)
**Phase 6 measurement (2026-12-09, production build, `next start` on localhost):**
- Lighthouse 13.7 mobile (simulated throttling), 3 runs: Performance, Accessibility, Best Practices and SEO all 100. FCP 0.9s, LCP 0.9s, TBT 30–40ms, CLS 0. Localhost has no real network latency, so re-run on the Vercel URL after deploy.
- JS on first load: 6 chunks; 151.3 KB transferred with gzip (local server), 127.2 KB with Brotli (what Vercel serves). Under budget on Vercel.
- Fonts: 191.7 KB (4 woff2), under the ~250 KB target. Portrait: 50 KB WebP via `next/image`. Total page: 421 KB.

- Hero LCP: under 2.5s on a mid-range phone on 4G (Lighthouse mobile).
- Cumulative Layout Shift: under 0.05.
- Total JS on first load (gzipped): under 150 KB, including Motion. **Measured in Phases 4 and 5:** about 148 KB actually transferred (brotli); Phase 5 added nothing measurable. Re-gzipped, Next 16 + React 19 alone are 178 KB and the Phase 4 page is 183 KB, so the framework itself is close to the limit. Keep new client code small.
- Animated elements: at most ~10 on screen at once. No animation of more than 2 large SVGs at the same time.
- Animation frame budget: 60fps on mid-range Android. Only `transform` and `opacity` animated.
- Each alpona or lotus SVG: under 20 KB. Loading-page SVG lotus under 12 KB raw (measured 11.9 KB, 1.2 KB gzip; 25 petals × 3 layers of paths, so the old single-path 10 KB target no longer fits). (All line art is inline and well under 2 KB each.)
- No video or Lottie files in v1.
- **3D lotus chunk (Phase 8):** three.js + scene in one lazy worker chunk, loaded at idle, never in first-load JS. **Budget: 120 KB brotli** for everything loaded lazily. At most one renderer and one worker; the loop stops when the tab is hidden and ends with the overlay.
  - Hero-lotus version (superseded, 2026-12-09): first-load 162.0 KB brotli; lazy 108.5 KB; Lighthouse Performance 97–98, TBT 170–200ms. A main-thread version had scored 76–88, which is why the scene runs in a worker.
  - Loading-page version (2026-12-09): first-load 162.3 KB brotli (original 161.6); lazy 110.8 KB (worker chunk with three 109.3, host 0.9, worker loader and runtime 0.6). Frames 60fps (p95 16.8ms, 0 over 20ms) on the main thread and in the worker, in bloom, fill and burst, at 1440 and 390px; SVG-only path the same. Lighthouse mobile ×3: Performance 99, TBT 30–50ms, CLS 0, simulated LCP 2.0s (now the portrait; observed 0.12–0.15s), other categories 100.
- Fonts: Cormorant woff2 is 116.6 KB (both styles). Lora is managed by `next/font/google`. Target total font weight under ~250 KB; measure in Phase 6.

## Open motion questions
- None open. (Skip: small "Skip" text button, bottom right, from the first frame. Pressing it fades the overlay in 250ms and reveals name, text and portrait at 0.1s, 0.25s and 0.4s.)

## Deferred: letter ornaments (revisit after launch)
The letter-ornament and hero-flourish stroke-draws (flourish 900ms, then each letter ornament 600ms with a 120ms stagger, between the name and the portrait; section-title ornaments drawn once on enter) are shelved. They are not in any phase. Spec kept in `Design.md`.
