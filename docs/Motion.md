# Motion

Motion is a supporting element, not decoration. Every animation must communicate, orient or reveal. Use Motion (framer-motion) for component animation and plain SVG stroke-dash for the alpona and lotus line drawings.

## Motion words (V2 handbook, 2026-12-10)
- **Bloom:** opening and gentle scaling: the loader petals, the My Story buds, the final Contact lotus.
- **Grow:** lines and vines: SVG paths, progress bars, the My Story vine, the golden line into Selected Work, the Tech Stack icons.
- **Unfold:** masked reveals and layering: the hero name, the project media and titles, the Creative Lab cards.
- **Drift:** ambient only, never constant distraction: the backdrop parallax.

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
3. **Fill, 2.5 to 5.5s:** a colour front rises base to tip, outside in (layers 0.45s apart, each 1.2s); the centre glow grows. Then rest: breathe and slow turn. **If the visitor bursts before the fill ends (V2 Phase 01),** the fill completes in 0.4s in 3D; the SVG lotus shows full colour at once.
4. **Prompt, from 2.5s (V2 Phase 01; was 5.5s):** "Scroll To Load More" fades in with a bobbing chevron as soon as the bloom has finished, while the fill plays; input counts from here, so nobody waits for the fill; a stronger pulse after 10s more; never auto-advances. Skip is visible from the first frame.
Steps 1 to 5 below are the loading-to-hero sequence (reworked by Vedii 2026-12-10). Stage progress `p` = scroll / 250svh, written as `--reveal`.
5. **Step 1, user scroll:** the visitor scrolls (or uses any input below) from "Scroll To Load More". Nothing changes before this.
6. **Step 2, petal burst (`burst`), about 1s:** the petals fly outward with their own spin (inner layers up to 150ms later) onto the start of their own orbits; the stamen crown and shadow fade; the glowing pearl (sphere plus glow) fades in at the centre over 0.6s. Input locked for the burst only (1.2s).
7. **Step 3, petals revolve around the pearl (`reveal`, p 0 to 0.5), scroll-linked:** the hero is pinned (sticky inside `.intro-wrap`, 250svh of extra scroll); `p` is sent to the worker as orbit progress; reversible.
   - **Orbit:** each petal travels its own ellipse around the pearl (own semi-major and semi-minor axes, tilt and phase; together a soft halo), about 1.25 turns across the stage, with a slow tumble and perspective depth. A very slow idle drift keeps it alive when scrolling stops. Scrolling back turns it back. The orbits widen from 0.5.
   - **Pearl:** pulsing every 4s.
   - **Interactive pearl (2026-12-10):**
     - **Follow:** the pearl follows the pointer: target = the pointer projected onto the scene plane through the pearl's rest point (facing the camera), clamped to 35% of the viewport's shorter side from that rest point; moved by a damped spring (stiffness 60, damping 11, about 0.7 critical).
     - **Swirl:** each petal's ellipse is centred on its own lagging copy of the pearl position (exponential follow, rate 1.5 to 5 per second, random per petal), so petals trail like a swirl. Scroll still drives the angle; the idle drift stays.
     - **Glow:** stronger as the pointer nears the pearl (sprite up to +35%, centre light and emissive brighter); the 4s pulse stays.
     - **Hold** (mouse button or finger held 180ms without scrolling): the pearl brightens a little and the orbits tighten about 15%; release relaxes them (eased about 0.15s). A tap does nothing special.
     - **Return to centre:** pointer leaves the window, 2s without movement (not while held), or touch release.
     - **End of the follow (p 0.48):** the follow target freezes where the cursor left it; the pearl settles there (it does not go back to the centre). Scrolling back above 0.48 re-enables the follow.
     - **Touch:** the finger is tracked with passive `touchstart`/`touchmove`; never `preventDefault`, so a drag still scrolls the page.
     - **Off:** reduced motion and the keyboard (decorative; Skip and the prompt stay the only controls).
     - **Implementation:** `components/motion/pearl-pointer.ts` listens on the main thread and only records state; the host sends it to the worker at most once per animation frame. The worker owns the spring, the petal lag, glow and hold, and posts the pearl's screen position and core size every frame until the descent.
8. **Step 4, the pearl descends to the portrait and bursts (p 0.5 to 0.92):**
   - **Handover, 0.5 to 0.56:** a DOM pearl (`components/motion/pearl-burst.ts`, CSS core and glow, transform and opacity only) appears on the 3D pearl's live screen position at its size while the 3D pearl fades out, so the pearl stays visible when the lotus layer fades.
   - **Loading screen lifts:** the petals (the whole lotus canvas) fade 0.52 to 0.68; the background fades 0.55 to 0.72; the name rises in 0.6 to 0.74 and the tagline, text and buttons 0.66 to 0.8 (16px rise). **The portrait stays hidden.**
   - **Descent, 0.72 to 0.9:** the pearl travels from where the cursor left it to the centre of the portrait box along a soft S curve (a cubic Bézier whose handles bow sideways by 15% of the distance, opposite ways), eased in and out; its glow grows by 25%. The portrait box is read at runtime (at the start of the descent and on resize). If the box is partly below the fold (a phone, where the pinned hero is taller than the screen), the pearl lands at the centre of the box's visible part. The descent follows the scroll but moves at most 2.5× its length per second, so a hard flick still shows it (about 0.4s).
   - **Swell, 0.9 to 0.92:** at the portrait the pearl swells by up to 45% (same speed limit).
   - **Burst, once the pearl has arrived and p ≥ 0.92 (`html[data-burst]`, CSS):** the pearl pops (core and glow scale up and fade, 350ms); a soft gold flash (peak about 150ms, gone by 700ms); one thin ripple ring (scale 0.2 to 2.4, fading, 800ms); 12 gold sparks fly 60 to 120px outward and fade (700 to 900ms, slightly staggered). The portrait forms from the burst point: a soft radial mask (`--pm`, a registered custom property) grows from the pearl’s position to beyond the box (1s, ease-in-out) while the portrait fades from 0 to 1 (700ms). The flash and sparks have faded by the time the portrait has settled.
   - **Reverse:** scrolling back above 0.92 while still in the stage removes `data-burst`: the portrait mask shrinks back to the point and it fades out, the pearl re-forms and swells down, rises back along the curve, hands back to the 3D pearl at 0.5 to 0.56, and the follow resumes above 0.48. The sparks don't replay backwards (they're spent).
   - **Hard flick:** the speed limit means the pearl still descends and the burst still plays once; the end hold waits for it.
9. **Step 5, normal scroll with no pearl (`done`):** the stage's end holds until scrolling has been still for 400ms **and** the burst has finished (about 1s). Then `done`: the DOM pearl and every burst element are removed, the 3D worker is disposed, the pointer tracker and all loading-page listeners stop, `--reveal` is fixed at 1 and the overlay is hidden. Scrolling back up later shows the pinned hero with the portrait and no pearl or lotus. Content after the hero renders only from `done`, so no flick can carry the page past step 4.
- **Input that bursts:** wheel, touch swipe, ArrowDown, PageDown, Space (anywhere), click or tap on the prompt, Enter on it. Before the prompt: ignored, except Skip.
- **Skip:** visible from the first frame; jumps to the end of the stage and sets `done` at once (hero and portrait shown, no pearl, no burst).
- **Reduced motion (`still`):** coloured SVG lotus still, prompt visible at once. Input goes straight to `reveal`: no burst, orbit, pearl, descent or sparks; a plain scroll-linked cross-fade into the hero (no transforms) and the portrait fades in at the end of the stage (0.8 to 0.98).
- **SVG fallback** (no WebGL, no OffscreenCanvas, low power): the same five steps. The SVG petals burst and orbit; the pearl is the DOM pearl from the burst on (fades in 0.6s at the lotus centre, follows the pointer with the same spring and freeze, then the same descent and burst). No JS: no overlay, the hero and portrait are simply visible.

## Hero name (2026-12-10; V2 Phase 01: Bodoni Moda, solid, photo on hover only)
- **V2 Phase 01:** the drift below runs only while the name is hovered on a fine pointer (the photo fill is hover-only). The entrance line rise stays.
- **Entrance (part of step 4, scroll-linked from `--reveal`):** each line rises out of its own mask: "BEDANTIKA" over 0.6 to 0.7 of the stage, "MONDAL" over 0.64 to 0.74 (translateY 105% to 0). The photo inside settles from scale 1.15 to 1 over 0.6 to 0.8. Reversible with the scroll; Skip jumps to the end.
- **Idle:** the photo drifts very slowly inside the letters (left to right and back, 40s per pass, ease-in-out, looping): a registered custom property animated in CSS, feeding `background-position`.
- **Pointer parallax:** not built (it was optional); the drift alone carries the motion.
- **Exception to "transform and opacity only":** the drift and the scale animate `background-position` and `background-size` of the two name lines (a repaint of the two text lines, no layout).
- **Reduced motion:** no rise, drift or scale; the final state at once. No JS: the final state.

## Scroll behaviour
The page is one continuous scroll. Scroll-linked effects use Motion `useScroll` / `useTransform` and animate only transform and opacity (plus `pathLength` for line drawings). They follow the scroll in both directions: nothing is gated behind a click.

- **Scroll progress:** a fixed 2px Petal Dust line at the very top of the viewport, above the header. `scaleX` = page `scrollYProgress`, origin left. Hidden with reduced motion and without JS.
- **Selected Work: pinned cinematic gallery (V2 Phase 02).** Desktop with motion only; everything else gets the stacked cards (no pin, no reveal, no hover).
  - **One source of truth:** Motion `useScroll` on the gallery, offset `start 3rem` → `end end`, gives `p` (0 to 1) over 420vh. `active = min(n − 1, floor(clamp(p, 0, 1) × n))` (n = number of projects, 6), computed in the scroll callback and written to the cards (`data-pos` = before, active or after; `inert` on the inactive) **synchronously**, in the same frame. Reverse scroll restores the previous project. No snapping, no wheel handling, no hijacking.
  - **Scroll-linked (no easing):** the progress bar `scaleX(p)`; the active screenshot's parallax, `translateY` from +12px to −12px across its own share of the scroll.
  - **On each project change (CSS transitions, so a new change retargets any running one from where it is; nothing queues):** outgoing title slides to −105% (or +105% when scrolling back) inside its mask while the incoming comes from the other side, 0.55s; incoming screenshot `clip-path: inset(0 0 100% 0)` → `inset(0)` in 0.7s, on top, while the outgoing fades 1 → 0 in 0.6s; screenshot scale 1.04 → 1 over 0.8s; odometer digits roll in 0.35s (screen readers get "Project 3 of 6: Veyra" once per change); stage tint cross-fades 0.5s; the alpona ring turns 10° per project, 0.7s. The incoming info text (outcome, meta, actions, details) rises 24px and fades in 0.45s with a 0.06s stagger, and the outgoing hides in 0.2s. Easing for all: power3 out, `cubic-bezier(0.215, 0.61, 0.355, 1)`.
  - **Pointer (fine pointers only):** the screenshot frame tilts up to 2° towards the pointer and scales to 1.02; it returns in 0.25s on leave. Nothing needs hover.
  - **Deep links to any section (V2 Phase 03):** on a fresh load, `#story`, `#stack`, `#contact` (any id except `#work-N`, which the gallery handles) are scrolled to once the loader sets `done`.
  - **Chapter buttons** scroll smoothly to that project's position (its share of `p`), so the active project follows the scroll like any other; there is no second state. A deep link `#work-3` scrolls to project 3's position in pinned mode, and to the card in the fallback: on a hash change at once, and on a fresh load once the loader has finished (`data-intro` becomes `done`; the loader still plays on every reload).
  - **Mode** is re-decided 200ms after any resize and on media-query changes (reduced motion is part of the query). If any card's info column doesn't fit the stage, the gallery stays with the stacked cards. Windows under 820px tall clamp each detail row to one line.
  - **Demo loop:** a project's `demo` video plays only while it is active (pinned) and pauses otherwise; in the fallback it has controls and never autoplays.
  - **Case study panel:** opacity 0 → 1 and 16px rise in 0.3s on open (`@starting-style`); instant under reduced motion.
  - Only `transform`, `opacity` and `clip-path` animate (plus `visibility` switched at the end, so hidden cards leave the tab order). No continuous text fade.
  - **Implementation (Phase 4):** `ScrollReveal` and `ScrollProgress` call Motion `useScroll` and write `opacity` / `transform` straight onto the element in a `scrollYProgress.on("change")` handler, instead of using `<motion.div>`. Same effect, but the full motion component would add about 36 KB gzip; this way Phase 4 adds about 5 KB. `lib/useMotionAllowed.ts` gates everything: styles are applied only after hydration and only without reduced motion. `.scroll-reveal:focus-within` forces full visibility when a link inside gets keyboard focus.
  - Keyboard: tabbing to a button scrolls it into view, which reveals it.
- **Alpona dividers:** between the main sections, two mirrored `deco` arms (waves ending in curls, with dots) and a small `deco` lotus at the centre draw from 0% to 100% as the divider moves from 95% to 55% of the viewport height. The lotus draws first, then the arms grow outward. Scroll-linked, not time-based. The footer has one static alpona line with the preloader lotus at its centre.
- **My Story (V2 Phase 03; replaces the Phase 5 timeline):** `StoryTimeline` runs one `useScroll` on the milestone list (offset "start 55%" to "end 55%").
  - **Grow:** the vine (`pathLength=1`) draws with `stroke-dashoffset` = 1 − progress, scrubbed (no easing), so its tip sits on the 55% reading line. Mobile: the straight line draws the same way.
  - **Active milestone:** the last one whose vertical midpoint has passed the reading line (the first one before that). The year changes when a milestone's midpoint passes the line.
  - **Year (desktop):** an odometer: the column of years slides by one line in 0.35s (power3 out); the date range swaps the same way. "01 / 03" updates at once; the bar under it is `scaleX` = progress.
  - **Bloom:** each milestone's bud opens (petal rotation, 0.5s) when the milestone becomes active and stays open; it closes again when scrolling back above it.
  - **Reveal:** each milestone rises 20px and fades in over 0.4s, once, when 10% of it enters the viewport.
  - **Reduced motion, no JS:** vine fully drawn, buds open, every milestone visible, each with its own year; no sticky year, no transitions.
- **The Creative Lab (V2 Phase 03):**
  - **Unfold:** the three cards open from the top (`clip-path: inset(0 0 100% 0)` → `inset(0)`) while rising 12px, 0.45s, 0.08s apart, once on entry.
  - **Chroma Lab:** "Generate palette" (click, Enter, Space; on fine pointers also hovering the strip, once per entry, and focusing the button) makes a new palette; each swatch's `background-color` changes over 0.25s (a documented exception to transform and opacity: five small boxes). Reduced motion: instant.
  - **Itera:** a bubble sort of eight bars, one step every 0.24s (a comparison, plus the swap when there is one; about 11s in all); swapped bars move with `transform` (0.25s). It plays once, when 60% of the miniature is visible, and pauses whenever it leaves the viewport (resuming when it returns, unless paused by the visitor). Pause and Play toggle; Replay restarts from the unsorted order. It never loops. Reduced motion and no JS: the sorted end state; Replay plays the steps without transitions.
  - **Pengu:** nothing moves until "Meet Pengu"; then the real pet (its own page) runs in the iframe. No autoplay before that.
- **Tech Stack (V2 Phase 03):** on first entry the cards rise 16px and fade (0.4s, 0.08s apart), each icon's strokes draw in over 0.5s (**Grow**), and the chips rise 8px and fade, 0.08s apart after their card. Once only. Reduced motion and no JS: all drawn and visible.
- **Contact (V2 Phase 03):** on first entry the vine frame wipes in from the top-left corner (`clip-path`, 0.7s), the heading rises 24px and fades (0.5s), and the lotus blooms (petals open and it scales 0.85 → 1, 0.9s). The email, Copy email, GitHub and LinkedIn are never animated or hidden: usable from the first frame. "Copied" shows for 2s. Reduced motion and no JS: final state.
- **Hero recede (V2 Phase 03):** after the loading page (`done`) or without JS, as the hero scrolls out its content scales to 0.95 and moves up 4% (CSS scroll-driven, `animation-timeline: view()`, exit range). Transform only, no fade. Browsers without scroll-driven animations and reduced motion: no recede.
- **Golden line into Selected Work (V2 Phase 03, Grow):** `scaleX` 0 → 1 from the left while it enters the viewport (CSS scroll-driven, entry range). Without support or with reduced motion: drawn.
- **Implementation (dividers):** `ScrollVar` (client) writes its own scroll progress into the CSS variable `--p`; CSS in `globals.css` ("Scroll-drawn line art") maps it to `stroke-dashoffset` (`.draw-path`, with `pathLength=1`), `opacity` (`.draw-dot`) and petal `rotate` (`.lotus-petal`). When `--p` is unset (no JS, reduced motion, before hydration) CSS treats it as 1: fully drawn, lotuses open. The story vine uses the same CSS classes but its own handler in `StoryTimeline`.
- **Backdrop parallax (2026-12-10):** corner lotuses, vine frames and work washes drift with the scroll by at most ±12px (`translateY` only), with a CSS scroll-driven animation (`animation-timeline: view()`), so no JS and no main-thread work; browsers without it show them still. Off under reduced motion. The grain is fixed and never moves.
- **Reveal:** text blocks fade in with a rise, once (entrance only, never scroll-linked). No re-trigger on scroll up. `ScrollReveal` (V2 Phase 03) only sets `data-reveal` (`wait`, then `in`) on its block; CSS classes do the rest: `rv-rise`, `rv-unfold`, `rv-draw`, `rv-bloom`, `rv-frame`, each with an optional `--i` for 0.08s steps. A block already in view when the page hydrates is left alone; a block holding keyboard focus is shown at once.
- **Hero text (V2 Phase 01):** the label, tagline, intro and actions enter once, when the landing stage passes 0.66 (or on Skip): 600ms fade and 16px rise. Scrolling back does not fade them. The name keeps its scroll-linked line rise inside the stage (heading, not body text).
- **Navigation (V2 Phase 01):** the active-section underline moves instantly (no slide); the scrolled backdrop appears with a 150ms colour fade. Both are skipped under reduced motion (instant).

## Interaction
- Buttons and links: colour and underline transitions, 150ms ease-out.
- **Theme toggle: lotus bloom (2026-12-10).** Click, Enter or Space on the toggle: the new theme blooms out from the button's centre (also from the keyboard) over 1s.
  - **Sequence:** the inner ring of petals opens first (0 to 0.8s), the outer ring 120ms after it (0.12 to 0.92s), then a circle behind the petals closes the gaps (0.3 to 1s) until the viewport is covered. Each layer eases in and out (cubic), so the bloom speeds up as it opens and settles. Same bloom both directions.
  - **Ripple:** a 2px ring 12px ahead of the petal tips; fades in over 80ms, out by 0.9s.
  - **How:** `document.startViewTransition(() => apply theme)`; the theme is applied once, inside the callback (the theme-color meta and the stored choice as before). On `ready`, the Web Animations API animates `mask-size` and `mask-position` of `::view-transition-new(root)` (three mask layers: inner ring, outer ring, circle; 31 sampled keyframes, linear between them). `::view-transition-old(root)` and `-new` have no UA animation and `mix-blend-mode: normal`. The ripple is a fixed element with its own `view-transition-name` (`theme-ripple`), so it sits above the bloom; its pseudo's mask is animated the same way. It is removed when the transition finishes. CSS transitions are switched off during the change, so no token passes through a half-state inside the bloom. The 3D lotus canvas and the backdrops keep running (the new state is live).
  - **Fallback (no View Transitions, and Firefox):** a fixed veil in the new background colour blooms open with the same lotus mask keyframes and the same ripple, then the theme swaps under it and the veil goes (the content appears at the end, not progressively). If anything throws, an instant swap. The theme is always applied, whatever fails. Firefox has View Transitions but (tested 2026-12-10) draws `::view-transition-new(root)` without its mask or clip-path, so it is sent to the veil by a user-agent check (a `shortcut:` comment in `ThemeToggle.tsx`).
  - **Clicks during a change** are ignored. **Reduced motion:** instant swap, no bloom, no ripple. A system theme change (no stored choice) swaps instantly.
  - Only `mask-size`, `mask-position` and opacity animate.
- No hover-only information. Everything reachable by keyboard shows the same state on focus.

## Timing and easing
| Type | Duration | Easing |
|---|---|---|
| Micro (hover, focus) | 150ms | ease-out |
| Theme bloom | 1s (inner ring, outer ring +120ms, gap fill) | cubic ease-in-out per layer |
| Reveal | 500 to 700ms | cubic-bezier(0.22, 1, 0.36, 1) |
| Stroke draw | scroll-linked or 1200 to 1800ms | ease-in-out |
| Loading page | bloom 2.5s, fill 3s, burst about 1s, then a scroll-linked orbit, pearl descent and a 0.9s portrait burst | ease-out; orbit linear with scroll; descent ease-in-out |

Do not animate: layout properties (width, height, top, left), box-shadow, or filter on large areas.

## Reduced motion
When `prefers-reduced-motion: reduce`:
- Hero name: the photo-filled name in its final state, no rise, scale or drift.
- Theme toggle: instant swap, no bloom or ripple.
- Loading page (`still`): the coloured SVG lotus still, with the prompt and Skip; no burst, orbit, pearl or portrait burst; the hero reveal is a plain scroll-linked cross-fade and the portrait fades in at the end of the stage. three.js is never loaded.
- Stroke draws render fully drawn (static): alpona dividers, the vine and the lotuses.
- Backdrops are still (no parallax).
- My Story: vine drawn, buds open, every milestone visible with its own year; no sticky year or counter.
- Creative Lab: no unfold; swatches change instantly; Itera shows the sorted state (Replay steps without transitions). Tech Stack and Contact: final state, no draws or rises. No hero recede, golden line drawn.
- Selected Work: the stacked cards in normal flow (no pin, parallax, tilt or transitions); every detail, screenshot and button visible.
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
- Five-step reveal (2026-12-10; site pearl removed, step 4 added): first-load 190.5 KB gzip / 164.4 KB brotli, 1.1 KB smaller than with the site pearl (191.6 / 165.5) and 0.7 / 0.6 KB larger than before it (189.8 / 163.8). Lighthouse mobile ×3: light 96/99/97, dark 98/96/99; a11y 100, CLS 0, TBT 58–184ms.
- Theme bloom (2026-12-10): JS +0.5 KB gzip net (the 200ms colour ease is gone), CSS block about 0.9 KB gzip (the two petal masks). Frames at 390px in Chromium: p95 16.8ms, one 33 to 50ms frame at the snapshot. Lighthouse mobile ×3: 98/99/99, a11y 100, CLS 0, TBT 50–106ms.
- V2 Phase 03: see Memory.md (2026-12-10 entry) for Lighthouse, JS, fonts and frames.
- V2 Phase 02 gallery (2026-12-10): first-load JS 166.8 KB brotli (165.2 before, +1.6 KB). Lighthouse mobile ×3: 98/99/99, a11y 100, best practices 100, SEO 100, CLS 0, TBT 30–108ms, LCP 2.2s (was 2.0s). Frames while wheel-scrolling the pinned gallery match a plain section scrolled the same way (p95 21.6–21.9ms against 21.7–22ms at 1440; about 21ms at 390, where the gallery is stacked; idle 16.7ms; the absolute numbers are inflated by Playwright's wheel injection). The parallax variable is written on the active screenshot only (on the root it restyled all five cards each frame and cost about 4ms at p95).
- V2 Phase 01 (2026-12-10): Lighthouse mobile ×3: 99/99/99, a11y 100, best practices 100, SEO 100, CLS 0, TBT 59–103ms, LCP 2.0s. Fonts 210 KB.
- Fonts: Cormorant woff2 is 116.6 KB (both styles). Lora is managed by `next/font/google`. Target total font weight under ~250 KB; measure in Phase 6.

## Open motion questions
- None open. (Skip: small "Skip" text button, bottom right, from the first frame. Pressing it fades the overlay in 250ms and reveals name, text and portrait at 0.1s, 0.25s and 0.4s.)

## Deferred: letter ornaments (revisit after launch)
The letter-ornament and hero-flourish stroke-draws (flourish 900ms, then each letter ornament 600ms with a 120ms stagger, between the name and the portrait; section-title ornaments drawn once on enter) are shelved. They are not in any phase. Spec kept in `Design.md`.
