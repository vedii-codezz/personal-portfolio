# PRD: Personal Portfolio

## What we are building
A single-page personal portfolio for Vedii. It presents selected work, a short personal story and contact paths. The look is editorial and rooted in Bengali alpona (rice-paste floor art) and lotus motifs.

## Who it is for
1. **Recruiters**: need to scan in under 30 seconds, find the role fit, and reach a resume.
2. **GSoC mentors**: need evidence of open-source contribution quality and communication.
3. **Hackathon judges**: need to understand what was built, the problem, and the result, fast.

## Goals
1. Make the strongest work (5 case studies) easy to find and understand.
2. Tell a short, warm story of how Vedii got here (Education, Gemma buildathon, Hackrit).
3. Feel distinctive without being loud. Editorial, calm, memorable.
4. Load fast, work on mobile, and be readable by screen readers and search engines.

## Non-goals
- No blog, CMS or login in v1.
- No terminal or cyberpunk styling.
- No 3D carousels or heavy WebGL.
- No dependencies beyond the stack in `Architecture.md` without asking.

## Sections (v1)
1. **Preloader**: lotus draws, then clears (see `Motion.md`).
2. **Hero**: name, one-line positioning, portrait, primary CTAs (Work, Resume, Contact).
3. **Selected Work**: 5 case studies (Finora, Veyra, Aptly, Nikot-e-Metro, Luma).
4. **My Story**: 3 chapters on one vine with one lotus per chapter.
5. **Certificates**: placeholder list, see `Content.md`.
6. **Contact and footer**: email, GitHub, LinkedIn, resume link.

## Success criteria
- A recruiter reaches the resume in 2 clicks from the hero.
- Each case study answers: problem, what I built, my contribution, stack, result.
- Lighthouse on mobile: Performance, Accessibility, Best Practices and SEO all 90+ (target, verify in Phase 6).
- Works with keyboard only and with `prefers-reduced-motion` on.
- Passes the Rules.md checklist before each deploy.
- Vercel production deploy with a custom domain (TODO: ask Vedii).

## Open questions
See `Memory.md`, section "Open questions".
