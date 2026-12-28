# Content

All copy and data for the site. Code mirrors this file in `content/`. Anything not known is marked `TODO: ask Vedii`. Nothing here is invented.

## Voice
Warm, specific, short. Plain words. Avoid buzzwords such as "passionate developer" or "seamless experiences".

## Site meta
- **Hero heading:** Bedantika Mondal
- **Line under the heading:** Vedii · creative developer
- **Tagline:** Built to think. Made to feel.
- **Role:** CSE student specializing in AI/ML
- **Full name (metadata):** Bedantika Mondal. Page title: "Bedantika Mondal · creative developer".
- **Friendly name (everywhere else):** Vedii
- **Meta description (under 160 characters, draft, confirm):** I'm Vedii (Bedantika Mondal), a CSE student in AI/ML. I build creative frontends and AI tools, like Aptly and Veyra. Built to think. Made to feel. (146 characters)
- **Site URL:** https://bedantikamondal-personalportfolio.vercel.app (current Vercel URL; changes with a custom domain)
- **Favicon and Open Graph image:** the preloader lotus in Wineblossom on Ivory Bloom; the OG image adds "Bedantika Mondal" and "creative developer".
- **Location:** never shown: not in the copy, the metadata or structured data (Vedii, 2026-12-09).
- **Email:** bedantikamondal28@gmail.com
- **GitHub:** https://github.com/vedii-codezz
- **LinkedIn:** https://www.linkedin.com/in/bedantikamondal2007/

## Section order (one long scroll)
Hero → Selected Work → The Creative Lab (Chroma Lab, Itera, Pengu) → My Story → Tech Stack → Contact → Footer (V2 Phase 03).
No click-to-reveal, carousels or tabs: everything is readable by scrolling. The clicks are links and buttons, plus the case-study dialog (V2 Phase 02) and the Creative Lab's demo buttons (V2 Phase 03), which only play demos and never hide content.

## Header
- **Skip link:** Skip to content
- **Nav (anchor links):** Work (#work), Story (#story), Stack (#stack), Contact (#contact)
- **Scroll progress:** thin Petal Dust line at the very top (see `Motion.md`)

## Hero (V2 Phase 01, copy from Vedii's handbook, 2026-12-10)
In this order:
- **Label:** Creative developer · AI/ML (shown in caps)
- **Heading:** Bedantika Mondal (Bodoni Moda; Design.md)
- **Tagline:** Built to think. Made to feel.
- **Intro:** Creating intelligent systems and expressive digital experiences.
- **Actions:** Explore my work (solid primary, #work) · Get in touch (underlined text link, #contact).
- The old "Vedii · creative developer" line stays only in the Open Graph image; "CSE student specializing in AI/ML." is no longer shown.
- **Portrait:** `public/images/profile.jpg` (675×1200, 111 KB, resized from Vedii's 2304×4096 original; no crop, no filters, EXIF removed). Alt text: "Portrait of Bedantika Mondal". Shown in a 4:5 frame (no border since V2 Phase 01; a thin offset frame and a faint alpona halo behind it), radius md, `object-cover` focused on the face (`object-[50%_18%]`). The original lives in `images/originals/profile.jpg`, git-ignored and outside the build.
- No Resume button for now (see Resume).

## Selected Work
Five projects, in this order (Vedii, 2026-12-28): **1 Assay, 2 Aptly, 3 Veyra, 4 Luma, 5 Finora**. Since V2 Phase 02 they are shown as a **pinned gallery** on desktop and as stacked cards elsewhere (see `Design.md` and `Motion.md`).

**Gallery card (always visible):** chapter marker ("Project 01"), title, one-line outcome (`oneLine`, falling back to the tagline until Vedii fills it), category, role, "Team project" or "Solo project", a status chip (Shipped or Prototype), and two actions: **GitHub** and **Live**. Under that: **Problem, What I built (or What the team built), My contribution, Stack**, and **Results** only when there is a real result. Then the button **Read the case study**.

**Case study panel:** Problem, What I built, Planned, not built yet (Luma), My contribution, Technical decisions, Architecture, Results, Limitations, Stack, then the real desktop and mobile screenshots. A project with a `study` (Assay) shows that instead. Only facts from the project READMEs or Vedii's own fields. An unknown field shows nothing in production (no heading, no "TODO").

**Fields** (`content/work.ts`): `oneLine`, `category`, `role`, `status` (`"shipped"` or `"prototype"`), `teamOrSolo` (`"team"` or `"solo"`) and `demo` are `null` (TODO: ask Vedii), except `teamOrSolo`: `"solo"` for Assay, Aptly, Veyra and Luma (confirmed by Vedii, 2026-12-28) and `"team"` for Finora. V2 Phase 02 adds `decisions`, `architecture` and `limitations` (drafted from the READMEs, below), and `cover` became `{ desktop, mobile, alt, mobileAlt }` or `null`. Optional: `liveLabel` (the live link's text, default "Live") and `study` (case-study `sections` and captioned `shots`).

**Visuals (V2 Phase 02):** real screenshots of each project's public live page only (no logins), captured with Playwright on 2026-12-10 at 1440×900 (the 16:10 cover, also the poster for a future demo) and 390×844, saved as WebP in `public/projects/<slug>/` (`cover.webp`, `mobile.webp`, each under 120 KB, no metadata). A project without a usable capture shows an honest labelled placeholder: **"Screenshot coming"**. Never a made-up interface, never the old abstract `ProjectMark`. Exception (Vedii, 2026-12-28): Assay, whose app is not online (cover: its 3D still; case study: local app screenshots).
- Real captures: Aptly, Veyra, Luma, Finora.
- **Demo loop (optional):** `demo` takes a silent 6 to 10s WebM or MP4 that Vedii provides; it uses the cover as its poster and plays only while its project is active.

**Unknown fields:** shown as a dashed TODO in `npm run dev`, left out entirely in production.

Field status labels:
- `TODO: ask Vedii`: unknown.
- `draft from README, confirm`: drafted from the project's public README (2026-12-09). Needs Vedii's check before launch.
- No label: supplied by Vedii.

### 01. Assay
Facts from Vedii, checked against the Assay repo (README, docs) and the app on a database copy, 2026-12-28. The full case-study text and image captions are in `content/work.ts` (`study`), which replaces the standard dialog sections for this project.
- **Tagline:** Estimates what a company is worth, with sources for its figures.
- **Team or solo:** Solo (Vedii, 2026-12-28)
- **My contribution:** Product decisions, design direction and testing, built with Claude Code.
- **GitHub:** https://github.com/vedii-codezz/assay (public)
- **Live, labelled "Landing page":** https://assay-tan.vercel.app (the app itself is not online)
- **Images:** `public/projects/assay/`: card cover: the 3D scale; case study: the README's scale frame, Toast valuation and Block source panel, then the Excel summary (not in the README). Real SEC data, no sample data.
- **Toast figures:** $33.25, range $24.44 to $43.66, price $34.37 on 24 December 2026; five peers counted (Flywire, Block, Agilysys, Shift4, PAR). Left out: BILL (being bought, so its price follows the offer) and Marqeta (mainly card issuing technology; judged by hand to be the loosest business match before any share prices were entered, although the Peer Finder scored it highest of the seven). With Marqeta: $30.88, range $24.01 to $40.47. One test, not proof of accuracy. Figures, reasons and images follow the Assay README on main (PR #24, merged).
- **Peer Finder figures:** 63.9% against 29.8% (industry codes), 17 companies, full 10-K, 6 below 50%; counts only banker-chosen peers that file 10-Ks.

### 02. Aptly
- **Area:** TODO: ask Vedii
- **Tagline:** Explainable opportunity intelligence: not just whether you fit, but why. (draft from README, confirm)
- **GitHub:** https://github.com/vedii-codezz/aptly
- **Live:** https://aptly-chi.vercel.app/
- **Problem:** Job and internship tools give a single "match score" without showing the evidence behind it. (draft from README, confirm)
- **What I built:** A system that compares a profile and resume with an opportunity's requirements. Gemini interprets the text, and a deterministic TypeScript engine decides eligibility and shows the evidence, gaps, strategy and ATS risks. (draft from README, confirm)
- **My contribution:** Solo build. (Vedii, 2026-12-28)
- **Stack:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Google Gemini API, Zod, Zustand, pdf-parse, Mammoth, Vercel. (draft from README, confirm)
- **Result:** TODO: ask Vedii
- **Technical decisions:** Gemini only interprets messy language; a deterministic TypeScript engine decides eligibility, so mandatory rules give the same answer every time. Missing evidence stays UNKNOWN instead of becoming FAILED. (draft from README, confirm)
- **Architecture:** Unstructured input → Gemini → structured JSON → Zod validation → normalization → deterministic core → evidence and decision → explainable report. Opportunity links are validated, fetched, extracted, structured and reviewed before analysis, with private-address and redirect checks. (draft from README, confirm)
- **Limitations:** Dynamic or blocked job pages may need the description pasted in; universal website support is not claimed. It does not predict recruiter decisions or hiring chances. (draft from README, confirm)

### 03. Veyra
- **Area:** TODO: ask Vedii
- **Tagline:** Budget analysis.
- **GitHub:** https://github.com/vedii-codezz/budget-analysis-veyra
- **Live:** https://budget-analysis-veyra.vercel.app/
- **Problem:** Raw transaction lists make it hard to see spending patterns, budget pressure and cash flow. (draft from README, confirm)
- **What I built:** An interactive budget-analysis site that turns one ledger into a cash-flow view, category budgets, savings tracking, a health score and insights, told as a scroll-driven story. (draft from README, confirm)
- **My contribution:** Solo build. (Vedii, 2026-12-28)
- **Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Zustand, GSAP and ScrollTrigger, Framer Motion, Lenis. (draft from README, confirm)
- **Result:** TODO: ask Vedii
- **Technical decisions:** The hero, the cash-flow river and the story all derive from one ledger in a pure finance module instead of separate illustrative totals. ₹3,840 of small charges were split out of bundled demo purchases, so the micro-purchase insight has real ledger rows while category totals and the ₹17,920 cash retained stay the same. (draft from README, confirm)
- **Architecture:** Decoupled calculation modules (cash retention, burn pace, category budgets, the VEYRA SCORE), Zustand state, browser-local transaction recording, and a GSAP ScrollTrigger story with Framer Motion and Lenis. Finance assertions run with `node --test`. (draft from README, confirm)
- **Limitations:** Runs on an August 2026 demo ledger; category caps and the retention target are demo settings, and entries you add are saved only in your browser. (draft from README, confirm)

### 04. Luma
- **Area:** TODO: ask Vedii
- **Tagline:** A study workspace, in progress. (draft from README, confirm)
- **GitHub:** https://github.com/vedii-codezz/luma
- **Live:** https://luma-rust-beta.vercel.app/
- **Problem:** Students need one place to keep study material and find the gaps in what they know. (draft from repo description, confirm)
- **What I built (shipped, per the README's "Current implementation"):** Email sign-up, login and password recovery with Supabase; subjects you can create, rename, describe and delete; private PDF upload, download and deletion. A public demo shows the tutor, quiz and progress screens with sample data only. (draft from README, confirm)
- **Planned, not built (shown in its own "Planned, not built yet" box; README):** AI tutoring with Gemini, RAG over notes, PDF text extraction, AI-generated quizzes and computed mastery. Never describe these as working.
- **Technical decisions:** Live accounts never receive demo subjects or mastery scores; the sample workspace at /demo is kept separate. Uploaded PDFs are stored privately but not yet extracted or indexed. (draft from README, confirm)
- **Architecture:** Next.js App Router with Supabase SSR auth and a session proxy, per-request clients, four owner-scoped tables with row-level security and composite foreign keys, a private PDF bucket, and pgTAP ownership checks. (draft from README, confirm)
- **Limitations:** The README says live sign-in, row-level security and storage tests have not been run yet. (draft from README, confirm)
- **My contribution:** Solo build. (Vedii, 2026-12-28)
- **Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Supabase. (draft from README, confirm)
- **Result:** TODO: ask Vedii

### 05. Finora
- **Area:** AI / multi-agent systems
- **Tagline:** Team project, Build with Gemma buildathon, 2nd runner-up.
- **GitHub:** https://github.com/Adhirajsingh2507/Error-404-Not-Found (a teammate's repository)
- **Live:** https://vibeforge-cyan.vercel.app/
- **Problem:** Finance apps show charts and leave the thinking to the user, and a single-prompt AI finance app can get the arithmetic wrong. (draft from README, confirm)
- **What the team built:** An AI "personal CFO": a multi-agent system that answers money questions with deterministic calculations, a rule-based judge that checks every recommendation, and a visible trace of which agents ran. (draft from README, confirm)
- **My contribution:** The demo video and the pitch speech. I did not work on the engineering; the code is the team's.
- **Stack (team's):** FastAPI, Python, a multi-agent orchestrator, Groq-hosted LLM, three.js, Vercel serverless, GitHub Actions CI/CD. (draft from README, confirm)
- **Result:** 2nd runner-up, Build with Gemma buildathon.
- **Technical decisions (the team's):** Deterministic Python does all the money maths; the LLM only chooses tools and phrases the answer. A rule-based judge checks each recommendation against financial guardrails, an intent router lets simple lookups skip the model, and conversation memory rides in a signed token so the server stays stateless. (draft from README, confirm)
- **Architecture (the team's):** Intent router → orchestrator (plan, act, reflect) → seven deterministic specialist agents → rule-based judge → answer plus trace, which drives the Agent Theatre view. One Vercel Python function serves the API and the single-page app. (draft from README, confirm)
- Copy rule: never say "I built Finora". Use "the team built", and keep the contribution line explicit.

## The Creative Lab (V2 Phase 03; replaces "Minor Project Works" and "Fun: Pengu")
- **Heading:** The Creative Lab
- Three cards, each with a real visual miniature, the project's title, its summary, and GitHub and Live links that are always visible.
- UI labels (written by Claude for the controls, not claims): "Generate palette", "Pause", "Play", "Replay", "Meet Pengu", "Running from its live site.", and the screen-reader status texts "Sorting", "Paused", "Sorted".

### Chroma Lab
- **GitHub:** https://github.com/vedii-codezz/chromalab
- **Live:** https://chroma-lab-lovat.vercel.app/
- **Summary:** A colour lab: start from one colour, generate OKLCH tonal scales and harmonies, check contrast, and preview the palette in sample interfaces. (draft from README, confirm)
- **Stack:** Next.js, TypeScript, Tailwind CSS, GSAP, Zustand, Culori. (draft from README, confirm)
- **Miniature:** a strip of five swatches and the button "Generate palette". The swatches are demo content: random OKLCH palettes, not site colours.

### Itera
- **GitHub:** https://github.com/vedii-codezz/itera
- **Live:** https://itera-algo-visualizer.vercel.app/
- **Summary:** An algorithm visualizer: step through sorting, search and Kadane's algorithm with synced pseudocode and explanations, or race two sorts side by side. (draft from README, confirm)
- **Stack:** React, Vite, JavaScript, Tailwind CSS, Motion, SVG. (draft from README, confirm)
- **Miniature:** eight bars sorted by a bubble sort (our own small example, not Itera's code), labelled "Sorting example (bubble sort)", with Pause and Replay.

### Pengu
- **Line:** A virtual pet that lives on a webpage.
- **More copy:** TODO: ask Vedii (optional one-liner)
- **GitHub:** https://github.com/vedii-codezz/virtual-pet-pengu
- **Live:** https://pengu-three-omega.vercel.app/
- **Miniature:** a real screenshot of the live page as a static poster (`public/projects/pengu/poster.webp`, 480×300, 1.6 KB, captured 2026-12-10, no metadata; alt "Pengu, a small blocky penguin, standing on its dark page"). "Meet Pengu" loads the real pet from its live URL in a sandboxed iframe (the site allows framing; checked 2026-12-10: no X-Frame-Options or frame-ancestors).

## My Story
A scroll timeline in our own style (V2 Phase 03): a sticky year column on desktop, a golden vine with a bud per chapter beside the chapters; one column on mobile with each chapter's year above it. No chapter cards, no "Continued" control, no clicks needed. Chapters run forward in time so the vine grows. There is no separate Certificates section: certificates are plain links inside their chapter.

- **Label:** My Story
- **Heading:** The journey so far.
- **Counter:** "01 / 03" while scrolling (desktop, motion allowed); otherwise each chapter shows its own year and there is no counter.
- **V2 Phase 03:** every fact, date, score, claim, certificate and link below is unchanged.

All chapter facts were supplied by Vedii (2026-12-09) and carry a dev-only "from Vedii, confirm" tag. Nothing else is claimed.

### 01. Education
- **Year (big numeral):** 2025 · **Date range:** Aug 2025 – Aug 2029
- **Title:** Education
- **Subtitle:** Techno India University · B.Tech CSE (AI/ML)
- **Bullets:** CGPA 9.1 · SGPA 9.16 in semester 1, 9.04 in semester 2
- **Links:** none

### 02. Build with Gemma buildathon
- **Year:** 2026 · **Date range:** July 24–25, 2026
- **Title:** Build with Gemma buildathon
- **Subtitle:** GDG TIU · Team The Orchestrators
- **Bullets:** "Multi-Agent Personal CFO" (Finora), 2nd runner-up · My role: the demo video and the pitch speech
- **Links:** Kaggle winners page https://www.kaggle.com/competitions/gemma-ai-buildathon/hackathon-winners · Team writeup https://www.kaggle.com/competitions/gemma-ai-buildathon/writeups/multi-agent-personal-cfo · "View certificate" → `/certificates/buildathon-certificate.png` (new tab, `rel="noopener"`)

### 03. Hackrit
- **Year:** 2026 · **Date range:** Sept 10–11, 2026
- **Title:** Hackrit
- **Subtitle:** GDG TIU
- **Bullets:** A 24-hour on-campus hackathon organised by GDG TIU · Participated
- **Links:** "View certificate" → `/certificates/hackrit-certificate.png` (new tab, `rel="noopener"`)

## Tech Stack
- **Heading:** Tools I reach for.

Exactly 19 items in 4 editorial cards (V2 Phase 03), all visible at once (no flipping, no hover-to-reveal, no percentages or skill levels). Each card has its own Alpona-inspired line icon.
- **Languages (6):** Python, JavaScript, HTML5, CSS3, C, Java
- **Creative development (3):** GSAP, Framer Motion, Spline
- **AI/ML and backend (5):** Generative AI, Gemini API, Multi-Agent Systems, NumPy, FastAPI
- **Tools and deployment (5):** Git, GitHub, VS Code, Vercel, Kaggle

**"Used in:"** under each card lists the projects (selected and Creative Lab) whose `stack` field in `content/work.ts` names one of the card's items as a whole word (case-insensitive; "Gemini API" matches "Google Gemini API", "Java" doesn't match "JavaScript", "Git" doesn't match "GitHub"). Computed at build, nothing guessed; a card with no match shows no line. Today: Languages → Assay, Finora, Itera; Creative development → Assay, Aptly, Veyra, Luma, Chroma Lab; AI/ML and backend → Assay, Aptly, Finora; Tools and deployment → Aptly, Finora. ("Motion" in Itera's stack is not counted as "Framer Motion", and Finora's "multi-agent orchestrator" is not counted as "Multi-Agent Systems": not the same words.)

These are Vedii's skills. They don't change this site's own stack (no GSAP here).

## Resume
- None for now: Vedii is rebuilding it (2026-12-09). No Resume button or resume link anywhere, and no `#` placeholder. Add it back when the new PDF arrives.

## Contact
- **Heading:** Have something in mind? Let's make it real.
- **Email (large serif mailto link):** bedantikamondal28@gmail.com
- **Copy button (V2 Phase 03):** "Copy email"; after a copy it reads "Copied" for 2s (announced in an `aria-live` region). If the clipboard is unavailable, it reads "Copy failed" and the mailto link still works.
- **Then (large text links):** GitHub https://github.com/vedii-codezz · LinkedIn https://www.linkedin.com/in/bedantikamondal2007/
- Hover: accent underline. A lotus that blooms once on first entry. No contact form.

## Footer
- A thin alpona line above it, echoing the preloader lotus.
- Lotus mark, "© {year} Bedantika Mondal" (year computed at build or revalidation), social links (Email, GitHub, LinkedIn), and a "Back to top" link with an up arrow (to `#main`, so focus moves back to the page start).

## Link-preview metadata (invisible; nothing visible on the page)
- **Page title:** Bedantika Mondal · creative developer
- **Description (draft, confirm):** the meta description above.
- These go into `<title>`, the meta description, and the Open Graph / Twitter tags. The preview image shows the lotus, "Bedantika Mondal", "Vedii · creative developer" and the tagline.
- No structured data (JSON-LD), no visible "last updated" text, no badges.

## Accessibility and SEO copy
- **Skip link:** Skip to content
- **Loading page prompt (visible, a button):** Scroll To Load More (from Vedii, 2026-12-09)
- **Loading page skip:** Skip (jumps to the end of the hero reveal)
- **Theme toggle (aria-label, not visible):** "Dark theme" (pressed when dark). Labels written by Claude for accessibility; Vedii to confirm.
- (The old "Loading" screen-reader label is gone: the prompt and Skip are the overlay's only accessible content.)
- **Alt text rule:** every image gets alt text from this file. Project screenshots have descriptive alt text; a missing one is a labelled placeholder.
