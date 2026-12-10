# Architecture

## Stack (decided)
| Concern | Choice | Notes |
|---|---|---|
| Framework | Next.js (App Router) | Static-first pages, server components by default |
| Language | TypeScript | Strict mode |
| Styling | Tailwind CSS v4 | Tokens in a CSS `@theme` block from `Design.md` (no `tailwind.config.ts`) |
| Fonts | `next/font/local` + `next/font/google` | Cormorant Garamond (headings) from Latin-subset woff2 in `fonts/`; Lora (body) self-hosted by `next/font/google` at build time. Built into Next, no extra dependency |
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
│   ├── SiteHeader.tsx       # skip link + sticky anchor nav
│   ├── SiteFooter.tsx       # lotus mark, year, social links, back to top
│   ├── motion/              # Preloader (+ intro-script.ts), ScrollProgress, ScrollReveal, ScrollVar, StoryTimeline
│   ├── sections/            # Hero, SelectedWork + WorkChapter, MinorWorks, FunProject, MyStory, TechStack, Contact
│   ├── typography/          # OrnamentedHeading: DEFERRED, kept unused
│   ├── illustrations/       # lotus.ts, LoadingLotus (5-layer SVG lotus of the loading page), LotusBud, AlponaDivider, StackMotif, ProjectMark, PenguMark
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
3. Selected Work (five tall project chapters)
4. Minor Project Works (quieter: Chroma Lab, Itera)
5. Fun (Pengu, short, with a link)
6. My Story (one long vine, three lotus chapters)
7. Tech Stack (19 items, 4 groups, all visible)
8. Contact (no form)
9. Footer (minimal, back-to-top)

**One long, continuous scroll.** The main sections are full-height chapters (`min-h-svh`); Minor, Fun and the footer may be shorter. No tabs, carousels, click-to-reveal, flip cards or modals: the only interactions are links and buttons. Navigation: a slim sticky header with anchor links to each section, plus a thin scroll-progress line at the top. No multi-page routing in v1.

Extra route: `/type-specimen`, unlinked, excluded from the sitemap, `robots: noindex`. Shows the headings and compares body fonts. **Dev only** (Phase 6): the file is `page.dev.tsx`, and `next.config.ts` adds the `dev.tsx` page extension only outside production, so `next build` doesn't include the route.

## Component map
| Component | Used in | Responsibility |
|---|---|---|
| `Preloader` | `page.tsx` | Client. The loading overlay: pink background layer, pulsing ring, the lotus stage (3D canvas, or the `LoadingLotus` SVG fallback), shadow, prompt and Skip. Starts the 3D load at once (3.5s timeout to SVG), enables input when the prompt appears, locks input through the burst, writes `--reveal` from scroll (and sends it to the worker as orbit progress), holds the reveal's end until scrolling stops, pauses the 3D when it's faded out, keeps the page `inert` until the reveal, moves focus to the hero |
| `LoadingLotus` | `Preloader` | Server-safe SVG fallback: five petal layers, gradient fills (lotus colours), gold stamen crown; per-petal CSS variables for open angle and burst vector. Shown only when `html[data-lotus="svg"]`. `aria-hidden` |
| `Hero` | `page.tsx` | Name, positioning, portrait, CTAs. Wrapped in `.intro-wrap` (250svh extra scroll when JS runs) with a sticky `.intro-stage`, so the hero is pinned while `--reveal` fades it in. Rendered at opacity 1 under the overlay until the reveal starts (LCP, SEO) |
| `lotus-host.ts` | `Preloader` (dynamic import) | Main thread: creates the canvas, transfers it to the worker, sends colours (from CSS variables), size, orbit progress, run/pause (tab visibility, reveal progress) with the timeline position, and `burst`; reports ready or fail |
| `pearl-pointer.ts` | `lotus-host.ts`, `pearl-follow-svg.ts` | Pointer state for the interactive pearl (2026-12-10): passive mouse/pen/touch listeners, idle and leave return, hold after 180ms; off under reduced motion. No rAF of its own; callers coalesce |
| `pearl-follow-svg.ts` | `Preloader` (SVG lotus only) | The SVG pearl's follow spring: one rAF while moving, transform only |
| `lotus.worker.ts` | `lotus-host.ts` (`new Worker`) | The three.js scene on an OffscreenCanvas: five layers of smooth, opaque, cupped ovate petals (own mesh each, own orbit ellipse and tumble), no outlines, stamen crown, pearl glow sprite; software-GL and frame-time checks; timeline from `ready`: bloom, fill (shader uniform), rest; burst, then a scroll-driven orbit with idle drift; disposes geometries, materials and renderer |
| `SitePearl` | `page.tsx` | Client. The site pearl (2026-12-10): builds its fixed element after hydration, watches `data-pearl-anchor` spans and the active section (IntersectionObserver), spiral hops, trail, long-section drift, cursor lean, reduced-motion cross-fade. Exports `handoff`, which `Preloader` fills with the loading pearl's screen position (3D: the worker's `home` message via `lotus-host.ts`; SVG: the pearl's box) |
| `ScrollProgress` | `page.tsx` | Fixed 2px Petal Dust line, `scaleX` from Motion `useScroll()`. Hidden with reduced motion |
| `SelectedWork` | `page.tsx` | Section heading + one `WorkChapter` per project in `content/work.ts` |
| `WorkChapter` | `SelectedWork` | One tall project section: sticky number + title; details, visual (abstract illustration or labelled placeholder, no fake screenshots) and GitHub / Live buttons wrapped in `ScrollReveal` |
| `MinorWorks` | `page.tsx` | Two compact entries from `content/work.ts` (summary, stack, GitHub, Live) |
| `FunProject` | `page.tsx` | Pengu: a line, a small illustration and links. No rebuild of the pet |
| `PearlAnchor` | Hero, SelectedWork, MinorWorks, FunProject, StoryTimeline, TechStack, Contact | Server-safe `aria-hidden` point span with `data-pearl-anchor` (value: pin height for long sections) |
| `ScrollReveal` | `WorkChapter`, `MinorWorks`, `FunProject` | Motion `useScroll` on its own element → opacity + translateY, written directly to the element's style (no `motion.div`). Static (fully visible) before hydration, without JS and with reduced motion |
| `FieldText` | Work sections | Renders a `content/work.ts` field: drafts get a dev-only "draft from README, confirm" tag, and unknown fields a dev-only TODO (omitted in production) |
| `ProjectMark`, `PenguMark` | `WorkChapter`, `FunProject` | Original decorative line art (alpona-style petals per project; a small penguin). `aria-hidden` |
| `MyStory` | `page.tsx` | Server wrapper: section, label and heading; renders `StoryTimeline` |
| `StoryTimeline` | `MyStory` | Client: sticky year / date / counter (left column, or mobile band), vine spine, sliding `LotusBud` marker, three chapters from `content/story.ts`. One `useScroll`; static full state without JS or with reduced motion |
| `LotusBud` | `StoryTimeline` | Original five-petal lotus; petals open with `--p` (unset = open) |
| `ScrollVar` | `AlponaDivider` | Client: Motion `useScroll` → CSS variable `--p` on its own element. Unset (= fully drawn) without JS or with reduced motion |
| `BackdropDefs` | `layout.tsx` | One hidden, always-rendered SVG with the shared backdrop gradients, filters and vine patterns (2026-12-10) |
| `PaperGrain` | `layout.tsx` | Fixed parchment grain behind content: two token-tinted layers masked by a tiny tiling feTurbulence |
| `VineFrame` | `MyStory`, `Contact` | Vine border: full frame from `md`, corner pieces on mobile |
| `CornerLotus` | `Hero`, `Contact`, `WorkChapter` (as the faint wash) | Painterly lotus on a stem with watercolour edges; CSS scroll-driven parallax |
| `TechStack` | `page.tsx` | 4 labelled groups from `content/stack.ts`, all visible, each with a `StackMotif` |
| `Contact` | `page.tsx` | Heading, large serif mailto email, GitHub, LinkedIn, a lotus line drawing. No form |
| `SiteFooter` | `page.tsx` | Static alpona line with the preloader lotus, lotus mark, © year (cached, `"use cache"`) + full name, Email / GitHub / LinkedIn, back-to-top (`#top`) |
| `AlponaDivider` | `page.tsx`, between sections | Original `deco` alpona arms with a `deco` centre lotus, in a `ScrollVar` |
| `Button`, `Link`, `Tag`, `Container`, `SectionHeading` | All | Shared UI primitives |

## Data
Content lives in typed TypeScript objects under `content/`. No CMS.

## Theming
Light and dark themes (2026-12-09) from the five-colour palette. `app/globals.css` defines the five in `@theme` and the semantic tokens (`bg`, `surface`, `fg`, `muted`, `accent`, `line`, `deco`, `deco-2`, `lotus-*`) per theme on `html[data-theme]` (plus a `prefers-color-scheme` fallback without JS). `components/theme/theme-script.ts` runs inline before first paint (stored choice or system, sets `data-theme` and `<meta name="theme-color">`); `ThemeToggle` (client, in the nav) switches and stores it. `lib/palette.ts` holds the five hex values for generated images and theme-color (checked equal to globals.css). `scripts/check-colors.mjs` runs with lint and before build. The 3D lotus host watches `data-theme` and sends new colours to the worker live. Copy source of truth is `docs/Content.md`; code mirrors it.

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
