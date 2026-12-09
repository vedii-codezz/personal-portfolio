# Memory

Running log of decisions, changes and open questions. Newest entries first. Update after every task.

## 2026-12-09: Phase 2 (Design tokens) done, pending display-font choice
- `app/globals.css`: Tailwind v4 `@theme` with the 27 colours, semantic aliases, type scale, weights, radii and shadow. Tailwind defaults removed for colours, text sizes (nothing below 18px), font weights (500/600/700 only), radii, shadows and font families. Page is Ivory Bloom with Espresso text, body in Cormorant 500.
- `app/fonts.ts`: Samarkan (400) and Cormorant Garamond variable (300 to 700, normal and italic) via `next/font/local`, exposed as `--font-samarkan` / `--font-cormorant`.
- `--font-display` is **provisionally Samarkan**: Burgundia can't ship unlicensed. This is not the font decision; Vedii still chooses.
- Burgundia gating: loaded only in `app/type-specimen/page.dev.tsx`. The `dev.tsx` page extension exists only under `next dev`, so `next build` never compiles the route or the font. A `postbuild` guard fails the build if any `.otf` reaches `.next` (outside `.next/dev`). Tested: fails with a planted .otf, passes clean. Production build output has no `/type-specimen` route and only the three .ttf files in `static/media`.
- Renamed `SAMAN___.TTF` to `SAMAN___.ttf`: next/font rejects uppercase extensions. Bytes unchanged.
- Ornaments: `components/illustrations/ornaments.tsx` with Bud, Bloom (optional fill), Tendril, Bindu, Flourish. Static, `aria-hidden`, `currentColor`, non-scaling strokes, hidden in forced-colours mode. Stroke-draw and the 8px minimum rule come in Phase 3.
- UI primitives in `components/ui/`: Container, Button (primary / secondary / onDark; `<a>` with href, `<button>` without), Link, Tag, SectionHeading.
- Specimen findings: **Samarkan has no real capitals** (A–Z draws lowercase-style forms). **Burgundia's digits are "PERSONAL USE ONLY" watermark glyphs.**
- Rough ornament placement on "Vedii" in the specimen is untuned; per-font placement is Phase 3.
- Checked by headless-Chrome screenshot of `/` and `/type-specimen` in dev. Lint and build pass.

## 2026-12-09: Phase 1 (Setup) done
- Vedii confirmed Amaranth as the body-size accent colour.
- Vedii accepted the ~4.2s hero timing for now.
- Scaffolded with `create-next-app --empty` (TypeScript, Tailwind v4, ESLint, App Router, no `src/`, no React Compiler, no AGENTS.md). Next 16.5.1, React 19.3.1, Tailwind 4.3.3. Added `motion` (^15.0.2) as the only extra dependency.
- Kept scaffold defaults Cache Components and Partial Prefetching on. Tailwind runs through the Turbopack loader in `next.config.ts`; there is no PostCSS config.
- Fonts arrived in `fonts/`, not `public/fonts/`. Moved them to `public/fonts/<family>/` (one folder per family, since `README.TXT` and `README.txt` would collide on case-insensitive disks). Full table in `Design.md`.
- Cormorant Garamond 500, 600 and 700 are all present (static and variable). None missing.
- **Licence flags:** Burgundia is "personal use only" with no licence file, so `public/fonts/burgundia/` is git-ignored until cleared. Samarkan is shareware: free to redistribute unaltered, but using it asks for a $7.50 registration.
- Font files are TTF/OTF, not woff2, and large. Phase 2 must pick files and decide on conversion.
- `npm run build` and `npm run lint` pass. Placeholder home page only.
- Empty folders from the planned structure are not created; each appears with its first file.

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
- 2026-12-09: Commit "feat: Phase 2 design tokens, fonts, ornaments, ui primitives".
- 2026-12-09: Commit "chore: Phase 1 setup" (scaffold, motion, fonts moved to public/fonts, docs updated).
- 2026-12-09: Commit "docs: project documentation".
- 2026-12-09: Rewrote `Design.md` (palette, contrast tables, typography, ornaments). Updated Architecture, Rules, Phases and Motion to match.
- 2026-12-09: Created `CLAUDE.md` and `docs/` with PRD, Architecture, Rules, Phases, Design, Memory, Motion, Content.
- 2026-12-09: `git init` on branch `master`.

## Open questions (for Vedii)
- Burgundia licence: buy a commercial/web licence, or drop it? (personal use only; blocks deploy if chosen)
- Samarkan: register the shareware ($7.50) before deploy?
- Font files: convert to woff2 (needs a converter tool, and Samarkan's licence forbids altering), or ship TTF/OTF? Ship the Cormorant variable font or only the 500/600/700 statics?
- Main display font: Samarkan or Burgundia (after `/type-specimen`). Note Samarkan's missing capitals and Burgundia's watermarked digits.
- Ornament artwork: approve the five drawings, or ask for changes?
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

## Decisions pending approval
- Phase 2 sign-off: needs Vedii's display-font choice (Phase 2 "done when"). Phase 3 waits for it.
