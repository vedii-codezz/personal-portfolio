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
Hero → Selected Work → Minor Project Works → Fun (Pengu) → My Story → Tech Stack → Contact → Footer.
No click-to-reveal, carousels, tabs, flip cards or modals: everything is readable by scrolling. The only clicks are links and buttons.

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
Five projects, in this order (Vedii, 2026-12-10): **1 Aptly, 2 Veyra, 3 Luma, 4 Nikot-e-Metro, 5 Finora**. Each is its own tall scroll chapter (see `Motion.md`). Fields: **Area, Problem, What I built (or What the team built), My contribution, Stack, Result**, plus a visual and two buttons: **GitHub** and **Live**.

**Fields added in V2 Phase 01** (in `content/work.ts`, not shown yet; for the Phase 02 gallery): `oneLine`, `category`, `role`, `status` (`"shipped"` or `"prototype"`), `teamOrSolo` (`"team"` or `"solo"`), `cover`, `demo`. All `null` (TODO: ask Vedii) except Finora `teamOrSolo: "team"`, which Vedii already stated (the code is the team's). Luma's planned features moved from the old `status` text field to `planned`.

**Visuals:** no fake product screenshots. Each chapter shows an abstract original alpona-style mark (`ProjectMark`, a different petal count per project) in a Honey Oatmilk frame, decorative, with screen-reader text "Abstract illustration, not a screenshot".

**Unknown fields:** shown as a dashed TODO in `npm run dev`, left out entirely in production.

Field status labels:
- `TODO: ask Vedii`: unknown.
- `draft from README, confirm`: drafted from the project's public README (2026-12-09). Needs Vedii's check before launch.
- No label: supplied by Vedii.

### 01. Aptly
- **Area:** TODO: ask Vedii
- **Tagline:** Explainable opportunity intelligence: not just whether you fit, but why. (draft from README, confirm)
- **GitHub:** https://github.com/vedii-codezz/aptly
- **Live:** https://aptly-chi.vercel.app/
- **Problem:** Job and internship tools give a single "match score" without showing the evidence behind it. (draft from README, confirm)
- **What I built:** A system that compares a profile and resume with an opportunity's requirements. Gemini interprets the text, and a deterministic TypeScript engine decides eligibility and shows the evidence, gaps, strategy and ATS risks. (draft from README, confirm)
- **My contribution:** Solo build; the README credits Bedantika Mondal. (draft from README, confirm)
- **Stack:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Google Gemini API, Zod, Zustand, pdf-parse, Mammoth, Vercel. (draft from README, confirm)
- **Result:** TODO: ask Vedii

### 02. Veyra
- **Area:** TODO: ask Vedii
- **Tagline:** Budget analysis.
- **GitHub:** https://github.com/vedii-codezz/budget-analysis-veyra
- **Live:** https://budget-analysis-veyra.vercel.app/
- **Problem:** Raw transaction lists make it hard to see spending patterns, budget pressure and cash flow. (draft from README, confirm)
- **What I built:** An interactive budget-analysis site that turns one ledger into a cash-flow view, category budgets, savings tracking, a health score and insights, told as a scroll-driven story. (draft from README, confirm)
- **My contribution:** TODO: ask Vedii (solo or team?)
- **Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Zustand, GSAP and ScrollTrigger, Framer Motion, Lenis. (draft from README, confirm)
- **Result:** TODO: ask Vedii

### 03. Luma
- **Area:** TODO: ask Vedii
- **Tagline:** A study workspace, in progress. (draft from README, confirm)
- **GitHub:** https://github.com/vedii-codezz/luma
- **Live:** https://luma-rust-beta.vercel.app/
- **Problem:** Students need one place to keep study material and find the gaps in what they know. (draft from repo description, confirm)
- **What I built (shipped, per the README's "Current implementation"):** Email sign-up, login and password recovery with Supabase; subjects you can create, rename, describe and delete; private PDF upload, download and deletion. A public demo shows the tutor, quiz and progress screens with sample data only. (draft from README, confirm)
- **Planned, not built (shown in its own "Planned, not built yet" box; README):** AI tutoring with Gemini, RAG over notes, PDF text extraction, AI-generated quizzes and computed mastery. The README also says live sign-in, database security and storage tests have not been run yet. Never describe these as working.
- **My contribution:** TODO: ask Vedii
- **Stack:** Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Supabase. (draft from README, confirm)
- **Result:** TODO: ask Vedii

### 04. Nikot-e-Metro
- **Area / tagline:** TODO: ask Vedii
- **GitHub:** https://github.com/vedii-codezz/nikot-e-metro
- **Live:** https://nikot-e-metro.vercel.app/
- **Problem, What I built, My contribution, Stack, Result:** TODO: ask Vedii (the repo has no README, so nothing was drafted)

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
- Copy rule: never say "I built Finora". Use "the team built", and keep the contribution line explicit.

## Minor Project Works
A quieter section after Selected Work: two compact entries (title, one-line summary, stack, GitHub and Live links). No sticky chapters.

### Chroma Lab
- **GitHub:** https://github.com/vedii-codezz/chromalab
- **Live:** https://chroma-lab-lovat.vercel.app/
- **Summary:** A colour lab: start from one colour, generate OKLCH tonal scales and harmonies, check contrast, and preview the palette in sample interfaces. (draft from README, confirm)
- **Stack:** Next.js, TypeScript, Tailwind CSS, GSAP, Zustand, Culori. (draft from README, confirm)

### Itera
- **GitHub:** https://github.com/vedii-codezz/itera
- **Live:** https://itera-algo-visualizer.vercel.app/
- **Summary:** An algorithm visualizer: step through sorting, search and Kadane's algorithm with synced pseudocode and explanations, or race two sorts side by side. (draft from README, confirm)
- **Stack:** React, Vite, JavaScript, Tailwind CSS, Motion, SVG. (draft from README, confirm)

## Fun: Pengu
A short, playful section with a link. Not a rebuild of the pet on this site.
- **Line:** A virtual pet that lives on a webpage.
- **More copy:** TODO: ask Vedii (optional one-liner)
- **GitHub:** https://github.com/vedii-codezz/virtual-pet-pengu
- **Live:** https://pengu-three-omega.vercel.app/
- **Visual:** small original line drawing of a penguin (`PenguMark`); no screenshot.
- **Label above the title:** Fun project. **Buttons:** Live (primary), GitHub (secondary).

## My Story
A scroll timeline in our own style: sticky left column (desktop) or sticky band (mobile), a vine spine with chapters beside it. No chapter cards, no "Continued" control, no clicks needed. Chapters run forward in time so the vine grows. There is no separate Certificates section: certificates are plain links inside their chapter.

- **Label:** My Story
- **Heading:** The journey so far.
- **Counter:** "01 / 03" while scrolling; "3 chapters" without JS or with reduced motion.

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

Exactly 19 items in 4 labelled groups, all visible at once (no flipping, no hover-to-reveal). Each group has its own small alpona motif (one family: same ring and centre dot, a different petal pattern).
- **Languages (6):** Python, JavaScript, HTML5, CSS3, C, Java
- **Frontend and creative (3):** GSAP, Framer Motion, Spline
- **AI/ML and backend (5):** Generative AI, Gemini API, Multi-Agent Systems, NumPy, FastAPI
- **Tools, data and deployment (5):** Git, GitHub, VS Code, Vercel, Kaggle

These are Vedii's skills. They don't change this site's own stack (no GSAP here).

## Resume
- None for now: Vedii is rebuilding it (2026-12-09). No Resume button or resume link anywhere, and no `#` placeholder. Add it back when the new PDF arrives.

## Contact
- **Heading:** Have something in mind? Let's make it real.
- **Email (large serif mailto link):** bedantikamondal28@gmail.com
- **Then (large text links):** GitHub https://github.com/vedii-codezz · LinkedIn https://www.linkedin.com/in/bedantikamondal2007/
- Hover: Amaranth underline. One small lotus line drawing. No contact form.

## Footer
- A thin alpona line above it, echoing the preloader lotus.
- Lotus mark, "© {year} Bedantika Mondal" (year computed at build or revalidation), social links (Email, GitHub, LinkedIn), "Back to top".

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
- **Alt text rule:** every image gets alt text from this file. Project visuals are decorative illustrations (`alt=""`) or labelled placeholders.
