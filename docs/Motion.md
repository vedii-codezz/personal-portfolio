# Motion

Motion must communicate, orient or reveal. The 3D pond is the site's one big gesture; everything else stays quiet. Motion (framer-motion) drives component animation, CSS the rest.

## Motion words (V2 handbook, 2026-12-10)
- **Bloom:** opening: the lotuses (landing, each My Story chapter, Contact) and the theme toggle.
- **Grow:** the alpona pouring onto the water, progress bars.
- **Unfold:** masked reveals and layering: the project media and titles, the Creative Lab cards.
- **Drift:** ambient only: the water, the lotuses' slow sway.

## The pond (2026-12-28; replaces the loading page, the pearl and the portrait burst)
One `three` scene on a fixed canvas behind the whole page (`components/pond/`). There is no loading page and no scroll lock: the name, tagline and buttons are readable and usable from the first paint.

**The opening follows the scroll (2026-12-29, `flight.ts`).** At the top: the name, the intro and a closed bud, swaying gently. The landing is longer by `--open` (130svh, 110svh on narrow screens; `pond.css`), and that length is one stop before the landing: -1 the closed bud, 0 the finished view (`data-stop` on the landing and on a marker inside it). One eased value runs from -1 through the dive and on, so scrolling back reverses everything.
- Across the opening: the petals open layer by layer (first half), the light from the centre rises and falls, the camera pulls back and the other lotuses drift in out of the fog (from 36%), the grains pour and draw the alpona (from 60%). All done at 88%: the rest of it holds the finished view.
- The name and intro stay readable until the dive starts. A small "Scroll" cue goes at the first scroll.
- If the rest of the scene isn't built, the scene holds on the open flower, then catches up at a steady pace.
- On narrow screens most grains are hidden and the rest shrunk while they fly (the pour and the dive), so the lotus stays visible.
- Reduced motion: no extra length, the finished view as a still.

**The bud** is a smooth closed shell the main lotus's petals are wrapped on (a morph target, `lotus.ts`), gone once a petal is open, so the open flower is the petals alone.

**Loading, two stages in one worker.** Stage one is the main lotus with its pad, stem, light and camera: no fonts, words or covers, and only the screen shaders, compiled together. Its reflection and the dive's gold compile in stage two. Stage two is everything else, one small step per frame while the bud is on screen, with shaders compiled (for the screen and the water's mirror) before anything is shown.

**Stalls.** If the worker says nothing while building (5.5s for its own download, so both tries fit in 12s; 12s for fonts and shader compiles), or it fails, the page starts one retry with a new canvas and a new worker, then stays plain. `host.ts` ships with the page's own scripts, so it has no download of its own that can hang. `html[data-pond-error]` names the step. If the page's scripts themselves haven't started the 3D 12s after the page, the inline script shows the plain page, keeping the reader's section in place, and a late start is ignored.

**The name** is the HTML `h1`. The 3D draws a copy at the same pixels (`masks.ts`) and takes over only when the canvas renders at the screen's full resolution; otherwise the HTML name stays.

**States, on `html[data-pond]`:**
| State | Set by | Page |
|---|---|---|
| unset | no JS, no WebGL 2 or OffscreenCanvas, Save-Data | Plain page: every word is HTML, no pinned stops |
| `wait` | the inline script, before first paint; again during a theme change | Tall, pinned stops; every word is still HTML |
| `on` | `host.ts`, once a frame is on screen | The canvas shows. `data-words` (all built) hides the tools list visually, `data-name` hides the `h1` (both stay for screen readers) |
| `off` | `host.ts`, when the worker fails, finds software rendering or loses its context; the inline script after 12s with no scripts | Plain page; the landing keeps its frame, so giving up shifts nothing on screen |

Because `wait` and `on` share one layout, the 3D never shifts it. Windows shorter than 34rem (a phone on its side) always get the plain page.

**The seven stops.** Each pinned section carries `data-stop`; the camera moves between them with the scroll, in both directions, and the same rice grains re-form at each one.
1. **Landing (-1 to 0):** the opening, then the finished view. The petals lean towards the pointer or a finger and ease back; the pointer makes ripples.
2. **Selected Work (1):** the camera moves over the flower and down through its gold centre; gold fills the view briefly as it crosses the water (at least 90% gold for about 0.1 of the stop), with petals and grains streaming out of it, then clears. It depends only on the scroll, so it reverses exactly. The landing and opener text step aside while the gold is up. The grains become Assay's balance, with the project covers drifting behind. Then the gallery slides over the scene.
3. **My Story (2, 3, 4):** the grains write 2025, July 2026, Sept 2026. The lotus beside them is a bud, then half open, then in full bloom.
4. **Tech Stack (5):** the tools hang on marigold garlands. Two rows on narrow screens.
5. **Contact (6):** the camera resurfaces above the alpona; the lotus opens fully.

**Rules of the scene:**
- **Pauses** while something opaque covers it (`data-cover`: the gallery and the Creative Lab), in a hidden tab, and when the canvas isn't shown.
- **Slow devices:** once everything is built, if frames average over 26ms, or over 1.15 times the screen's own pace, twice in a row (90 frames each), the resolution drops to 0.8, then 0.6.
- **Theme change:** the scene is redrawn in the new colours at the same scroll position. The theme bloom waits for it, 0.7s at most.
- **Reduced motion:** a still per stop (the landing: the finished lotus), cross-faded over the change of section. No opening or dive.

**Files:** `flight.ts` (opening, dive, gold) · `fade.ts` (shared by page and worker) · `masks.ts` (words as pictures) · `around.ts` · `pond-script.ts` (inline, before paint) · `Pond.tsx` (mounts it) · `host.ts` (main thread: words, theme, scroll position) · `pond.worker.ts` (the loop) · `scene.ts`, `stage.ts` (camera and stops), `grains.ts`, `shapes.ts`, `lotus.ts`, `water.ts`, `depths.ts`, `words.ts`, `kit.ts`.

## Scroll behaviour
The page is one continuous scroll. Scroll-linked effects outside the pond use Motion `useScroll` / `useTransform` and animate only transform and opacity. They follow the scroll in both directions: nothing is gated behind a click.

- **Scroll progress:** a fixed 2px Petal Dust line at the very top of the viewport, above the header. `scaleX` = page `scrollYProgress`, origin left. Hidden with reduced motion and without JS.
- **Selected Work: pinned cinematic gallery (V2 Phase 02).** Desktop with motion only; everything else gets the stacked cards (no pin, no reveal, no hover).
  - **One source of truth:** Motion `useScroll` on the gallery, offset `start 3rem` → `end end`, gives `p` (0 to 1) over 350vh. `active = min(n − 1, floor(clamp(p, 0, 1) × n))` (n = number of projects, 5), computed in the scroll callback and written to the cards (`data-pos` = before, active or after; `inert` on the inactive) **synchronously**, in the same frame. Reverse scroll restores the previous project. No snapping, no wheel handling, no hijacking.
  - **Scroll-linked (no easing):** the progress bar `scaleX(p)`; the active screenshot's parallax, `translateY` from +12px to −12px across its own share of the scroll.
  - **On each project change (CSS transitions, so a new change retargets any running one from where it is; nothing queues):** outgoing title slides to −105% (or +105% when scrolling back) inside its mask while the incoming comes from the other side, 0.55s; incoming screenshot `clip-path: inset(0 0 100% 0)` → `inset(0)` in 0.7s, on top, while the outgoing fades 1 → 0 in 0.6s; screenshot scale 1.04 → 1 over 0.8s; odometer digits roll in 0.35s (screen readers get "Project 3 of 5: Veyra" once per change); stage tint cross-fades 0.5s; the alpona ring turns 10° per project, 0.7s. The incoming info text (outcome, meta, actions, details) rises 24px and fades in 0.45s with a 0.06s stagger, and the outgoing hides in 0.2s. Easing for all: power3 out, `cubic-bezier(0.215, 0.61, 0.355, 1)`.
  - **Pointer (fine pointers only):** the screenshot frame tilts up to 2° towards the pointer and scales to 1.02; it returns in 0.25s on leave. Nothing needs hover.
  - **Deep links to any section:** pinning changes the page's height, so on a fresh load `WorkGallery` lands a hash (`#story`, `#work-3`, …) again once the gallery has pinned.
  - **Chapter buttons** scroll smoothly to that project's position (its share of `p`), so the active project follows the scroll like any other; there is no second state. A deep link `#work-3` scrolls to project 3's position in pinned mode, and to the card in the fallback: on a hash change at once, and on a fresh load once the gallery has pinned.
  - **Mode** is re-decided 200ms after any resize and on media-query changes (reduced motion is part of the query). If any card's info column doesn't fit the stage, the gallery stays with the stacked cards. Windows under 820px tall clamp each detail row to one line.
  - **Demo loop:** a project's `demo` video plays only while it is active (pinned) and pauses otherwise; in the fallback it has controls and never autoplays.
  - **Case study panel:** opacity 0 → 1 and 16px rise in 0.3s on open (`@starting-style`); instant under reduced motion.
  - Only `transform`, `opacity` and `clip-path` animate (plus `visibility` switched at the end, so hidden cards leave the tab order). No continuous text fade.
  - **Implementation (Phase 4):** `ScrollReveal` and `ScrollProgress` call Motion `useScroll` and write `opacity` / `transform` straight onto the element in a `scrollYProgress.on("change")` handler, instead of using `<motion.div>`. Same effect, but the full motion component would add about 36 KB gzip; this way Phase 4 adds about 5 KB. `lib/useMotionAllowed.ts` gates everything: styles are applied only after hydration and only without reduced motion. `.scroll-reveal:focus-within` forces full visibility when a link inside gets keyboard focus.
  - Keyboard: tabbing to a button scrolls it into view, which reveals it.
- **The Creative Lab (V2 Phase 03):**
  - **Unfold:** the three cards open from the top (`clip-path: inset(0 0 100% 0)` → `inset(0)`) while rising 12px, 0.45s, 0.08s apart, once on entry.
  - **Chroma Lab:** "Generate palette" (click, Enter, Space; on fine pointers also hovering the strip, once per entry, and focusing the button) makes a new palette; each swatch's `background-color` changes over 0.25s (a documented exception to transform and opacity: five small boxes). Reduced motion: instant.
  - **Itera:** a bubble sort of eight bars, one step every 0.24s (a comparison, plus the swap when there is one; about 11s in all); swapped bars move with `transform` (0.25s). It plays once, when 60% of the miniature is visible, and pauses whenever it leaves the viewport (resuming when it returns, unless paused by the visitor). Pause and Play toggle; Replay restarts from the unsorted order. It never loops. Reduced motion and no JS: the sorted end state; Replay plays the steps without transitions.
  - **Pengu:** nothing moves until "Meet Pengu"; then the real pet (its own page) runs in the iframe. No autoplay before that.
- **Reveal:** only the Creative Lab cards. `ScrollReveal` sets `data-reveal` (`wait`, then `in`) once; the CSS class `rv-unfold` does the rest, with an optional `--i` for 0.08s steps. A block already in view when the page hydrates is left alone; one holding keyboard focus shows at once.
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
| Pond | the opening, camera and grains all follow the scroll | eased (about 140ms), then between stops |

Do not animate: layout properties (width, height, top, left), box-shadow, or filter on large areas.

## Reduced motion
When `prefers-reduced-motion: reduce`:
- The pond: a still per section, cross-faded; no opening, dive, ripples, sway or camera movement.
- Theme toggle: instant swap, no bloom or ripple.
- Creative Lab: no unfold; swatches change instantly; Itera shows the sorted state (Replay steps without transitions).
- Selected Work: the stacked cards in normal flow (no pin, parallax, tilt or transitions); every detail, screenshot and button visible.
- No scroll-progress line.
- No looping or autoplay motion anywhere.

Implement with one shared hook in `lib/` (reduced motion via Motion's `useReducedMotion`, plus a mounted flag) and a CSS media query fallback.

## No JavaScript
- Scroll-linked components render their final, fully visible state on the server. Motion styles are applied only after hydration, and only when motion is allowed. Content is never hidden waiting for JS.

## Performance budgets
Older measurements, for pages that no longer exist, are in `Memory.md` and in git.

| What | Budget | Measured 2026-12-28 (production build, localhost) |
|---|---|---|
| First-load JS | 170 KB brotli | 168 KB (173 KB before the pond) |
| The pond, lazy, in the worker | 135 KB brotli | 131 KB (three 119, scene 12) |
| Fonts | 250 KB | about 166 KB (Lora, Instrument Serif) |
| 3D on screen, desktop | 3s after load on a fast connection | 1.4 to 2.9s |
| Frames on integrated graphics | 60 a second at rest | 16.7 to 17ms mean at every stop but two, once settled: the landing 16.7 to 20.7ms, Contact 16.7 to 18.5ms (7 runs, 1440 and 390px) |
| Layout shift | under 0.05 | 0 |
| Lighthouse mobile | accessibility, best practices, SEO 100; performance 90+ | three 100s; performance 83, 89, 93, 97, 98 with the 3D running (the page before: 91, 94, 97 on the same computer), 96 to 100 without it |

- The pond's old budget was 120 KB, for one lotus. The scene costs 11 KB more and never blocks the page.
- Outside the scene, only `transform` and `opacity` animate (exceptions are named above).
- No video or Lottie files.

**The scroll-driven landing, measured 2026-12-29** (production build, localhost, integrated graphics, on mains). A steady scroll through the opening holds 59 to 60 frames a second at 1440, 1280, 1024 and 390. The dive: 49 to 56 at 1440, 55 to 60 below that, the same as the build before it side by side. 30 of 30 fresh loads showed the 3D (first frame 1.3 to 2.0s, median 1.7s). JS sizes and Lighthouse were not re-measured.

## Deferred: letter ornaments (revisit after launch)
The letter-ornament and hero-flourish stroke-draws (flourish 900ms, then each letter ornament 600ms with a 120ms stagger, between the name and the portrait; section-title ornaments drawn once on enter) are shelved. They are not in any phase. Spec kept in `Design.md`.
