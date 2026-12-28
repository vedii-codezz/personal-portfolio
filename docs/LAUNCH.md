# Launch checklist

What still needs Vedii before the site is ready to share. Last checked 2026-12-28.

## Files to supply
- [ ] **Resume** (later; Vedii is rebuilding it): no button or link on the site until then.
- [x] **Certificates**: published in My Story chapters 2 and 3 (metadata stripped), approved 2026-12-09.

## Copy to confirm or fill (details in `docs/Content.md`)
- [ ] **Meta description** (draft): "I'm Vedii (Bedantika Mondal), a CSE student in AI/ML. I build creative frontends and AI tools, like Aptly and Veyra. Built to think. Made to feel."
- [ ] **Project fields drafted from READMEs** (30 fields across Finora, Veyra, Aptly, Luma, Chroma Lab and Itera): confirm or correct.
- [ ] **Unknown project fields** (hidden in production until filled; from `content/work.ts`, 2026-12-28):
  - All five projects: `oneLine`, `category`, `role`, `status`, `demo` (optional loop).
  - `area`: Assay, Aptly, Veyra, Luma.
  - Results: Assay, Aptly, Veyra, Luma.
  - Limitations: Finora.
  - Optional Pengu one-liner.
- [ ] **Missing media:** demo loops for any project.
- [ ] **Drafts to confirm:** every "draft from README" field (Aptly, Veyra, Luma, Finora case studies; Chroma Lab and Itera summaries and stacks).
- [ ] **My Story facts** (from Vedii, marked to confirm).

## Domain and hosting
- [ ] **Custom domain**: when connected, change `site.url` in `content/site.ts`. Canonical, Open Graph, sitemap and robots.txt all follow it.
- [ ] **Vercel production branch**: the repo's main branch is `main`, but Vercel's production branch was still `master` on 2026-12-28. Set it to `main` before merging.

## Check by hand
- [ ] **LinkedIn link**: LinkedIn blocks automated checks (HTTP 999), so open it in a browser once.
- [ ] **Link previews**: after deploying, paste the URL into a chat app or a card validator and check that the Open Graph image shows.
- [ ] **Real phone**: preloader, nav, every link.

## Decisions still open
- [ ] Body font: keep Lora, or switch to Source Serif 4 (compare on `/type-specimen` in `npm run dev`).
- [ ] Keep or delete `/type-specimen` (left out of production builds; confirmed again 2026-12-10).
