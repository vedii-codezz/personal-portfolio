# Architecture

## Stack (decided)
| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router) | Static-first pages, server components by default |
| Language | TypeScript | Strict mode |
| Styling | Tailwind CSS v4 | Tokens in a CSS `@theme` block from `Design.md` (no `tailwind.config.ts`) |
| Fonts | `next/font/google` | Instrument Serif (name and headings) and Lora (body), self-hosted at build time. Built into Next, no extra dependency |
| Animation | CSS, plus Motion (framer-motion) where JS timing is needed | Motion's `useScroll` drives the Selected Work gallery and the scroll progress line |
| 3D | `three` 0.187 (r187) + `@types/three` (dev) | Only for the pond, behind the page. Runs in a Web Worker (OffscreenCanvas), loaded lazily, never in first-load JS |
| Hosting | Vercel | Preview deploys per branch, production from `main` |

No other dependencies without asking Vedii first.

## Planned folder structure
```
personal-portfolio/
├── CLAUDE.md
├── docs/                    # project docs (this folder)
├── app/
│   ├── layout.tsx           # fonts, metadata, theme root
│   ├── fonts.ts             # Instrument Serif and Lora (next/font/google)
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
│   ├── motion/              # ScrollProgress, ScrollReveal
│   ├── pond/                # the 3D scene and the sections that stand in it (see "Component map")
│   ├── sections/            # SelectedWork (WorkProjects) + ProjectCard + WorkGallery, CreativeLab + lab/ (ChromaMini, IteraMini, PenguMini), CopyEmail
│   ├── typography/          # OrnamentedHeading: DEFERRED, kept unused
│   └── illustrations/       # lotus.ts, AlponaRing
│       └── ornaments.tsx    # Bud, Bloom, Tendril, Bindu, Flourish: DEFERRED, kept unused
├── content/                 # typed data objects mirroring Content.md
│   ├── work.ts              # selected (5), minor (2) and fun (Pengu) projects (null = TODO, draft = from README)
│   ├── story.ts             # three chapters: facts from Vedii, links, certificate links (newTab)
│   ├── stack.ts             # Tech Stack: 19 items in 4 groups
│   ├── site.ts              # name, tagline, role, description, url, contact links, nav
│   └── ornaments.ts         # Cormorant ornament placement map: DEFERRED, kept unused
├── lib/                     # useMotionAllowed (hydrated + no reduced motion)
├── fonts/
│   └── cormorant-garamond/  # OFL.txt and source/: the static SemiBold TTF is used by the Open Graph image only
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
1. Landing (over the pond)
2. Selected Work (opens in the pond; then a pinned gallery on desktop, stacked cards elsewhere)
3. The Creative Lab (Chroma Lab, Itera, Pengu miniatures)
4. My Story (three chapters in the pond, with the portrait)
5. Tech Stack (19 items on garlands)
6. Contact (no form; copy email)
7. Footer (minimal, back-to-top)

**One long, continuous scroll.** The main sections are full-height chapters (`min-h-svh`); the Creative Lab and the footer may be shorter. No tabs, carousels, click-to-reveal or flip cards; the one modal is the Selected Work case-study `<dialog>` (V2 Phase 02). Navigation: a slim sticky header with anchor links to each section, plus a thin scroll-progress line at the top. No multi-page routing in v1.

Extra route: `/type-specimen`, unlinked, excluded from the sitemap, `robots: noindex`. Shows the headings and compares body fonts. **Dev only** (Phase 6): the file is `page.dev.tsx`, and `next.config.ts` adds the `dev.tsx` page extension only outside production, so `next build` doesn't include the route.

## Component map
| Component | Used in | Responsibility |
|---|---|---|
| `ScrollProgress` | `page.tsx` | Fixed 2px Petal Dust line, `scaleX` from Motion `useScroll()`. Hidden with reduced motion |
| `Pond` | `page.tsx` | Client. Makes the canvas and mounts `host.ts`; after a stall or failure, one retry with a new canvas. The page is complete without it |
| `host.ts` | `Pond` (static import) | Main thread: the stall timer; draws the words and the name as masks (`masks.ts`), reads the theme's colours, measures `data-stop` and `data-cover`, tells the worker where the page is, sets `html[data-pond]` |
| `pond.worker.ts` | `host.ts` (`new Worker`) | The render loop, resolution steps, software-GL check. `scene.ts` builds the scene in two stages from `grains`, `shapes`, `lotus`, `water`, `depths`, `around` and `words`; `flight.ts` turns the scroll into the opening and the dive; `stage.ts` holds the camera's stops, `flight.ts` the opening and the dive |
| `Stop` | the pond's sections | One pinned stop (`data-stop`) |
| `Landing`, `Work`, `Story`, `Stack`, `Reach` | `page.tsx` | Server. The five sections that stand in the pond: landing, Selected Work's opener, My Story, Tech Stack, Contact |
| `WorkProjects` (`SelectedWork.tsx`) | `Work` | Server. `WorkGallery` around one `ProjectCard` per project, the plain "All projects" list and the dialogs |
| `ProjectCard` | `WorkProjects` | Server. Optional `liveLabel` renames the live link; optional `study` replaces the dialog's sections and screenshots. One `<article id="work-N">`: real screenshot (or "Screenshot coming"), chapter marker, masked title, outcome, meta, status chip, GitHub / Live, the compact details and the case-study `<dialog>` |
| `WorkGallery` | `WorkProjects` | Client. Decides pinned vs stacked (media query, reduced motion, fonts ready); one Motion `useScroll` → active index (synchronous DOM writes), progress bar, odometer, chapter buttons, parallax, tilt, deep links, demo play/pause, case-study open buttons |
| `CreativeLab` | `page.tsx` | Server. "The Creative Lab": three cards (miniature, title, summary, stack, GitHub, Live) from `content/work.ts` |
| `ChromaMini` | `CreativeLab` | Client. Five swatches and "Generate palette" (random OKLCH palettes, 0.25s colour change) |
| `IteraMini` | `CreativeLab` | Client. Eight-bar bubble sort; plays once in view, pauses offscreen; Pause/Play, Replay; sorted state without JS or with reduced motion |
| `PenguMini` | `CreativeLab` | Client. Real poster; "Meet Pengu" swaps in the live page in a sandboxed iframe |
| `CopyEmail` | `Reach` | Client. Copies the email; "Copied" for 2s with an `aria-live` status |
| `ScrollReveal` | `CreativeLab` | Client. One-shot IntersectionObserver: sets `data-reveal` (`wait` → `in`) on its block; the `rv-*` classes in `globals.css` animate. Nothing set before hydration, without JS, with reduced motion, or when already in view |
| `FieldText` | Work sections | Renders a `content/work.ts` field: drafts get a dev-only "draft from README, confirm" tag, and unknown fields a dev-only TODO (omitted in production) |
| `SiteFooter` | `page.tsx` | Static alpona line with a small lotus, lotus mark, © year (cached, `"use cache"`) + full name, Email / GitHub / LinkedIn, Back to top (an arrow link to `#main`) |
| `Button`, `Link`, `Tag`, `Container`, `SectionHeading` | All | Shared UI primitives |

## Data
Content lives in typed TypeScript objects under `content/`. No CMS.

## Theming
Light and dark themes (2026-12-09) from the five-colour palette. `app/globals.css` defines the five in `@theme` and the semantic tokens (`bg`, `surface`, `fg`, `muted`, `accent`, `line`, `deco`, `deco-2`, `lotus-*`) per theme on `html[data-theme]` (plus a `prefers-color-scheme` fallback without JS). `components/theme/theme-script.ts` runs inline before first paint (stored choice or system, sets `data-theme` and `<meta name="theme-color">`); `ThemeToggle` (client, in the nav) switches and stores it, with the lotus-bloom View Transition (masks in `globals.css`, `--bloom-mask`, `--ripple-mask`; docs/Motion.md). `lib/palette.ts` holds the five hex values for generated images and theme-color (checked equal to globals.css). `scripts/check-colors.mjs` runs with lint and before build. The pond's host watches `data-theme` and redraws the scene in the new colours. Copy source of truth is `docs/Content.md`; code mirrors it.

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
- Letter ornaments and the hero flourish: `components/illustrations/ornaments.tsx`, `components/typography/OrnamentedHeading.tsx`, `content/ornaments.ts`. Kept in the repo, imported nowhere. The name and section titles are plain Instrument Serif.
