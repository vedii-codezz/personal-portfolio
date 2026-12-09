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

## Phase 5: My Story, Tech Stack, Contact (built 2026-12-09, awaiting Vedii's review)
- **Goal:** The rest of the scroll: three story chapters on one long vine, then Tech Stack, Contact and footer.
- **Tasks:**
  - Build the vine SVG that draws as the user scrolls (Motion `useScroll` + `pathLength`).
  - Build `StoryChapter` for Education, Build with Gemma buildathon and Hackrit, each with its lotus, lit on enter. Chapters 2 and 3 carry a plain link to their certificate (BedantikaMondal-Buildathon, BedantikaMondal-Hackrit), shown as a TODO until the files arrive.
  - Build `TechStack`: 19 items in 4 labelled groups, all visible at once.
  - Build `Contact` (heading, mailto email, GitHub, LinkedIn, resume; no form) and a minimal `Footer` with back-to-top.
  - Add alpona section dividers with scroll-driven stroke draw (moved from Phase 4).
  - Replace the `SectionStub` placeholders.
  - Reduced motion: static vine, all chapters visible.
- **Done when:** The vine draws on scroll, all three chapters read correctly without motion, the stack shows exactly 19 items, every header anchor lands on its section, and the performance budget holds.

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
