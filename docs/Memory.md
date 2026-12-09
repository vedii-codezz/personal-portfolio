# Memory

Running log of decisions, changes and open questions. Newest entries first. Update after every task.

## 2026-12-09: Design system revision
- Palette expanded to 27 named colours (see `Design.md`). Only these may be used. Tailwind defaults removed with `--color-*: initial`.
- Roles: backgrounds Ivory Bloom, Honey Oatmilk, Chalk, Waterlight. Dark/text Espresso, Rose Ink, Wineblossom, Cacao Bark. Lotus/accents Petal Dust, Thulian Pink, Amaranth, Powder Rose. Leaf/water details Olive Grove, Pomelo Olive, Brook Green. The other 12 colours are tokens with no role yet.
- Contrast computed for every text/background pair in the role groups and recorded in `Design.md`. Key results: Petal Dust 4.0:1 on Ivory (large only); Amaranth passes AA on all light backgrounds, so it is the body-size accent text colour; Powder Rose is never text on light.
- Tailwind v4 decided (CSS `@theme`, kebab-case tokens, no config file). Closes the earlier v3/v4 question.
- Typography: display Samarkan and Burgundia (headings and accents only), body Cormorant Garamond (min 18px, weight 500+, line-height ~1.6). All via `next/font/local` from `public/fonts/`, never downloaded.
- Main display font NOT decided. Vedii picks it from an unlinked `/type-specimen` page built in Phase 2.
- Signature detail: own lotus/alpona letter ornaments (bud, bloom, tendril, bindu, flourish), stroke-drawn, on 2 to 3 hero name letters plus a flourish, and 1 letter per H2. Fallbacks for mobile, reduced motion, no JS, forced colours, font not loaded. Spec in `Design.md`, timing in `Motion.md`.
- Supersedes the first palette and the Fraunces/Inter type proposal from the earlier entry.

## 2026-12-09: Initial decisions
- Stack fixed: Next.js (App Router) + TypeScript, Tailwind CSS, Motion (framer-motion), deploy on Vercel.
- No other dependencies without asking Vedii.
- Theme: lotus and alpona, editorial feel.
- Colour mix target: 60% light, 30% wine and ink, 10% rose.
- Sections (v1): Preloader, Hero, Selected Work (5 cases), My Story (3 chapters), Certificates, Contact.
- My Story: 3 chapters only (Education, Build with Gemma buildathon, Hackrit), one continuous vine, one lotus per chapter.
- Preloader plays first; hero portrait appears after it. Reduced motion skips the preloader.
- Unknown facts are marked `TODO: ask Vedii`. Nothing invented.

## Changes log
- 2026-12-09: Commit "docs: project documentation".
- 2026-12-09: Rewrote `Design.md` (palette, contrast tables, typography, ornaments). Updated Architecture, Rules, Phases and Motion to match.
- 2026-12-09: Created `CLAUDE.md` and `docs/` with PRD, Architecture, Rules, Phases, Design, Memory, Motion, Content.
- 2026-12-09: `git init` on branch `master`.

## Open questions (for Vedii)
- Font files for Samarkan, Burgundia and Cormorant Garamond (weights 500/600/700), and their licences for web use.
- Main display font: Samarkan or Burgundia (after `/type-specimen`).
- Which letters of the name carry ornaments (after the font choice).
- Roles for the 12 reserved colours, or leave unused.
- Keep or delete `/type-specimen` after the choice.
- Any Bengali text in headings? (affects font coverage)
- Name, short bio and positioning line for the hero.
- Portrait photo.
- Case study details for Finora, Veyra, Aptly, Nikot-e-Metro, Luma (problem, built, contribution, stack, result, screenshots).
- Story copy for the three chapters.
- Certificates list.
- Resume PDF and links (GitHub, LinkedIn, email).
- Custom domain and GitHub repo name.
- Alpona motif: traditional pattern or custom drawing?
- Preloader skip button: yes or no?
- Is ~4.2s to a fully settled hero acceptable?

## Decisions pending approval
- Phase 1 start. Waiting for Vedii's go-ahead.
