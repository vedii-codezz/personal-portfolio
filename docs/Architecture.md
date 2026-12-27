# Architecture

## Stack (decided)
| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router) | Static-first pages, server components by default |
| Language | TypeScript | Strict mode |
| Styling | Tailwind CSS v4 | Tokens in a CSS `@theme` block from `Design.md` (no `tailwind.config.ts`) |
| Fonts | `next/font/local` + `next/font/google` | Bodoni Moda (hero name, V2), Cormorant Garamond (headings) from Latin-subset woff2 in `fonts/`; Lora (body) self-hosted by `next/font/google` at build time. Built into Next, no extra dependency |
| Animation | CSS, plus Motion (framer-motion) where JS timing is needed | Loading page states are CSS keyed on `html[data-intro]` and `html[data-lotus]`; the hero reveal maps the CSS variable `--reveal` (from Motion `useScroll`, written by `Preloader`). Motion (`useScroll`, `useTransform`) drives the scroll-linked parts from Phase 4: project reveals, scroll progress, alpona strokes and the vine |
| 3D | `three` 0.187 (r187) + `@types/three` (dev) (Phase 8, approved 2026-12-09) | Only for the loading-page lotus. Runs in a Web Worker (OffscreenCanvas), loaded lazily, never in first-load JS |
| Hosting | Vercel | Preview deploys per branch, production from `main` |

No other dependencies without asking Vedii first.

## Planned folder structure
```
personal-portfolio/
├── CLAUDE.md
├── docs/                    # project docs (this folder)
├── app/
│   ├── layout.tsx           # fonts, metadata, theme root
│   ├── fonts.ts             # Cormorant (next/font/local) and Lora (next/font/google)
│   ├── page.tsx             # single page composing sections in order
│   ├── type-specimen/
│   │   └── page.dev.tsx     # dev only (see pageExtensions): unlinked, noindex, headings, body-font comparison, UI primitives
│   ├── globals.css          # Tailwind v4 @theme: five colours, semantic tokens per theme, fonts, base styles
│   ├── sitemap.ts
│   ├── robots.ts
│   ├── icon.svg             # lotus favicon (Wineblossom on Ivory Bloom)
│   ├── apple-icon.tsx       # 180px PNG via next/og ImageResponse (built into Next)
│   ├── favicon.ico          # 16/32/48px, generated once from icon.svg
│   └── opengraph-image.tsx  # 1200x630 lotus + name, next/og, static at build
├── components/
│   ├── ui/                  # Button, Link, Tag, Container, SectionHeading, Todo (dev-only placeholder tag)
│   ├── SiteHeader.tsx       # skip link + sticky anchor nav, lotus mark
│   ├── HeaderState.tsx      # client: scrolled backdrop and active-section link (IntersectionObserver)
│   ├── SiteFooter.tsx       # lotus mark, year, social links, back to top
│   ├── motion/              # Preloader (+ intro-script.ts), ScrollProgress, ScrollReveal, ScrollVar, StoryTimeline
│   ├── sections/            # Hero, SelectedWork + ProjectCard + WorkGallery, CreativeLab + lab/ (ChromaMini, IteraMini, PenguMini), MyStory, TechStack, Contact (+ CopyEmail)
│   ├── typography/          # OrnamentedHeading: DEFERRED, kept unused
│   ├── illustrations/       # lotus.ts, LoadingLotus (5-layer SVG lotus of the loading page), LotusBud, AlponaDivider, AlponaRing, StackMotif (four stack icons)
│   └── three/               # lotus-host.ts (lazy, main thread), lotus.worker.ts (Web Worker, the only file importing three)
│       └── ornaments.tsx    # Bud, Bloom, Tendril, Bindu, Flourish: DEFERRED, kept unused
├── content/                 # typed data objects mirroring Content.md
│   ├── work.ts              # selected (5), minor (2) and fun (Pengu) projects (null = TODO, draft = from README)
│   ├── story.ts             # three chapters: facts from Vedii, links, certificate links (newTab)
│   ├── stack.ts             # Tech Stack: 19 items in 4 groups
│   ├── site.ts              # name, tagline, role, description, url, contact links, nav
│   └── ornaments.ts         # Cormorant ornament placement map: DEFERRED, kept unused
├── lib/                     # useMotionAllowed (hydrated + no reduced motion)
├── fonts/
│   └── cormorant-garamond/  # Latin-subset woff2 (used) + OFL.txt; source/ holds the original TTFs (not built)
├── public/
│   ├── images/              # portrait, screenshots (optimized)
│   ├── svg/alpona/          # source SVGs for strokes
│   └── certificates/        # metadata-stripped certificate PNGs (resume PDF later)
├── next.config.ts           # Tailwind v4 via @tailwindcss/turbopack loader (from scaffold)
└── eslint.config.mjs
```

Folders appear as their first file lands. `public/` does not exist yet: font files live in `fonts/` so they are not served raw; next/font copies only the woff2 it uses into the build.

Scaffold facts (Phase 1): Next.js 16.5.1, React 19.3.1, Tailwind CSS 4.3.3, Motion 15. `create-next-app --empty` defaults left on: Cache Components and Partial Prefetching. No `postcss.config` file; Tailwind runs through the Turbopack loader in `next.config.ts`.

## Page and section flow
Single route `/`. Order top to bottom:
1. Loading page (`Preloader`: full screen, every load, Skip from the first frame; burst; then the hero's pinned landing stage: a scroll-linked petal orbit that releases into the hero; never without JS)
2. Hero
3. Selected Work (pinned gallery on desktop, stacked cards elsewhere)
4. The Creative Lab (Chroma Lab, Itera, Pengu miniatures)
5. My Story (sticky year, golden vine, three milestones)
6. Tech Stack (19 items, 4 cards, all visible)
7. Contact (no form; copy email)
8. Footer (minimal, back-to-top)

**One long, continuous scroll.** The main sections are full-height chapters (`min-h-svh`); the Creative Lab and the footer may be shorter. No tabs, carousels, click-to-reveal or flip cards; the one modal is the Selected Work case-study `<dialog>` (V2 Phase 02). Navigation: a slim sticky header with anchor links to each section, plus a thin scroll-progress line at the top. No multi-page routing in v1.

Extra route: `/type-specimen`, unlinked, excluded from the sitemap, `robots: noindex`. Shows the headings and compares body fonts. **Dev only** (Phase 6): the file is `page.dev.tsx`, and `next.config.ts` adds the `dev.tsx` page extension only outside production, so `next build` doesn't include the route.

## Component map
| Component | Used in | Responsibility |
|---|---|---|
| `Preloader` | `page.tsx` | Client. The loading overlay: pink background layer, pulsing ring, the lotus stage (3D canvas, or the `LoadingLotus` SVG fallback), shadow, prompt and Skip. Starts the 3D load at once (3.5s timeout to SVG), enables input when the prompt appears, locks input through the burst, writes `--reveal` from scroll (and sends it to the worker as orbit progress), holds the reveal's end until scrolling stops, pauses the 3D when it's faded out, keeps the page `inert` until the reveal, moves focus to the hero |
| `LoadingLotus` | `Preloader` | Server-safe SVG fallback: five petal layers, gradient fills (lotus colours), gold stamen crown; per-petal CSS variables for open angle and burst vector. Shown only when `html[data-lotus="svg"]`. `aria-hidden` |
| `Hero` | `page.tsx` | Name, positioning, portrait, CTAs. Wrapped in `.intro-wrap` (250svh extra scroll when JS runs) with a sticky `.intro-stage`, so the hero is pinned while `--reveal` fades it in. Rendered at opacity 1 under the overlay until the reveal starts (LCP, SEO) |
| `lotus-host.ts` | `Preloader` (dynamic import) | Main thread: creates the canvas, transfers it to the worker, sends colours (from CSS variables), size, orbit progress, run/pause (tab visibility, reveal progress) with the timeline position, and `burst`; reports ready or fail |
| `pearl-pointer.ts` | `lotus-host.ts`, `pearl-burst.ts` | Pointer state for the interactive pearl (2026-12-10): passive mouse/pen/touch listeners, idle and leave return, hold after 180ms; off under reduced motion. No rAF of its own; callers coalesce |
| `lotus.worker.ts` | `lotus-host.ts` (`new Worker`) | The three.js scene on an OffscreenCanvas: five layers of smooth, opaque, cupped ovate petals (own mesh each, own orbit ellipse and tumble), no outlines, stamen crown, pearl glow sprite; software-GL and frame-time checks; timeline from `ready`: bloom, fill (shader uniform), rest; burst, then a scroll-driven orbit with idle drift; disposes geometries, materials and renderer |
| `pearl-burst.ts` | `Preloader` (from the burst) | Step 4 (2026-12-10): the DOM pearl (handover from the 3D pearl's posted screen position, or the SVG lotus centre with its own pointer follow), the S-curve descent to the portrait (rect read at runtime), swell, `data-burst` toggle (CSS burst and portrait mask, reversible), removed at `done` |
| `ScrollProgress` | `page.tsx` | Fixed 2px Petal Dust line, `scaleX` from Motion `useScroll()`. Hidden with reduced motion |
| `SelectedWork` | `page.tsx` | Server. Section heading, `WorkGallery` around one `ProjectCard` per project, and the plain "All projects" list |
| `ProjectCard` | `SelectedWork` | Server. Optional `liveLabel` renames the live link; optional `study` replaces the dialog's sections and screenshots. One `<article id="work-N">`: real screenshot (or "Screenshot coming"), chapter marker, masked title, outcome, meta, status chip, GitHub / Live, the compact details and the case-study `<dialog>` |
| `WorkGallery` | `SelectedWork` | Client. Decides pinned vs stacked (media query, reduced motion, fonts ready); one Motion `useScroll` → active index (synchronous DOM writes), progress bar, odometer, chapter buttons, parallax, tilt, deep links, demo play/pause, case-study open buttons |
| `CreativeLab` | `page.tsx` | Server. "The Creative Lab": three cards (miniature, title, summary, stack, GitHub, Live) from `content/work.ts` |
| `ChromaMini` | `CreativeLab` | Client. Five swatches and "Generate palette" (random OKLCH palettes, 0.25s colour change) |
| `IteraMini` | `CreativeLab` | Client. Eight-bar bubble sort; plays once in view, pauses offscreen; Pause/Play, Replay; sorted state without JS or with reduced motion |
| `PenguMini` | `CreativeLab` | Client. Real poster; "Meet Pengu" swaps in the live page in a sandboxed iframe |
| `CopyEmail` | `Contact` | Client. Copies the email; "Copied" for 2s with an `aria-live` status |
| `ScrollReveal` | `CreativeLab`, `StoryTimeline`, `TechStack`, `Contact` | Client. One-shot IntersectionObserver: sets `data-reveal` (`wait` → `in`) on its block; the `rv-*` classes in `globals.css` animate. Nothing set before hydration, without JS, with reduced motion, or when already in view |
| `FieldText` | Work sections | Renders a `content/work.ts` field: drafts get a dev-only "draft from README, confirm" tag, and unknown fields a dev-only TODO (omitted in production) |
| `MyStory` | `page.tsx` | Server wrapper: section, label and heading; renders `StoryTimeline` |
| `StoryTimeline` | `MyStory` | Client (V2 Phase 03): sticky year odometer, date and counter on desktop; the vine (wavy on desktop, a straight line on mobile) grows with one `useScroll`; a `LotusBud` per milestone opens when it becomes active; each milestone has its own year where there is no sticky column. Static full state without JS or with reduced motion |
| `LotusBud` | `StoryTimeline` | Original five-petal lotus; petals open with `--p` (unset = open) |
| `ScrollVar` | `AlponaDivider` | Client: Motion `useScroll` → CSS variable `--p` on its own element. Unset (= fully drawn) without JS or with reduced motion |
| `BackdropDefs` | `layout.tsx` | One hidden, always-rendered SVG with the shared backdrop gradients, filters and vine patterns (2026-12-10) |
| `PaperGrain` | `layout.tsx` | Fixed parchment grain behind content: two token-tinted layers masked by a tiny tiling feTurbulence |
| `VineFrame` | `MyStory`, `Contact` | Vine border: full frame from `md`, corner pieces on mobile |
| `CornerLotus` | `Contact` | Painterly lotus on a stem with watercolour edges; CSS scroll-driven parallax |
| `TechStack` | `page.tsx` | 4 editorial cards from `content/stack.ts`, each with its `StackMotif` icon (strokes draw in), chips and "Used in" (`usedIn()` in `content/stack.ts`, from `content/work.ts`) |
| `Contact` | `page.tsx` | Heading, large serif mailto email, `CopyEmail`, GitHub, LinkedIn, a blooming `LotusBud`, the vine frame wipe. No form |
| `SiteFooter` | `page.tsx` | Static alpona line with the preloader lotus, lotus mark, © year (cached, `"use cache"`) + full name, Email / GitHub / LinkedIn, Back to top (an arrow link to `#main`) |
| `AlponaDivider` | `page.tsx`, between sections (not between the hero and Selected Work: a golden line opens Selected Work since V2 Phase 03) | Original `deco` alpona arms with a `deco` centre lotus, in a `ScrollVar` |
| `Button`, `Link`, `Tag`, `Container`, `SectionHeading` | All | Shared UI primitives |

## Data
Content lives in typed TypeScript objects under `content/`. No CMS.

## Theming
Light and dark themes (2026-12-09) from the five-colour palette. `app/globals.css` defines the five in `@theme` and the semantic tokens (`bg`, `surface`, `fg`, `muted`, `accent`, `line`, `deco`, `deco-2`, `lotus-*`) per theme on `html[data-theme]` (plus a `prefers-color-scheme` fallback without JS). `components/theme/theme-script.ts` runs inline before first paint (stored choice or system, sets `data-theme` and `<meta name="theme-color">`); `ThemeToggle` (client, in the nav) switches and stores it, with the lotus-bloom View Transition (masks in `globals.css`, `--bloom-mask`, `--ripple-mask`; docs/Motion.md). `lib/palette.ts` holds the five hex values for generated images and theme-color (checked equal to globals.css). `scripts/check-colors.mjs` runs with lint and before build. The 3D lotus host watches `data-theme` and sends new colours to the worker live. Copy source of truth is `docs/Content.md`; code mirrors it.

## Deployment
- Git repo on GitHub (TODO: ask Vedii for repo name and visibility).
- Vercel project linked to the repo. `main` deploys to production; other branches get previews.
- Current URL: https://bedantikamondal-personalportfolio.vercel.app (the repo's homepage; `site.url` and `metadataBase`). It changes when a custom domain is connected.
- Custom domain: TODO: ask Vedii.
- Environment variables: none planned for v1.
- Resume: none for now (Vedii is rebuilding it). When it returns, it's linked, not embedded.

## Open architecture questions
- Body font: Lora, or Source Serif 4 after the `/type-specimen` comparison. TODO: ask Vedii.

## Deferred (revisit after launch)
- Letter ornaments and the hero flourish: `components/illustrations/ornaments.tsx`, `components/typography/OrnamentedHeading.tsx`, `content/ornaments.ts`. Kept in the repo, imported nowhere. Hero and section titles use plain Cormorant 600 (`SectionHeading`, a plain `h1`).
