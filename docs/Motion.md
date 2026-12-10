# Motion

Motion is a supporting element, not decoration. Every animation must help the reader understand order or focus. Use Motion (framer-motion) for component animation and plain SVG stroke-dash for the alpona and lotus line drawings.

## Loading page (Phase 8; burst then orbit since 2026-12-09)
- **Plays on every load and reload.** The inline script (`components/motion/intro-script.ts`) runs before first paint: `history.scrollRestoration = "manual"`, scroll to 0, and sets:
  - `html[data-intro]`: `play`, or `still` under `prefers-reduced-motion`.
  - `html[data-lotus]`: `wait` (pulsing ring; 3D loading) when OffscreenCanvas exists, at least 4 cores, no Save-Data and motion allowed; otherwise `svg`. Later `3d` (worker ready) or `svg` (worker failed, or not ready within 3.5s).
- **States of `data-intro`:** `play` · `still` · `burst` (about 1.2s, input locked) · `reveal` (pinned landing stage: orbit, then the hero; held at its end until scrolling stops) · `done` · unset (no JS: no overlay, no pinned stage).
- **Scroll lock:** `overflow: hidden` on `html` in `play`, `still` and `burst` (the burst only, not longer), plus non-passive wheel and touchmove handlers that swallow momentum meanwhile. `scrollbar-gutter: stable`, so unlocking doesn't shift layout.
- **First paint:** the pink overlay and the ring come from the first HTML. CSS is inlined into it (`experimental.inlineCss`), so no stylesheet request sits before first paint.
- **Hero under the overlay:** opacity 1 until the reveal starts (LCP, SEO). At that moment `--reveal` is 0 and the overlay is still opaque, so switching the hero to its scroll-linked opacity shows no jump.

## Sequence on every load (`play`)
1. **Ring, until ready (about 0.5 to 1s):** a tiny pulsing ring while the worker loads three.js and passes a 12-frame check behind it.
2. **Bloom, 0 to 2.5s after ready:** the bud fades in and opens, outer layer first (layers 0.2s apart, each 1.7s, ease-out). Pearl ivory.
3. **Fill, 2.5 to 5.5s:** a colour front rises base to tip, outside in (layers 0.45s apart, each 1.2s); the centre glow grows. Then rest: breathe and slow turn.
4. **Prompt, from 5.5s:** "Scroll To Load More" fades in with a bobbing chevron; input counts from here; a stronger pulse after 10s more; never auto-advances.
5. **Burst (`burst`), about 1s:** the petals fly outward with their own spin (inner layers up to 150ms later) onto the start of their own orbits; the stamen crown and shadow fade; a small glowing pearl (sphere plus glow) fades in at the centre over 0.6s. Input locked for the burst only (1.2s).
6. **Landing stage (`reveal`), scroll-linked:** the hero is pinned (sticky inside `.intro-wrap`, 250svh of extra scroll). `--reveal` = scroll / 250svh (Motion `useScroll`), sent to the worker as orbit progress; reversible.
   - **Orbit, 0 to 1:** each petal travels its own ellipse around the pearl (own semi-major and semi-minor axes, tilt and phase; together a soft halo), about 1.25 turns across the stage, with a slow tumble and perspective depth (nearer petals larger and brighter). A very slow idle drift keeps it alive when scrolling stops. Scrolling back turns it back.
   - **Pearl:** pulsing every 4s; fades out over the last third of the orbit (0.67 to 0.95) while the name rises.
   - **Interactive pearl (2026-12-10), from the burst until the orbit's last third:**
     - **Follow:** the pearl follows the pointer: target = the pointer projected onto the scene plane through the pearl's rest point (facing the camera), clamped to 35% of the viewport's shorter side from that rest point; moved by a damped spring (stiffness 60, damping 11, about 0.7 critical: smooth, slightly springy).
     - **Swirl:** each petal's ellipse is centred on its own lagging copy of the pearl position (exponential follow, rate 1.5 to 5 per second, random per petal), so petals trail like a swirl. Scroll still drives the angle; the idle drift stays.
     - **Glow:** stronger as the pointer nears the pearl (sprite up to +35%, centre light and emissive brighter), back to normal when far; the 4s pulse stays.
     - **Hold** (mouse button or finger held 180ms without scrolling): the pearl brightens a little and the orbits tighten about 15%; release relaxes them (eased about 0.15s). A tap does nothing special.
     - **Return to centre:** pointer leaves the window, 2s without movement (not while held), or touch release.
     - **Last third:** from 0.6 to 0.67 the interaction fades out and the pearl springs home; from 0.67 to 0.8 its offset (and the petals') is blended to exactly zero, so the name rises in the same spot. Scrolling back above 0.6 re-enables it.
     - **Touch:** the finger is tracked with passive `touchstart`/`touchmove`; never `preventDefault`, so a drag still scrolls the page (the burst's own scroll lock is unchanged).
     - **Off:** reduced motion (the pearl stays centred with its pulse) and the keyboard (decorative; Skip and the prompt stay the only controls).
     - **Implementation:** `components/motion/pearl-pointer.ts` listens on the main thread and only records state; the host sends it to the worker at most once per animation frame (one rAF, only when something changed). The worker owns the spring, the petal lag, glow and hold. SVG fallback: the pearl circle (in a `.lotus-pearl-follow` group) follows with the same spring on one main-thread rAF, transform only; the petals orbit as before.
   - **Release, 0.5 to 1:** the orbits widen and the petals drift outward; the whole lotus layer (petals and pearl) fades from 0.55 to 0.95; the background fades 0.5 to 0.8; name 0.6 to 0.78, text and buttons 0.7 to 0.88, portrait last 0.8 to 0.98 (each with a 16px rise).
   - At the end the scroll is held until it has been still for 400ms; then `done`, and the page scrolls on into Selected Work. Content after the hero is not rendered during `reveal`, so a flick stops at the end of the stage. The 3D loop pauses once the lotus layer has faded.
- **Input that bursts:** wheel, touch swipe, ArrowDown, PageDown, Space (anywhere), click or tap on the prompt, Enter on it. Before the prompt: ignored, except Skip.
- **Skip:** visible from the first frame; jumps to the end of the reveal (hero fully shown) and sets `done`.
- **Reduced motion (`still`):** coloured SVG lotus still, prompt visible at once. Input goes straight to `reveal`: no burst, no orbit; a plain scroll-linked cross-fade into the hero (no transforms). The SVG pearl shows still at the centre during the cross-fade (no pulse), fading on the same last third.

## Site pearl (asked by Vedii 2026-12-10)
A small glowing pearl that keeps the visitor company after the loading page and hops from section to section along a spiral. Plain DOM and CSS (no three.js), `components/motion/SitePearl.tsx`.
- **Element:** one fixed element (22px core desktop, 16px below `md`), `pointer-events: none`, `aria-hidden`, never focusable, `z-30` (under the header `z-40`, the loading overlay and its Skip `z-50`). Built by JS after hydration, so without JS it doesn't exist. Only `transform` and `opacity` change.
- **Loop:** one `requestAnimationFrame` loop for the pearl and its trail, requested only while something moves (hop, lean, fade, scroll) and stopped when the tab is hidden. It reads no layout: anchor positions are cached in document coordinates and re-measured on resize, on `data-intro` changes and on every section change; scroll comes from a passive scroll listener.
- **Handoff from the loading page:** the loading pearl sits exactly at its rest point from 0.8 of the stage (Interactive pearl) and fades out 0.67 to 0.95. Its screen centre and core diameter come from the worker (`home` message, re-sent on resize) or from the SVG pearl's box. While the stage shows (`reveal`, or scrolled back into it after `done`) and the stage progress is under 0.95, the site pearl sits there at the same size, fading in 0.67 to 0.95 as the loading one fades out. From 0.95 it spirals to the hero anchor, shrinking to its own size. Skip (or any time it was invisible): it appears at the active anchor and fades in, no spiral.
- **Anchors** (`data-pearl-anchor` on a small `aria-hidden` span; the pearl sits on its centre): Hero (right of the name), Selected Work heading, Minor Project Works heading, Pengu title, My Story (left of the vine, beside the marker), Tech Stack heading, Contact (after the email). Each sits in empty space or a gutter. An anchor hidden at some width (`display: none`) hides the pearl in that section instead of overlapping.
- **Active section:** an `IntersectionObserver` with a zero-height band at 50% of the viewport; the section crossing it is active. Between sections (a divider on the line) the last one stays.
- **Hop (spiral):** about 1.1s, easeInOutCubic on path progress `t`. Position = the straight line from where the pearl is now to the (live) target, plus an offset with angle 2π × 1.5 × t and radius R × sin(πt) (R 60px desktop, 36px mobile), y squashed to 0.6: an ellipse that widens, then tightens as it lands. Trail: 7 tiny gold dots on the pearl's last positions, fading, only while it hops (a fixed pool, transform and opacity). A new section mid-hop restarts the spiral from the current position: no queue, no teleport. Scrolling back up hops back the same way.
- **Long sections** (Selected Work, My Story; `data-pearl-anchor` carries a pin height): once the anchor scrolls above the pin (50% of the viewport for Selected Work, 55% for My Story, the vine marker's reading line), the pearl stays there in its gutter and drifts with the section's scroll progress by up to 40px (±20px). It leaves with the section's bottom edge.
- **Cursor (fine pointer and hover only):** the pearl leans toward the pointer (40% of the distance, at most 70px from its anchor) with a damped spring (stiffness 60, damping 11, as the loading pearl); the glow brightens near the pointer. Pointer leaving the window or 2s idle: back to the anchor. The normal cursor stays. Touch: no lean, only hops.
- **Reduced motion:** no spiral, trail, lean, drift or pulse: the pearl fades out, moves while invisible and fades in at the next anchor (opacity only).
- **Theme:** colours are CSS variables (`--pearl-core`, `--pearl-glow`), so a theme toggle repaints it live.

## Scroll behaviour
The page is one continuous scroll. Scroll-linked effects use Motion `useScroll` / `useTransform` and animate only transform and opacity (plus `pathLength` for line drawings). They follow the scroll in both directions: nothing is gated behind a click.

- **Scroll progress:** a fixed 2px Petal Dust line at the very top of the viewport, above the header. `scaleX` = page `scrollYProgress`, origin left. Hidden with reduced motion and without JS.
- **Selected Work chapters:** each project is its own tall section (at least one viewport high).
  - The project number ("01") and title stick: in a left column on desktop (`md` and up), and in a slim band under the header on mobile. They stay put while you scroll through that project.
  - The details flow beside or under the title: tagline, Problem, What I built, My contribution, Stack, Result, the screenshot placeholder, then the GitHub and Live buttons. Each item reveals as it scrolls into view: `useScroll({ target: item, offset: ["start 90%", "start 60%"] })` → opacity 0 → 1 and translateY 24px → 0. The screenshot rises 32px.
  - Details never sit inside a pinned, fixed-height panel, so long text can't be clipped on small screens.
  - **Implementation (Phase 4):** `ScrollReveal` and `ScrollProgress` call Motion `useScroll` and write `opacity` / `transform` straight onto the element in a `scrollYProgress.on("change")` handler, instead of using `<motion.div>`. Same effect, but the full motion component would add about 36 KB gzip; this way Phase 4 adds about 5 KB. `lib/useMotionAllowed.ts` gates everything: styles are applied only after hydration and only without reduced motion. `.scroll-reveal:focus-within` forces full visibility when a link inside gets keyboard focus.
  - Keyboard: tabbing to a button scrolls it into view, which reveals it.
- **Alpona dividers:** between the main sections, two mirrored `deco` arms (waves ending in curls, with dots) and a small `deco` lotus at the centre draw from 0% to 100% as the divider moves from 95% to 55% of the viewport height. The lotus draws first, then the arms grow outward. Scroll-linked, not time-based. The footer has one static alpona line with the preloader lotus at its centre.
- **My Story timeline (Phase 5 step A):** one client component (`StoryTimeline`) runs a single `useScroll` on the chapter list (offset "start 55%" to "end 55%"), with the 55% line of the viewport as the "reading line".
  - The vine spine (`deco`, stretched SVG, `pathLength=1`) draws via `stroke-dashoffset` = 1 − progress, so its tip sits on the reading line.
  - The lotus marker moves with `translateY` to the reading line, clamped to the list. Within the active chapter it opens from bud to bloom over the first 20% of the chapter and closes over the last 20% (it stays open in the last chapter). Petals use `rotate` via `--p`.
  - The active chapter is the last one whose top has passed the reading line. It sets the big year and date range (opacity cross-fade, 300ms), the "01 / 03" counter, and the dimming of the other chapters (an instant colour swap to `muted`; colour is never animated). The progress bar under the counter is `scaleX` = progress.
  - Reduced motion, no JS and before hydration: no marker, a small static open lotus at each chapter node, full vine, every chapter at full strength, year = chapter 1, counter "3 chapters".
- **Implementation (dividers):** `ScrollVar` (client) writes its own scroll progress into the CSS variable `--p`; CSS in `globals.css` ("Scroll-drawn line art") maps it to `stroke-dashoffset` (`.draw-path`, with `pathLength=1`), `opacity` (`.draw-dot`) and petal `rotate` (`.lotus-petal`). When `--p` is unset (no JS, reduced motion, before hydration) CSS treats it as 1: fully drawn, lotuses open. The story vine uses the same CSS classes but its own handler in `StoryTimeline`.
- **Backdrop parallax (2026-12-10):** corner lotuses, vine frames and work washes drift with the scroll by at most ±12px (`translateY` only), with a CSS scroll-driven animation (`animation-timeline: view()`), so no JS and no main-thread work; browsers without it show them still. Off under reduced motion. The grain is fixed and never moves.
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
| Loading page | bloom 2.5s, fill 3s, burst about 1s, then a scroll-linked orbit | ease-out; orbit linear with scroll |

Do not animate: layout properties (width, height, top, left), box-shadow, or filter on large areas.

## Reduced motion
When `prefers-reduced-motion: reduce`:
- Loading page (`still`): the coloured SVG lotus still, with the prompt and Skip; no burst or orbit; the hero reveal is a plain scroll-linked cross-fade. three.js is never loaded.
- Stroke draws render fully drawn (static): alpona dividers, the vine and the lotuses.
- Backdrops are still (no parallax).
- Site pearl: no spiral, trail, lean, drift or pulse; it cross-fades between anchors.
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
- Each alpona or lotus SVG: under 20 KB. Loading-page SVG lotus under 12 KB raw (measured 7.5 KB, 1.0 KB gzip since the strokes were removed; 11.9 KB before). (All line art is inline and well under 2 KB each.)
- No video or Lottie files in v1.
- **3D lotus chunk (Phase 8):** three.js + scene in one lazy worker chunk, loaded as soon as the page hydrates (behind the pulsing ring; since the video-review fixes), never in first-load JS. **Budget: 120 KB brotli** for everything loaded lazily. At most one renderer and one worker; the loop stops when the tab is hidden and ends with the overlay.
  - Hero-lotus version (superseded, 2026-12-09): first-load 162.0 KB brotli; lazy 108.5 KB; Lighthouse Performance 97–98, TBT 170–200ms. A main-thread version had scored 76–88, which is why the scene runs in a worker.
  - Loading-page version (2026-12-09): first-load 162.3 KB brotli (original 161.6); lazy 110.8 KB (worker chunk with three 109.3, host 0.9, worker loader and runtime 0.6). Frames 60fps (p95 16.8ms, 0 over 20ms) on the main thread and in the worker, in bloom, fill and burst, at 1440 and 390px; SVG-only path the same. Lighthouse mobile ×3: Performance 99, TBT 30–50ms, CLS 0, simulated LCP 2.0s (now the portrait; observed 0.12–0.15s), other categories 100.
  - After the video-review fixes (2026-12-09): first-load 162.5 KB brotli; lazy 110.3 KB (worker chunk 109.4, host 0.9). 3D ready about 0.45–0.55s after navigation on localhost. Frames 60fps (p95 16.7–16.8ms, 0 long frames) in ring, bloom, fill, burst and reform, and reveal, at 1440 and 390px, 3D and SVG. CLS 0. Lighthouse mobile ×3: Performance 98, 99, 99, TBT 50–130ms (three now loads at once instead of at idle), LCP 2.0s (the portrait). DevTools-throttled first paint: 0.84–0.91s with CSS inlined vs 1.53–1.57s with the stylesheet linked.
  - Orbit rework (2026-12-09): first-load 162.5 KB brotli (unchanged); lazy 111.2 KB (worker chunk 110.2, host 1.0), under 120 KB: the orbit, pearl sprite and shader tweaks cost about 0.9 KB. 3D ready about 0.72–0.75s after navigation (the canvas is now a viewport-sized square). Frames 60fps (p95 16.7–16.8ms) in bloom, fill, burst, orbit and release, at 1440 and 390px, 3D and SVG; one long frame at page load. CLS 0. Lighthouse mobile ×3: Performance 97, 97, 98; TBT 140–180ms (was 50–130); LCP 2.0s; other categories 100.
  - Pearl detail (2026-12-09): lazy 111.3 KB brotli (worker chunk 110.3, +0.1 KB for the sphere and glow), first-load 162.5 KB unchanged. Frames 60fps (p95 16.7–16.8ms) in every phase at 1440 and 390px, 3D and SVG. CLS 0. Lighthouse mobile ×3: Performance 97, 96, 98; TBT 130–190ms; LCP 2.0s; other categories 100.
  - Gold palette and backdrops (2026-12-10): Lighthouse mobile ×3 light 93/97/96, dark 97/95/97 (medians 96, 97), CLS 0, TBT 145–250ms (the long task is React hydration). Frames 60fps (p95 16.7–16.8ms) in the intro and scrolling, at 390 and 1440px, both themes. Backdrop SVGs each under 4 KB.
  - Interactive pearl (2026-12-10): lazy 112.4 KB brotli (worker 111.0, host 1.4), under 120 KB; first-load 163.8 KB. Frames 60fps (p95 16.8ms) while moving the pointer at 390 and 1440px. Lighthouse mobile 97, 97, 94 against 91, 95, 95 for the previous commit in an interleaved A/B (noise about ±3).
- Site pearl (2026-12-10): first-load 163.8 → 165.5 KB brotli (+1.7), 189.8 → 191.6 KB gzip (+1.8), which includes the component, anchors and handoff plumbing (so the component itself is under 1.8 KB gzip). Frames while hopping and retargeting every 0.7s: p50 16ms, p95 17ms, 3 of about 438 over 20ms, at 390 and 1440px. Lighthouse mobile ×3: light 98/98/99, dark 97/98/98; a11y 100, CLS 0, TBT 57–90ms.
- Fonts: Cormorant woff2 is 116.6 KB (both styles). Lora is managed by `next/font/google`. Target total font weight under ~250 KB; measure in Phase 6.

## Open motion questions
- None open. (Skip: small "Skip" text button, bottom right, from the first frame. Pressing it fades the overlay in 250ms and reveals name, text and portrait at 0.1s, 0.25s and 0.4s.)

## Deferred: letter ornaments (revisit after launch)
The letter-ornament and hero-flourish stroke-draws (flourish 900ms, then each letter ornament 600ms with a 120ms stagger, between the name and the portrait; section-title ornaments drawn once on enter) are shelved. They are not in any phase. Spec kept in `Design.md`.
