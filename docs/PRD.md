# PRD: Personal Portfolio

## What we are building
A single-page personal portfolio for Bedantika Mondal (Vedii), a creative developer. It presents selected work, a short personal story and contact paths as **one long, continuous scroll**: every section is a full-height chapter, and everything can be read just by scrolling. The look is editorial and rooted in Bengali alpona (rice-paste floor art) and lotus motifs.

## Who it is for
1. **Recruiters**: need to scan in under 30 seconds, find the role fit, and reach a resume.
2. **GSoC mentors**: need evidence of open-source contribution quality and communication.
3. **Hackathon judges**: need to understand what was built, the problem, and the result, fast.

## Goals
1. Make the strongest work (5 projects) easy to find and understand, each with a GitHub and a live link.
2. Tell a short, warm story of how Vedii got here (Education, Gemma buildathon, Hackrit).
3. Feel distinctive without being loud. Editorial, calm, memorable.
4. Load fast, work on mobile, and be readable by screen readers and search engines.

## Non-goals
- No blog, CMS or login in v1.
- No terminal or cyberpunk styling.
- No 3D carousels or heavy WebGL.
- No tabs, carousels, click-to-reveal, accordions or modals. The only clicks are links and buttons.
- No dependencies beyond the stack in `Architecture.md` without asking.

## Sections (v1)
One page, in this order, each a full-height scroll chapter, linked from the sticky header. A thin Petal Dust scroll-progress line runs along the top.
1. **Preloader**: lotus draws, then clears (see `Motion.md`).
2. **Hero**: "Bedantika Mondal", the line "Vedii · creative developer", one-line positioning, portrait, CTAs (View work, Resume, Contact).
3. **Selected Work**: 5 projects, in order Pengu, Finora, Veyra, Nikot-e-Metro, Aptly. Each is its own tall section: title and number stay sticky while details, screenshot and GitHub/Live buttons reveal as you scroll.
4. **My Story**: 3 chapters on one long vine that draws as you scroll, one lotus per chapter.
5. **Certificates**: placeholder list, see `Content.md`.
6. **Contact and footer**: email, GitHub, LinkedIn, resume link.

## Success criteria
- A recruiter reaches the resume in 2 clicks from the hero.
- Each project answers: problem, what I built (or what the team built), my contribution, stack, result, and has GitHub and Live links.
- Team work is credited honestly: for Finora the contribution is the demo video and pitch speech, never the code.
- With `prefers-reduced-motion` or without JavaScript, all content is visible with no scroll-linked movement.
- Lighthouse on mobile: Performance, Accessibility, Best Practices and SEO all 90+ (target, verify in Phase 6).
- Works with keyboard only and with `prefers-reduced-motion` on.
- Passes the Rules.md checklist before each deploy.
- Vercel production deploy with a custom domain (TODO: ask Vedii).

## Open questions
See `Memory.md`, section "Open questions".
