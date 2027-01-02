# PRD: Personal Portfolio

## What we are building
A single-page personal portfolio for Bedantika Mondal (Vedii), a creative developer and CSE student specializing in AI/ML. Tagline: "Built to think. Made to feel." It presents selected work, a short personal story and contact paths as **one long, continuous scroll**: every section is a chapter, and everything can be read just by scrolling. The look is editorial and rooted in Bengali alpona (rice-paste floor art) and lotus motifs.

## Who it is for
1. **Recruiters**: need to scan in under 30 seconds, find the role fit, and reach contact links (resume later; Vedii is rebuilding it).
2. **GSoC mentors**: need evidence of open-source contribution quality and communication.
3. **Hackathon judges**: need to understand what was built, the problem, and the result, fast.

## Goals
1. Make the strongest work (5 selected projects, plus 3 Creative Lab projects) easy to find and understand, each with a GitHub and a live link.
2. Tell a short, warm story of how Vedii got here (Education, Gemma buildathon, Hackrit).
3. Feel distinctive: one striking 3D scene, with calm, editorial type and layout over it. Memorable.
4. Load fast, work on mobile, and be readable by screen readers and search engines.

## Non-goals
- No blog, CMS or login in v1.
- No terminal or cyberpunk styling.
- No 3D carousels. One 3D scene, the pond behind the page (approved 2026-12-28), under the rules in `Rules.md`. No other 3D.
- No tabs, carousels, click-to-reveal, accordions or flip cards. One modal: the Selected Work case study. The clicks are links and buttons (Creative Lab demo buttons only play demos).
- No contact form.
- Light and dark themes (added 2026-12-09) from one five-colour palette; default follows the system, a nav toggle overrides it and is remembered.
- No GSAP: Motion (framer-motion) is the only animation library.
- No fake project screenshots: abstract original illustrations or labelled placeholders.
- No dependencies beyond the stack in `Architecture.md` without asking.

## Sections (v1)
One page, in this order, linked from the sticky header, over one 3D pond that the scroll travels through (`Motion.md`). A thin scroll-progress line runs along the top. There is no loading page.
1. **Landing**: "Bedantika Mondal", centred and large from the first paint, over a lotus that opens from a bud as the camera pulls back and rice grains pour an alpona out of it; the label, the tagline, one line about the work, and the actions (Explore my work, Get in touch).
2. **Selected Work**: the dive comes out on the first project's screenshot made of grains. 5 projects, in order Assay, Aptly, Veyra, Luma, Finora, each a real screenshot with its text and GitHub/Live; scrolling turns one into the next; 01 to 05 buttons; a case-study panel. Stacked cards with reduced motion, without the 3D, and on screens too short.
3. **The Creative Lab**: Chroma Lab, Itera and Pengu as cards with real miniatures (a palette generator, a sorting example, the real pet on request) and GitHub/Live links.
4. **My Story**: 3 chapters. Grains write each date beside a lotus that is further open each time. The portrait is in the first.
5. **Tech Stack**: 19 items in 4 groups on marigold garlands, all visible at once, with "used in" project names.
6. **Contact**: "Have something in mind? Let's make it real." Email with a copy button, GitHub, LinkedIn. No form.
7. **Footer**: minimal, with back-to-top.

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
