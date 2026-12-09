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
  - Build the ornament set (bud, bloom, tendril, bindu, flourish) as static SVG components.
  - Build `OrnamentedHeading` (static) and the Cormorant placement map; tune placements on the unlinked, noindex `/type-specimen` page.
  - Build the `ui/` primitives: Container, Button, Link, Tag, SectionHeading.
- **Done when:** Only palette colours compile, fonts are self-hosted with no runtime font requests, Cormorant woff2 is under 150 KB, `/type-specimen` shows ornamented headings on light and dark plus the body comparison, primitives pass the keyboard check, and **Vedii approves the ornament placements and the body font**.

## Phase 3: Preloader and hero
- **Goal:** First impression: lotus preloader, then the hero with portrait.
- **Tasks:**
  - Build `Preloader` with lotus draw (SVG stroke, one-time per session, sessionStorage flag).
  - Build `Hero` with name, positioning line, portrait and three CTAs.
  - Use `OrnamentedHeading` for the real name: add its letters to the placement map (2 to 3 letters plus the flourish).
  - Sequence: preloader ends, name appears, flourish and letter ornaments draw, then portrait fades in.
  - Add stroke-draw and the remaining ornament fallbacks from `Design.md` (reduced motion, no JS, font not loaded). Mobile, the 8px / 1px-gap visibility rule, forced colours and screen-reader text already exist.
  - Reduced-motion path: skip preloader, show hero immediately.
  - Add the portrait placeholder until Vedii provides the image.
- **Done when:** Preloader plays once, hero appears after it, ornaments draw then stay static, the name reads as one word in a screen reader, reduced-motion path works, and LCP is within the budget in `Motion.md`.

## Phase 4: Sections
- **Goal:** Selected Work and the other content sections, built from `content/`.
- **Tasks:**
  - Build `SelectedWork`, `WorkCard` and `CaseStudy` for the 5 projects.
  - Build `Certificates` with placeholder slots.
  - Build `Contact` and footer.
  - Add sticky nav with anchor links and the skip link.
  - Add alpona section dividers with scroll-driven stroke draw.
  - Use `OrnamentedHeading` for H2 section titles (1 ornament each, drawn on enter).
- **Done when:** Every section renders from `content/`, each case study has all 5 fields or a visible TODO, and the keyboard and mobile passes are clean.

## Phase 5: My Story
- **Goal:** Three chapters on one continuous vine, one lotus per chapter.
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
