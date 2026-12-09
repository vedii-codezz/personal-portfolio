# Motion

Motion is a supporting element, not decoration. Every animation must help the reader understand order or focus. Use Motion (framer-motion) for component animation and plain SVG stroke-dash for the alpona and lotus line drawings.

## Implementation (Phase 3)
- Pure CSS animation (`app/globals.css`, "Intro") keyed on `html[data-intro]`. The Motion library is not used for the intro: a fixed timeline needs no JS timing, and Rules.md prefers platform features.
- An inline script (`components/motion/intro-script.ts`) runs while the HTML is parsed, before the hero paints. It sets `data-intro="play"` only if JS runs, `prefers-reduced-motion` is not `reduce`, and `sessionStorage["intro-played"]` is unset; then it sets that flag.
- States: unset (no JS, reduced motion, played already: preloader hidden, hero visible) · `play` · `skip` (Skip pressed) · `done` (set by `Preloader` when the portrait finishes, so client navigation never replays it).
- The hero is server-rendered and visible by default. The preloader is a fixed overlay, and the hero animates only opacity and transform, so layout shift is 0 (measured at 1440px and 390px).
- Lotus: one continuous path (five petal loops through one base point), `pathLength=1` dash draw, plus a duplicate path for the Powder Rose fill (opacity 0 to 0.3). Inline SVG, well under 1 KB.

## Sequence on first visit
1. **Preloader (0 to ~2.2s):** a lotus draws in one continuous Petal Dust stroke (0 to 1.5s), then fills with Powder Rose at 30% opacity (1.3 to 1.9s), and holds. A "Skip" text button appears at 1s. The hero, including the portrait, is hidden behind it.
2. **Handoff (~2.2 to 2.6s):** preloader lifts or fades out.
3. **Hero name (starts ~2.4s):** name fades and rises (12px), 500ms.
4. **Portrait (~2.9s):** fades in (~600ms) after the name. Portrait is the last element to appear.

**3D lotus (Phase 8):** the lotus slot appears with the name (2.4s). The 3D bud replaces the SVG behind the preloader (about 1s, once the frame check passes). When the preloader's fade ends (2.8s measured), it unfolds to full bloom over 2s (ease-out cubic, outer ring first). The portrait still fades in last as an element; the lotus is already visible while it keeps opening. Afterwards it breathes (petals open and close by a few degrees, about 6s cycle), turns slowly, and on desktop tilts lightly toward the pointer (max about 0.2 rad, eased). Without a preloader (repeat visit) it opens as soon as it has loaded.

Total to fully settled hero: about 3.5s (was ~4.2s while letter ornaments drew between name and portrait; they are deferred). The name is readable from ~2.4s.

Preloader runs once per session. Use `sessionStorage` to mark it played. A return visit in the same tab shows the hero immediately.

## Scroll behaviour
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
| Preloader total | under 2.4s | as above |

Do not animate: layout properties (width, height, top, left), box-shadow, or filter on large areas.

## Reduced motion
When `prefers-reduced-motion: reduce`:
- Skip preloader. Show hero immediately.
- Stroke draws render fully drawn (static): alpona dividers, the vine and the lotuses.
- No vine animation. All three chapters visible at once and at full strength; year shows chapter 1; counter reads "3 chapters".
- Selected Work: every detail, screenshot and button visible; no reveal. Sticky title and number stay (that's layout, not movement).
- No scroll-progress line.
- No looping or autoplay motion anywhere.
- No 3D lotus: three.js is never loaded; the static SVG lotus shows.

Implement with one shared hook in `lib/` (reduced motion via Motion's `useReducedMotion`, plus a mounted flag) and a CSS media query fallback.

## No JavaScript
- Scroll-linked components render their final, fully visible state on the server. Motion styles are applied only after hydration, and only when motion is allowed. Content is never hidden waiting for JS.

## Performance budgets (targets; measured in Phase 6)
**Phase 6 measurement (2026-12-09, production build, `next start` on localhost):**
- Lighthouse 13.7 mobile (simulated throttling), 3 runs: Performance, Accessibility, Best Practices and SEO all 100. FCP 0.9s, LCP 0.9s, TBT 30–40ms, CLS 0. Localhost has no real network latency, so re-run on the Vercel URL after deploy.
- JS on first load: 6 chunks; 151.3 KB transferred with gzip (local server), 127.2 KB with Brotli (what Vercel serves). Under budget on Vercel.
- Fonts: 191.7 KB (4 woff2), under the ~250 KB target. Portrait: 50 KB WebP via `next/image`. Total page: 421 KB.

- Preloader and hero LCP: under 2.5s on a mid-range phone on 4G (Lighthouse mobile).
- Cumulative Layout Shift: under 0.05.
- Total JS on first load (gzipped): under 150 KB, including Motion. **Measured in Phases 4 and 5:** about 148 KB actually transferred (brotli); Phase 5 added nothing measurable. Re-gzipped, Next 16 + React 19 alone are 178 KB and the Phase 4 page is 183 KB, so the framework itself is close to the limit. Keep new client code small.
- Animated elements: at most ~10 on screen at once. No animation of more than 2 large SVGs at the same time.
- Animation frame budget: 60fps on mid-range Android. Only `transform` and `opacity` animated.
- Each alpona or lotus SVG: under 20 KB. Preloader lotus under 10 KB. (All line art is inline and well under 2 KB each.)
- No video or Lottie files in v1.
- **3D lotus chunk (Phase 8):** three.js + scene in one lazy worker chunk, loaded at idle, never in first-load JS. **Budget: 120 KB brotli** for everything loaded lazily. Render loop only while visible; at most one renderer and one worker.
  - **Measured 2026-12-09** (production build, Brotli q11): first-load JS 161.6 → 162.0 KB (+0.4 KB, the `HeroLotus` gate); Lighthouse transfer (gzip) 151 → 154 KB. Lazy: worker chunk with three 106.7 KB, host 1.2 KB, worker runtime 0.6 KB = 108.5 KB.
  - Frames (Intel iGPU, DPR 1, Chrome): rAF p50 16.7ms, p95 16.8ms, 0 frames over 20ms during the bloom and after it, at 1440px and 390px. 23 draw calls per frame. Main thread: no long task from the lotus (worker).
  - Lighthouse 13.7 mobile, 3 runs, localhost: before Performance 99, TBT 100–120ms; after Performance 97–98, TBT 170–200ms; FCP/LCP 0.9–1.0s and CLS 0 both times; Accessibility, Best Practices and SEO 100. Lighthouse's headless Chrome has only software WebGL, so it takes the SVG fallback after the chunk loads.
  - A first main-thread version scored 76–88 (TBT up to 1.2s: three's evaluation and context creation were 250–315ms tasks under 4× throttling). That's why the scene runs in a worker.
- Fonts: Cormorant woff2 is 116.6 KB (both styles). Lora is managed by `next/font/google`. Target total font weight under ~250 KB; measure in Phase 6.

## Open motion questions
- None open. (Skip control decided: small "Skip" text button, bottom right, from 1s. Pressing it fades the preloader in 250ms and reveals name, text and portrait at 0.1s, 0.25s and 0.4s.)

## Deferred: letter ornaments (revisit after launch)
The letter-ornament and hero-flourish stroke-draws (flourish 900ms, then each letter ornament 600ms with a 120ms stagger, between the name and the portrait; section-title ornaments drawn once on enter) are shelved. They are not in any phase. Spec kept in `Design.md`.
