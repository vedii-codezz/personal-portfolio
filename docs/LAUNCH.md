# Launch checklist

What still needs Vedii before the site is ready to share. Last checked 2026-12-09.

## Files to supply
- [ ] **Resume** (later; Vedii is rebuilding it): no button or link on the site until then.
- [ ] **Certificates: approve publishing.** They're in `public/certificates/` (metadata stripped) and linked from My Story chapters 2 and 3. Committed locally but **not pushed** until Vedii decides. Visible on them: full name, university and GDG logos with "West Bengal" under the university logo, organiser and dean titles, and handwritten signatures (Krish Goenka on both, the dean's on Hackrit). No ID numbers, QR codes, email or phone.

## Copy to confirm or fill (details in `docs/Content.md`)
- [ ] **Meta description** (draft): "I'm Vedii (Bedantika Mondal), a CSE student in AI/ML. I build creative frontends and AI tools, like Aptly and Veyra. Built to think. Made to feel."
- [ ] **Project fields drafted from READMEs** (22 fields across Finora, Veyra, Aptly, Luma, Chroma Lab and Itera): confirm or correct.
- [ ] **Unknown project fields** (hidden in production until filled):
  - Nikot-e-Metro: everything except the links.
  - Area for Veyra, Aptly and Luma.
  - Contribution for Veyra and Luma.
  - Results for Veyra, Aptly, Nikot-e-Metro and Luma.
  - Optional Pengu one-liner.
- [ ] **My Story facts** (from Vedii, marked to confirm).

## Domain and hosting
- [ ] **Custom domain**: when connected, change `site.url` in `content/site.ts`. Canonical, Open Graph, sitemap and robots.txt all follow it.
- [ ] **Vercel production branch**: the repo uses `master`. Check that Vercel treats `master` as production.

## Check by hand
- [ ] **LinkedIn link**: LinkedIn blocks automated checks (HTTP 999), so open it in a browser once.
- [ ] **Link previews**: after deploying, paste the URL into a chat app or a card validator and check that the Open Graph image shows.
- [ ] **Real phone**: preloader, nav, every link.

## Decisions still open
- [ ] Body font: keep Lora, or switch to Source Serif 4 (compare on `/type-specimen` in `npm run dev`).
- [ ] Keep or delete `/type-specimen` (it is already left out of production builds).
