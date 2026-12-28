# CLAUDE.md

This is Vedii's personal portfolio (Next.js App Router, TypeScript, Tailwind CSS, Motion, deployed on Vercel).

## Before every task
- Read all files in `docs/` (PRD, Architecture, Rules, Phases, Design, Memory, Motion, Content).

## After every task
- Update `docs/Memory.md` with decisions made, changes done and open questions.

## Colours
- Five colours only (Rose, Rust, Tan, Maroon, Gold; Olive removed 2026-12-10), plus four lotus-only colours for lotus and backdrop drawings (never text). Light and dark themes, semantic tokens in components; see `docs/Design.md`. `npm run lint` checks contrast and stray colours.

## Loading-to-hero sequence
- Exactly five steps (docs/Motion.md): user scroll, petal burst, petals orbit the pearl, the pearl descends to the portrait and bursts it into view, then normal scrolling. No pearl anywhere after the burst (the site-wide pearl was removed 2026-12-10).

## Hard limits
- Do not add dependencies without asking first. Approved so far: `motion`, and `three` (Phase 8, approved by Vedii 2026-12-09, for the one 3D lotus only, now the loading page; extended to the pond scene 2026-12-28, see `docs/Phases.md`).
- Do not write site code until the phase in `docs/Phases.md` is approved.
- Do not invent copy or facts. Use `TODO: ask Vedii` for anything unknown.
