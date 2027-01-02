# Phases

Work one phase at a time. Each phase ends with a check. Do not start the next phase until Vedii approves.

## Phase 0: Documentation (done in this step)
- **Goal:** Shared written plan that everything else follows.
- **Tasks:** `git init`, create `docs/` and the 8 files, add `CLAUDE.md`.
- **Done when:** All files exist, `Memory.md` has today's decisions, and Vedii approves the file tree.

## Phase 1: Setup
- **Goal:** Empty but working Next.js project on the decided stack.
- **Tasks:**
  - Scaffold Next.js (App Router, TypeScript, Tailwind CSS v4, no extra options).
  - Add Motion as the only extra dependency.
  - Create the folder structure from `Architecture.md`.
  - Keep lint and build scripts from the scaffold defaults.
- **Done when:** `npm run build` and lint pass on a blank home page, and Vedii has approved the new dependency.

## Phase 2: Design tokens
- **Goal:** Palette, type, spacing and radii live in code, not in components.
- **Tasks:**
  - Add the Tailwind v4 `@theme` block from `Design.md` (27 colours, defaults removed, semantic aliases).
  - Load Cormorant Garamond (Latin-subset woff2, `next/font/local`) for headings and Lora (`next/font/google`) for body.
  - Build the unlinked, noindex `/type-specimen` page (headings, body-font comparison, UI primitives).
  - (Built, then **deferred, revisit after launch**: letter-ornament SVGs, `OrnamentedHeading` and the Cormorant placement map. Code kept, unused. Not part of any phase now.)
  - Build the `ui/` primitives: Container, Button, Link, Tag, SectionHeading.
- **Done when:** Only palette colours compile, fonts are self-hosted with no runtime font requests, Cormorant woff2 is under 150 KB, `/type-specimen` shows plain Cormorant 600 headings on light and dark plus the body comparison, primitives pass the keyboard check, and **Vedii confirms the body font**.

## Phase 3: Preloader and hero (built 2026-12-09; hero copy updated for the content merge; awaiting Vedii's review)
- **Goal:** First impression: lotus preloader, then the hero with portrait.
- **Tasks:**
  - Build `Preloader` with lotus draw (SVG stroke, one-time per session, sessionStorage flag).
  - Build `Hero` with name (plain Cormorant 600 `h1`), positioning line, portrait and three CTAs.
  - Sequence: preloader ends, name appears, then portrait fades in.
  - Reduced-motion path: skip preloader, show hero immediately.
  - Add the portrait placeholder until Vedii provides the image.
- **Done when:** Preloader plays once, hero appears after it, reduced-motion path works, and LCP is within the budget in `Motion.md`.

## Phase 4: Selected Work scroll chapters (built 2026-12-09, awaiting Vedii's review)
- **Goal:** The work sections of the one long scroll: Selected Work chapters, Minor Project Works and Fun (Pengu).
- **Tasks:**
  - Build `WorkChapter` for each project in `content/work.ts` (Finora, Veyra, Aptly, Nikot-e-Metro, Luma). Each has a sticky title and project number. The details (area, tagline, problem, built, contribution, stack, result), the visual and the GitHub / Live buttons are revealed with Motion `useScroll` (transform and opacity only). Spec in `Motion.md`.
  - Visuals: abstract original illustrations or labelled placeholders, never fake screenshots.
  - Show draft fields with a dev-only "draft from README, confirm" tag and unknown fields with the "TODO: ask Vedii" tag.
  - Build `MinorWorks` (Chroma Lab, Itera) as a quieter section, and `FunProject` (Pengu) as a short playful section with a link.
  - Add the thin Petal Dust scroll-progress line at the top.
  - Alpona section dividers: moved to Phase 5, built with the vine since both use the same stroke-draw code.
  - Section titles use `SectionHeading` (plain Cormorant 600).
  - Anchor stubs for Story, Stack and Contact (`SectionStub`, full height) so every header link and hero button already lands; Phase 5 replaces them.
  - Reduced motion and no JS: everything visible, no scroll-linked movement.
- **Done when:** All five chapters plus Minor and Fun render from `content/work.ts`, and every GitHub and Live link works. Everything is readable by scrolling alone (no tabs, carousels, click-to-reveal, flip cards or modals). Finora's contribution reads as the demo video and pitch speech, and Luma's unbuilt AI features are labelled as planned. Reduced-motion and no-JS views show all content. CLS stays 0, first-load JS stays within budget, and the keyboard and mobile passes are clean.

## Phase 5: My Story, Tech Stack, Contact
Split into two steps on 2026-12-09.

### Step A: My Story timeline (rebuilt 2026-12-09, awaiting Vedii's review)
- **Goal:** A scroll timeline: sticky left column, a vine spine and three chapters, all scroll-linked.
- **Tasks:**
  - Desktop: sticky left column with the "My Story" label, the heading "The journey so far.", a huge year numeral (Cormorant 600, lining figures, about 10–13rem, Wineblossom) that follows the active chapter, the date range in small italic, and an "01 / 03" counter with a short Petal Dust progress bar.
  - Right: an Olive Grove vine spine that draws on scroll (`stroke-dashoffset`). One Petal Dust lotus marker slides down it and opens from bud to bloom as each chapter becomes active.
  - Chapters beside the vine, tight spacing. Active = full strength; inactive = Marsala text (6.3:1, not low opacity). Each has a date range (small caps), a title, a subtitle, exactly two bullets, and its links or certificate placeholder.
  - Mobile: vine down the left edge; year, date range and counter in a sticky band under the header.
  - Reduced motion and no JS: all three chapters at full strength, full vine, year shows chapter 1, counter reads "3 chapters".
- **Done when:** The year, counter, marker and dimming follow the scroll at 1440px and 390px; the static views read fully; text contrast is at least 4.5:1 in every state; CLS 0; first-load JS stays near budget.

### Step B: Alpona dividers, Tech Stack, Contact, footer (first built early 2026-12-09; refined to this spec 2026-12-09, awaiting Vedii's review)
- **Tasks:**
  - Alpona dividers between the main sections (Hero, Selected Work, Minor Works, Pengu, My Story, Tech Stack, Contact). Our own line art in Pomelo Olive with a small Petal Dust lotus at the centre. Scroll-linked (`useScroll` → `stroke-dashoffset`), static under reduced motion and without JS, `aria-hidden`.
  - `TechStack`: heading "Tools I reach for."; exactly 19 items in 4 labelled groups from `content/stack.ts`, all visible (no flipping, clicking or hover-only content). Each group has its own small alpona motif, all from one family. Items are quiet Honey Oatmilk chips (`Tag`). Columns: 4 at `lg`, 2 at `md`, 1 on mobile.
  - `Contact`: large Cormorant heading "Have something in mind? Let's make it real."; the email as a large serif mailto link, then GitHub and LinkedIn as large text links. Subtle hover (Amaranth underline). No form. One small lotus line drawing, generous whitespace.
  - `SiteFooter`: minimal. Lotus mark, "Bedantika Mondal", the current year (computed), back to top, social links, and a thin alpona line above it that echoes the preloader lotus.
  - Header Stack and Contact links land on their sections.
- **Done when:** The stack shows exactly 19 items; the dividers draw on scroll and are static under reduced motion; every header anchor lands on its section; CLS 0; first-load JS reported against the 150 KB budget.

## Phase 6: Polish and SEO (approved by Vedii 2026-12-09, together with the Phase 7 launch checks; no new sections)
- **Scope given by Vedii (2026-12-09):**
  - Lotus favicon from the preloader lotus: `app/icon.svg`, `app/apple-icon`, `app/favicon.ico` (Wineblossom on Ivory Bloom). Fixes the `/favicon.ico` 404.
  - Metadata: title, meta description (draft, confirm), Open Graph and Twitter tags, `app/opengraph-image` from our lotus and the name, `sitemap.ts`, `robots.ts`. `metadataBase` is the current Vercel URL (it can change; the custom domain is still a TODO).
  - `/type-specimen`: dev only. Stays noindex, but is left out of the production build.
  - Accessibility pass with a real automated audit (axe via Playwright), plus the no-JS and reduced-motion HTML.
  - Lighthouse (mobile) on the production build, JS budget, layout shift, image weight.
  - Layout checks at 320, 375, 390, 768, 1024, 1280, 1440 and 1920px.
  - External link check: broken links are recorded in `Memory.md`, not changed.
  - `README.md` and `docs/LAUNCH.md` (what still needs Vedii).
- **Goal:** Ready for strangers to judge it.
- **Tasks:**
  - Add metadata, Open Graph, Twitter card, `sitemap.ts`, `robots.ts`. (No JSON-LD and no location, by Vedii's decision.)
  - Optimize all images and SVGs against the budgets.
  - Run Lighthouse on mobile and desktop and fix issues.
  - Run a full accessibility pass (keyboard, screen reader spot check, contrast).
  - Final copy review against `Content.md`. Remove any remaining TODO that Vedii has answered.
- **Done when:** Lighthouse 90+ in all four categories on mobile, no unresolved TODO that blocks a section, and Vedii signs off on copy.

## Phase 8: 3D hero lotus (approved by Vedii 2026-12-09, with `three` as a new dependency for this feature only; built 2026-12-09, then superseded by the rework below)
- **Goal:** One lightweight procedural 3D lotus in the hero that opens after the preloader.
- **Tasks:**
  - Docs first: record the approval and replace the "no heavy WebGL" rule (CLAUDE, PRD, Rules, Architecture, Design, Motion, Phases, Memory).
  - Build the lotus from code: outer, middle and inner petal rings and a seed pod in palette colours; transparent canvas.
  - Bloom from bud over about 2s when the preloader ends; then breathe, turn, and tilt toward the pointer on desktop.
  - Place it beside the name; smaller and quieter on mobile. (If there were no room, stop and show two options.)
  - Lazy chunk at idle, DPR cap 2, visibility-gated loop, full disposal, SVG fallbacks (no JS, no WebGL, reduced motion, low-power, errors).
  - Keep the preloader SVG lotus unchanged.
- **Done when:** first-load JS has not grown, the 3D chunk is within its budget, CLS 0, frame timings and Lighthouse reported before and after at 1440px and 390px, the portrait is still the last intro element, lint and build pass.

## Phase 8 rework: 3D lotus as the loading page (asked by Vedii 2026-12-09)
- **Change of direction:** the small lotus beside the hero name is removed (code, CSS, docs). The 3D lotus becomes the loading page and replaces the CSS preloader.
- **Tasks:**
  - Docs first (PRD, Design, Motion, Rules, Architecture, Phases, Content, Memory).
  - Sequence: bud blooms (2.5s, outer first), fills with colour (3s, outer first), rests (breathe, turn); "Scroll To Load More" fades in; scroll, swipe, ArrowDown, PageDown, Space, click or Enter bursts the petals (1.2s); overlay fades; hero intro plays. Skip from the first frame. Page locked until the burst. Input before the prompt is ignored, except Skip. 10s idle: stronger pulse, never auto-advance.
  - Reduced motion: still coloured lotus and prompt, plain fade. No JS: no overlay. Once per session.
  - Lotus look: five layers, teardrop petals, pearl then pink gradient fill (shader uniform), veins, gold rims (EdgesGeometry), stamen crown, glossy standard material, three lights, soft shadow.
  - Same sequence in SVG (paints first; fallback for no WebGL, no OffscreenCanvas, low-power, software GL).
  - Lazy 3D chunk under 120 KB Brotli.
- **Done when:** a 3-frame strip (bloom, filled, mid-burst) at 390px and 1440px is approved; every input path tested; Lighthouse mobile ×3 compared with 97–98; frame timings during bloom, fill and burst; CLS 0; no dead code from the hero lotus; lint and build pass.

## Phase 8 fixes after the video review (asked by Vedii 2026-12-09)
1. Petal shape: smooth, broad, cupped ovate petals (superellipse width, rounded tip, 24×12 segments, smooth normals), like the pink reference.
2. No SVG on first paint: pink overlay plus a tiny pulsing ring until the 3D bud is ready. SVG only as the fallback.
3. Burst (1.2s), then the petals fly back and reform the bloom (1.5s), overlay up the whole time, input locked and momentum swallowed (~2.85s). Then a pinned intro stage (150svh of scroll) reveals the hero by scroll progress (Motion `useScroll`, reversible): lotus shrinks and fades upward, hero fades in, portrait last. Selected Work only after the stage. Reduced motion: still lotus, plain cross-fade.
4. Every load and reload plays it (no session flag); `history.scrollRestoration = "manual"` and scroll to 0.
5. The 16s blank: measure TTFB and first paint on the Vercel URL (throttled); fix any part the site causes. Overlay and pink background in the first HTML.
- **Done when:** a 5-frame strip (bloom, filled, burst, reformed, hero revealing) is approved; wheel, touch, keys, click, Skip, reduced motion, no JS, no WebGL, reload, slow-scroll and hard-flick tests pass (hero always before Selected Work); Lighthouse mobile ×3; frame timings at 390 and 1440px; lint and build.

## Phase 8: orbit rework and lotus polish (asked by Vedii 2026-12-09)
- A. Smooth, no outlines: no rims or edge lines anywhere; 24×12 segments, smooth normals; opaque petals with depth write (no sorting seams); softness from lighter warmer tips, sheen and fresnel; antialias, dpr ≤ 2; soft lights. SVG fallback without strokes.
- B. Burst (about 1s, input locked for it only) onto elliptical orbits around a glowing pearl; no reform. Scroll-linked orbit through a pinned 250svh landing stage, idle drift, reversible. Second half: orbits widen, petals and pearl fade, hero fades up, portrait last. A hard flick never skips the hero.
- C. Keep: every load, Skip, manual scroll restoration, ring first, lazy chunk under 120 KB.
- **Done when:** a 6-frame strip (filled, burst, orbit early, mid, late, hero) is approved; wheel, touch, keys, click, Skip, slow scroll, hard flick, reduced motion, no WebGL, reload tested; Lighthouse mobile ×3; frame timings at 390 and 1440px; lint and build.

## Phase 8: pearl detail (asked by Vedii 2026-12-09)
- A smooth sphere plus a radial glow sprite at the orbit centre, in the worker scene (no dependency, no texture files); theme tokens only; fades in over 0.6s with the burst, 4s pulse, fades out over the last third of the orbit. SVG fallback: a circle with a radial-gradient glow, same timing, transform and opacity only. Reduced motion: still pearl, no pulse. Nothing else in the sequence changes.
- **Done when:** a 3-frame strip (burst, orbit mid, orbit late with the pearl fading) is approved; Lighthouse mobile ×3; frame timings at 390 and 1440px; lazy chunk under 120 KB brotli.

## Five-colour palette and themes (asked by Vedii 2026-12-09)
- Replace the 27-colour palette with Olive, Rose, Rust, Tan, Maroon in light and dark themes; semantic tokens only in components; contrast check in lint and build.
- Sun/moon theme toggle in the nav (system default, stored choice, no flash, theme-color meta, 200ms colour transition, instant under reduced motion).
- Loading page, 3D lotus (live on theme change), SVG fallback, ornaments, work visuals, Pengu mark, stack chips, certificates, footer and favicon on the new tokens.
- **Done when:** contrast table for every text pair in both themes; Lighthouse accessibility 100 in both themes (mobile ×3); screenshots of hero, a project chapter, My Story and the loading lotus in both themes at 390 and 1440px; old tokens and dead code removed; lint and build.

## Gold palette, lotus colours, backdrops (asked by Vedii 2026-12-10)
- Olive out, Gold in; `action` token (Maroon light, Gold dark) for links and buttons; contrast table re-run, lint enforced.
- Lotus colours (Shade, Deep, Wine, Blush; Gold pearl and seed pod) in 3D, SVG and backdrops; dark-theme gold halo, brighter lights, more Blush on the tips; gold rim on orbiting petals near the pearl.
- Backdrops: parchment grain, vine frames (My Story, Contact), corner lotuses (hero, Contact), faint work washes; tiny CSS parallax; both colourways.
- **Done when:** Lighthouse mobile ×3 both themes (a11y 100, CLS 0, performance 95+); frame timing at 390 and 1440px; screenshots of loading lotus, hero, a chapter, My Story and Contact in both themes at 390 and 1440px; no Olive or dead code; lint and build.

## Five-step reveal, site pearl removed (asked by Vedii 2026-12-10)
- The site-wide pearl (commit 6b527ae) is removed completely. The loading-to-hero sequence is exactly: 1 user scroll, 2 petal burst, 3 petals orbit the pearl (unchanged), 4 the pearl descends to the portrait and bursts it into view, 5 normal scroll with no pearl.
- **Done when:** slow scroll, hard flick, back and forth across the threshold, resize, both themes, reduced motion, no WebGL, no JS, 390 and 1440px, reload tested; Lighthouse mobile ×3 (a11y 100, CLS 0, performance 95+); first-load JS shrinks; a 6-frame strip (burst, orbit, descending, swelling, burst peak, portrait formed); lint and build.

## Theme bloom (asked by Vedii 2026-12-10)
- Replace the 200ms colour ease of the theme toggle with a lotus-bloom reveal from the toggle's centre (View Transitions, mask animated with WAAPI; two petal rings, gap fill, ripple ring). Fallback: a veil with the same lotus mask (also Firefox), then instant swap. Reduced motion instant. Clicks ignored mid-change. No dependency, under 3 KB gzip.
- **Done when:** Chrome, Safari (nearest available) and Firefox; double clicks, keyboard, 390px, both directions, reduced motion, reload mid-change; contrast table re-run; Lighthouse mobile ×3 (no a11y or CLS regression); a 5-frame strip at 1440px; lint and build.

## Hero name: photo in the letters (asked by Vedii 2026-12-10)
- "BEDANTIKA MONDAL" in caps, heavy, Vedii's landscape photo as a palette duotone inside the letters (dark: Rust to Rose; light: Maroon to Tan), portrait beside it. Entrance: lines rise out of masks while the photo settles from 1.15 to 1 (tied to the reveal); slow idle drift. Motion + CSS only (GSAP declined, 2026-12-10). Reduced motion: final state.
- **Done when:** lint, `tsc --noEmit` and build pass; 1440, 820 and 390px and reduced motion checked; the photo is visible in the letters and nothing overflows.

## V2 Phase 01: essential fixes (Vedii's handbook, asked 2026-12-10)
- Overrides from Vedii: palette stays the five plus lotus-only (handbook Ivory → Rose, Champagne → Tan, Burgundy → Maroon); the scroll-gated loader stays, with input accepted once the bloom ends (2.5s) and the fill fast-forwarded; Motion, not GSAP; nothing invented, honest team attribution.
- Tasks: hero order and copy, CTAs (solid primary, underlined link), asymmetry and offset frame; Bodoni Moda name (64 to 120px), Cormorant italic tagline, body 20 to 24px desktop, labels 12 to 14px; no texture behind text, no scroll-linked text fades; portrait halo and simpler frame, pearl burst unchanged; nav lotus mark, active-section indicator, scrolled solid backdrop; project order Aptly, Veyra, Luma, Nikot-e-Metro, Finora with null new fields; no dev markers in production.
- **Done when:** contrast table both themes; Lighthouse mobile ×3 (a11y 100, CLS 0, performance 95+); keyboard tab order; hero at 390 and 1440px in both themes; lint and build.

## V2 Phase 02: project exhibition (Vedii's handbook, asked 2026-12-10)
- Same overrides as Phase 01 (strict palette, Motion not GSAP, no new dependencies, nothing invented).
- Tasks: real Playwright screenshots of each public live page (1440×900 cover and 390×844, WebP under 120 KB) or a labelled "Screenshot coming" placeholder; optional demo loop support; the pinned gallery (Option B) with one scroll progress as the source of truth, progress bar, odometer, chapter buttons, "View all projects", transitions per `Motion.md`; stacked-card fallback (mobile, touch, reduced motion, no JS); case-study `<dialog>`; honest Finora and Luma copy.
- **Done when:** pin start and release in both directions; progress and active index agree; flick, trackpad and wheel; resize; theme switch; deep link `#work-3`; keyboard only; reduced motion; 390px fallback; Lighthouse mobile ×3 (a11y 100, CLS 0, performance 95+); frame timing at 390 and 1440px; first-load JS change; a 6-frame strip of one transition; lint and build.

## V2 Phase 03: remaining sections (Vedii's handbook pages 10 to 12, asked 2026-12-10)
- Same overrides (strict palette, Motion not GSAP, no new dependencies, nothing invented). Motion words: Bloom, Grow, Unfold, Drift.
- Tasks: The Creative Lab (Chroma Lab palette generator, Itera sorting example, Pengu poster then the real pet in a sandboxed iframe) replacing Minor Project Works and Fun; My Story simplified with a sticky year odometer, a scrubbed golden vine, buds that bloom, 20px/0.4s milestone reveals, one column on mobile, facts unchanged; Tech Stack as four cards with drawn line icons, staggered chips and derived "Used in"; Contact copy-email with "Copied", visible GitHub and LinkedIn, back-to-top, a final lotus bloom, a 0.7s frame wipe and 0.5s heading rise with actions never delayed; hero recede and a golden line into Selected Work; `/type-specimen` out of production; no dev text in production.
- **Done when:** keyboard-only run, reduced motion, no JS, theme toggle mid-animation, 390 and 1440px in both themes, deep links to Work, Story, Stack and Contact, back-to-top; contrast table both themes; Lighthouse mobile ×3 in both themes (a11y, best practices and SEO 100, CLS 0, performance not under 95); first-load JS and font weight; frame timing at 390px; list of empty fields and missing media; lint and build.

## Assay case study (approved by Vedii 2026-12-28)
- **Tasks:** Assay as project 01 in Selected Work (card, "Landing page" link, the existing case-study dialog, four images); gallery, list and docs from five to six. No new dependencies, no new page. Commit locally; no push.
- **Done when:** lint and build pass; pinned and stacked layouts checked; the dialog scrolls on a phone and by keyboard.

## Remove Nikot-e-Metro (approved by Vedii 2026-12-28)
- **Tasks:** remove the project; Selected Work from six to five (Assay, Aptly, Veyra, Luma, Finora); pin height 420vh to 350vh; docs. No new dependencies. Commit locally; no push or merge.
- **Done when:** lint and build pass; the desktop gallery runs 01 to 05 and releases after Finora; `#work-5` opens Finora; phone cards and all five case-study dialogs work.

## Solo projects confirmed (approved by Vedii 2026-12-28)
- **Tasks:** Assay, Aptly, Veyra and Luma marked solo; "Solo build." for the last three; LAUNCH, Content and Memory updated; the Assay left-out-peers text checked against the README. No new dependencies. Commit locally; no push or merge.
- **Done when:** lint and build pass; the desktop gallery pins; cards and dialogs checked at desktop and phone sizes.

## The pond: one 3D scene behind the page (approved by Vedii 2026-12-28)
Vedii asked for 3D across the page and a stronger landing, picked the "pond" and "alpona" previews combined with Instrument Serif, and approved the last preview: "i like this one, create a pull request for each work, almost 6-7 pr and then merge it after it passes all the test". **Built 2026-12-28 in seven pull requests.** Rules, Design, Motion and Architecture describe it.

- **What it is:** one `three` scene on a fixed canvas behind the page. Rice grains pour an alpona onto dark water around a lotus, with the name standing behind it. The camera dives with the scroll: the grains become Assay's balance, then write each My Story date beside a lotus that opens chapter by chapter; the stack hangs from marigold garlands; Contact resurfaces over the alpona. It replaces the loading page, the pearl and the portrait burst. The portrait moves to My Story.
- **Rules for it:**
  - The HTML page is complete and readable before, without and after the 3D (no JS, no WebGL, weak device). A word is handed to the 3D only once its first frame has been drawn, and handed back if the 3D stops. The swap never shifts the layout.
  - three.js runs in a Web Worker, loaded lazily, never in first-load JS. It stops while covered or in a hidden tab.
  - No model files and no new dependencies. Palette colours only, read from the CSS tokens.
  - Reduced motion: a still per section, cross-faded.
  - Everything stays: five project cards, case-study dialogs, "All projects", `#work-N` links, Creative Lab, certificates and links, "Used in", Copy email, GitHub, LinkedIn.
- **Switch (gone):** a build-time setting kept it off until pull request 7.
- **Pull requests:** 1 this plan · 2 the scene engine · 3 landing and Instrument Serif · 4 Selected Work and Creative Lab · 5 My Story · 6 Tech Stack and Contact · 7 switch on, remove the old intro, docs.
- **Before every merge:** lint, `tsc --noEmit`, build, green Vercel deployment; with the switch off, the page looks the same and its first-load JS has not grown.
- **Before pull request 7 merges:**
  - Both themes at 1440, 1024, 820, 390 and 375px; reduced motion, no JS, no WebGL; keyboard, deep links, dialogs; theme toggle, also clicked quickly.
  - Text contrast 4.5:1 (large text 3:1) measured over the rendered 3D.
  - The page is readable at first paint; the 3D appears within 3s on a desktop with a fast connection.
  - Contact runs as smoothly as the other sections.
  - Lighthouse mobile ×3: accessibility, best practices and SEO 100, CLS under 0.05, performance compared with the live page.
- **Not covered here:** a real phone, Safari and Firefox. Vedii checks the live site on a phone afterwards.

## The lotus landing: one continuous 3D opening (approved by Vedii 2026-12-28)
Changes only the landing and the dive into Selected Work.
- **Tasks:** the name centred and at its final size from the first paint; a gold glow in place of the ring; a bud that opens petal by petal, a pull back to the water, grains pouring out of the flower (about 4s); petals that lean to the pointer; a dive through the gold centre; two-stage loading; a stall timer with one clean retry.
- **Rules:** as for the pond. Scrolling hurries the opening and is never locked; theme changes and direct links don't replay it; reduced motion gets the finished still.
- **Done when:** lint and build pass with no console errors; first bud frame under 1.5s from a cold cache (report before and after); about 60 frames a second (report dips); 30 fresh loads; 1440, 1280, 1024 and 390px in both themes, reduced motion, fast scroll, scrolling back, theme change, direct link; frame strips checked by eye. Pull request, no merge.

## Scroll-triggered opening and rounder petals (asked by Vedii 2026-12-29, same branch and pull request)
- **Tasks:** the opening driven by scroll, not a clock, on a taller landing; a "Scroll" cue; broad rounded petal tips on every lotus; the plain page if the 3D code hasn't started after 12s; fewer grains over the lotus on phones.

## Selected Work in grains (approved by Vedii 2026-12-29, branch `work-grains`)
The grains assemble into each project's real screenshot, then the sharp HTML image takes over. Replaces the grain balance, the floating covers, the pinned gallery and "All projects".
- **Scroll:** about 1.5 screens a project (0.9 resting, 0.6 changing), one value: `--per` in `gallery.css`.
- **Text beside the image:** number, title, tagline, team or solo, status, my contribution, what was built, stack, GitHub, live, case study. Changed after step 1 (Vedii 2026-12-29): "What I built" always shows; a card too tall for the screen loses Stack (it stays in the case study), then takes the short "What I built" if it has one, then a smaller picture (75%, then 55%). "What I built" and "My contribution" always show. If a card still does not fit, the gallery does not pin: plain stacked cards with all the text. Text is never shrunk.
- **Phones (Vedii, 2026-12-31):** the gallery stays on short phones. Height is saved in the order in `Rules.md`, the last step leaving "What I built" to the case study; this replaces the 55% picture and "What I built" always showing. Finora has a short "What the team built".
- **Rule changes:** grains may take a screenshot's true colours (no lighting); several projects share one pinned track, one visible at a time.
- **Rules:** the HTML image is hidden with opacity only, and returns at once if the 3D stops; links work during a change, and only the visible project's can be clicked; jumps don't play the projects in between; a slow device loses grains before resolution; reduced motion, no WebGL, no JS: plain stacked cards.
- **Step 1:** Assay and Aptly, the other three as plain cards below. Assay keeps `cover.webp` (Vedii, 2026-12-29). Draft pull request, no merge.
- **Step 2 (approved 2026-12-31, built):** all five, the "More work" grid (not rendered while empty), docs, removal of the old code, the mixed-size load test. No merge until Vedii says.

## Phase 7: Deploy (launch checks run with Phase 6; the custom domain and final smoke test wait for Vedii)
- **Goal:** Live on Vercel.
- **Tasks:**
  - Push to GitHub (repo details: TODO ask Vedii).
  - Link to Vercel, confirm preview deploy.
  - Connect custom domain (TODO ask Vedii).
  - Smoke test production: preloader, nav, every link, mobile. (Resume download comes back when the resume does.)
- **Done when:** Production URL loads, all checks pass on the live site, and the URL is recorded in `Memory.md`.
