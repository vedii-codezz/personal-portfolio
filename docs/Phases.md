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

## Phase 3: Preloader and hero (built 2026-12-09, awaiting Vedii's review)
- **Goal:** First impression: lotus preloader, then the hero with portrait.
- **Tasks:**
  - Build `Preloader` with lotus draw (SVG stroke, one-time per session, sessionStorage flag).
  - Build `Hero` with name (plain Cormorant 600 `h1`), positioning line, portrait and three CTAs.
  - Sequence: preloader ends, name appears, then portrait fades in.
  - Reduced-motion path: skip preloader, show hero immediately.
  - Add the portrait placeholder until Vedii provides the image.
- **Done when:** Preloader plays once, hero appears after it, reduced-motion path works, and LCP is within the budget in `Motion.md`.

## Phase 4: Selected Work scroll chapters
- **Goal:** The five projects as tall scroll chapters, plus the remaining simple chapters, on one continuous page.
- **Tasks:**
  - Build `WorkChapter` for each project in `content/work.ts` (Pengu, Finora, Veyra, Nikot-e-Metro, Aptly): sticky title and project number; details (tagline, problem, built, contribution, stack, result), screenshot placeholder and GitHub / Live buttons revealed with Motion `useScroll` (transform and opacity only). Spec in `Motion.md`.
  - Show draft fields with a dev-only "draft from README, confirm" tag and unknown fields with the "TODO: ask Vedii" tag.
  - Add the thin Petal Dust scroll-progress line at the top.
  - Build `Certificates` (placeholder slots) and `Contact` + footer as full-height chapters.
  - Add alpona section dividers with scroll-driven stroke draw.
  - Section titles use `SectionHeading` (plain Cormorant 600). Header anchors now land on real sections.
  - Reduced motion and no JS: everything visible, no scroll-linked movement.
- **Done when:** All five chapters render from `content/work.ts` with working GitHub and Live links; everything is readable by scrolling alone (no tabs, carousels, click-to-reveal or modals); Finora's contribution reads as demo video and pitch speech; reduced-motion and no-JS views show all content; CLS stays 0; first-load JS within budget; keyboard and mobile passes are clean.

## Phase 5: My Story
- **Goal:** Three chapters on one long continuous vine that draws as you scroll, one lotus per chapter.
- **Tasks:**
  - Build the vine SVG that draws as the user scrolls.
  - Build `StoryChapter` for Education, Build with Gemma buildathon and Hackrit.
  - Add the lotus for each chapter, lit on enter.
  - Reduced-motion: static vine, all chapters visible.
- **Done when:** Vine draws on scroll, all three chapters read correctly without motion, and performance budget holds.

## Phase 6: Polish and SEO
- **Goal:** Ready for strangers to judge it.
- **Tasks:**
  - Add metadata, Open Graph, Twitter card, `Person` JSON-LD, `sitemap.ts`, `robots.ts`.
  - Optimize all images and SVGs against the budgets.
  - Run Lighthouse on mobile and desktop and fix issues.
  - Run a full accessibility pass (keyboard, screen reader spot check, contrast).
  - Final copy review against `Content.md`. Remove any remaining TODO that Vedii has answered.
- **Done when:** Lighthouse 90+ in all four categories on mobile, no unresolved TODO that blocks a section, and Vedii signs off on copy.

## Phase 7: Deploy
- **Goal:** Live on Vercel.
- **Tasks:**
  - Push to GitHub (repo details: TODO ask Vedii).
  - Link to Vercel, confirm preview deploy.
  - Connect custom domain (TODO ask Vedii).
  - Smoke test production: preloader, nav, every link, resume download, mobile.
- **Done when:** Production URL loads, all checks pass on the live site, and the URL is recorded in `Memory.md`.
