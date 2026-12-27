# PRD: Personal Portfolio

## What we are building
A single-page personal portfolio for Bedantika Mondal (Vedii), a creative developer and CSE student specializing in AI/ML. Tagline: "Built to think. Made to feel." It presents selected work, a short personal story and contact paths as **one long, continuous scroll**: every section is a full-height chapter, and everything can be read just by scrolling. The look is editorial and rooted in Bengali alpona (rice-paste floor art) and lotus motifs.

## Who it is for
1. **Recruiters**: need to scan in under 30 seconds, find the role fit, and reach contact links (resume later; Vedii is rebuilding it).
2. **GSoC mentors**: need evidence of open-source contribution quality and communication.
3. **Hackathon judges**: need to understand what was built, the problem, and the result, fast.

## Goals
1. Make the strongest work (5 selected projects, plus 3 Creative Lab projects) easy to find and understand, each with a GitHub and a live link.
2. Tell a short, warm story of how Vedii got here (Education, Gemma buildathon, Hackrit).
3. Feel distinctive without being loud. Editorial, calm, memorable.
4. Load fast, work on mobile, and be readable by screen readers and search engines.

## Non-goals
- No blog, CMS or login in v1.
- No terminal or cyberpunk styling.
- No 3D carousels. WebGL only for the single lightweight 3D lotus on the loading page (Phase 8, approved 2026-12-09), under the 3D rules in `Rules.md`. No other 3D.
- No tabs, carousels, click-to-reveal, accordions or flip cards. One modal: the Selected Work case study. The clicks are links and buttons (Creative Lab demo buttons only play demos).
- No contact form.
- Light and dark themes (added 2026-12-09) from one five-colour palette; default follows the system, a nav toggle overrides it and is remembered.
- No GSAP: Motion (framer-motion) is the only animation library.
- No fake project screenshots: abstract original illustrations or labelled placeholders.
- No dependencies beyond the stack in `Architecture.md` without asking.

## Sections (v1)
One page, in this order, each a full-height scroll chapter, linked from the sticky header. A thin Petal Dust scroll-progress line runs along the top.
1. **Loading page** (Phase 8, reworked again 2026-12-09): on every load, a pink overlay with a tiny pulsing ring; the 3D lotus appears as a bud, blooms, fills with colour and rests, then "Scroll To Load More". The first input bursts the petals around a small glowing pearl. Then a pinned landing stage: scrolling spins the petals along their own elliptical orbits, then the orbits widen and fade and the hero fades up (portrait last); Selected Work starts only after it. Skip from the first frame. The SVG lotus is only the fallback (no WebGL, no OffscreenCanvas, low-power, reduced motion). See `Motion.md`.
2. **Hero**: "Bedantika Mondal", the line "Vedii · creative developer", the tagline, the role line, portrait, CTAs (View work, Contact).
3. **Selected Work** (V2 Phase 02): 6 projects, in order Assay, Aptly, Veyra, Luma, Nikot-e-Metro, Finora, as a pinned cinematic gallery on desktop (real screenshot beside title, outcome, contribution and GitHub/Live; scroll switches projects; chapter buttons; a case-study panel) and as stacked cards on mobile, touch and reduced motion.
4. **The Creative Lab** (V2 Phase 03): Chroma Lab, Itera and Pengu as cards with real miniatures (a palette generator, a sorting example, the real pet on request) and GitHub/Live links.
5. **My Story**: 3 chapters with a sticky year on desktop and a golden vine that grows as you scroll, one bud per chapter.
6. **Tech Stack**: 19 items in 4 editorial cards with line icons and "Used in" project names, all visible at once.
7. **Contact**: "Have something in mind? Let's make it real." Email with a copy button, GitHub, LinkedIn. No form.
8. **Footer**: minimal, with back-to-top.

## Success criteria
- A recruiter reaches the contact links in 1 click from the hero. (Resume criterion returns with the resume.)
- Each project answers: problem, what I built (or what the team built), my contribution, stack, result, and has GitHub and Live links.
- Team work is credited honestly: for Finora the contribution is the demo video and pitch speech, never the code.
- Unfinished work is described honestly: Luma's AI tutoring, RAG and AI quizzes are planned, not built.
- Copy is warm, specific and short, with no buzzwords.
- With `prefers-reduced-motion` or without JavaScript, all content is visible with no scroll-linked movement.
- Lighthouse on mobile: Performance, Accessibility, Best Practices and SEO all 90+ (target, verify in Phase 6).
- Works with keyboard only and with `prefers-reduced-motion` on.
- Passes the Rules.md checklist before each deploy.
- Vercel production deploy with a custom domain (TODO: ask Vedii).

## Open questions
See `Memory.md`, section "Open questions".
