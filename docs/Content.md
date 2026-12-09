# Content

All copy and data for the site. Code mirrors this file in `content/`. Anything not known is marked `TODO: ask Vedii`. Nothing here is invented.

## Site meta
- **Hero heading:** Bedantika Mondal
- **Line under the heading:** Vedii · creative developer
- **Full name (metadata):** Bedantika Mondal. Page title: "Bedantika Mondal · creative developer".
- **Friendly name (everywhere else: nav, footer, copy):** Vedii
- **Positioning line (hero, one sentence):** TODO: ask Vedii. Placeholder: "One sentence on what you build and who it is for goes here."
- **Meta description (under 160 characters):** TODO: ask Vedii
- **Location:** TODO: ask Vedii
- **Email:** TODO: ask Vedii
- **GitHub:** https://github.com/vedii-codezz (draft from the Aptly README, confirm)
- **LinkedIn:** https://www.linkedin.com/in/bedantikamondal2007/ (draft from the Aptly README, confirm)

## Header
- **Skip link:** Skip to content
- **Nav (anchor links):** Work (#work), Story (#story), Certificates (#certificates), Contact (#contact)
- **Scroll progress:** thin Petal Dust line at the very top (see `Motion.md`)

## Hero
- **Heading:** Bedantika Mondal (Cormorant Garamond 600, `text-hero`)
- **Line under it:** Vedii · creative developer
- **Positioning line:** see Site meta. Placeholders carry a dashed "TODO: ask Vedii" tag in `npm run dev` only; production shows the placeholder text alone.
- **Portrait:** `public/images/profile.jpg` (675×1200, 111 KB, resized from Vedii's 2304×4096 original; no crop, no filters, EXIF removed). Alt text: "Portrait of Bedantika Mondal". Shown in a 4:5 Chalk-bordered frame, radius md, `object-cover` focused on the face (`object-[50%_18%]`). The original lives in `images/originals/profile.jpg`, git-ignored and outside the build.
- **Buttons:** View work (primary, #work) · Resume (secondary, link TODO: ask Vedii, currently "#") · Contact (secondary, #contact)

## Selected Work
Five projects, in this order. Each is its own tall scroll chapter (see `Motion.md`). Each uses the same five fields: **Problem, What I built, My contribution, Stack, Result**, plus a screenshot placeholder and two buttons: **GitHub** and **Live**.

Field status labels:
- `TODO: ask Vedii`: unknown.
- `draft from README, confirm`: drafted from the project's public README on 2026-12-09. Needs Vedii's check before launch.
- No label: supplied by Vedii.

### 01. Pengu
- **Tagline:** A virtual pet that lives on a webpage.
- **GitHub:** https://github.com/vedii-codezz/virtual-pet-pengu
- **Live:** https://pengu-three-omega.vercel.app/
- **Problem:** TODO: ask Vedii
- **What I built:** TODO: ask Vedii
- **My contribution:** TODO: ask Vedii
- **Stack:** TODO: ask Vedii
- **Result:** TODO: ask Vedii
- **Screenshot:** [placeholder: Pengu screenshot]
- Note: the repo has no README, so nothing was drafted.

### 02. Finora
- **Tagline:** Team project, Build with Gemma buildathon, 2nd runner-up.
- **GitHub:** https://github.com/Adhirajsingh2507/Error-404-Not-Found (a teammate's repository)
- **Live:** https://vibeforge-cyan.vercel.app/
- **Problem:** Finance apps show charts and leave the thinking to the user, and a single-prompt AI finance app can get the arithmetic wrong. (draft from README, confirm)
- **What the team built:** An AI "personal CFO": a multi-agent system that answers money questions with deterministic calculations, a rule-based judge that checks every recommendation, and a visible trace of which agents ran. (draft from README, confirm)
- **My contribution:** The demo video and the pitch speech. I did not work on the engineering, and the code is the team's.
- **Stack (team's):** FastAPI, Python, a multi-agent orchestrator, Groq-hosted LLM, three.js, Vercel serverless, GitHub Actions CI/CD. (draft from README, confirm)
- **Result:** 2nd runner-up, Build with Gemma buildathon.
- **Screenshot:** [placeholder: Finora screenshot]
- Copy rule: never say "I built Finora". Use "our team built", and keep the contribution line explicit.

### 03. Veyra
- **Tagline:** Budget analysis.
- **GitHub:** https://github.com/vedii-codezz/budget-analysis-veyra
- **Live:** https://budget-analysis-veyra.vercel.app/
- **Problem:** Raw transaction lists make it hard to see spending patterns, budget pressure and cash flow. (draft from README, confirm)
- **What I built:** An interactive budget-analysis site that turns one ledger into a cash-flow view, category budgets, savings tracking, a health score and insights, told as a scroll-driven story. (draft from README, confirm)
- **My contribution:** TODO: ask Vedii (solo or team?)
- **Stack:** Next.js (App Router, TypeScript), Tailwind CSS, Zustand, GSAP and ScrollTrigger, Framer Motion, Lenis. (draft from README, confirm)
- **Result:** TODO: ask Vedii
- **Screenshot:** [placeholder: Veyra screenshot]

### 04. Nikot-e-Metro
- **Tagline:** TODO: ask Vedii
- **GitHub:** https://github.com/vedii-codezz/nikot-e-metro
- **Live:** https://nikot-e-metro.vercel.app/
- **Problem:** TODO: ask Vedii
- **What I built:** TODO: ask Vedii
- **My contribution:** TODO: ask Vedii
- **Stack:** TODO: ask Vedii
- **Result:** TODO: ask Vedii
- **Screenshot:** [placeholder: Nikot-e-Metro screenshot]
- Note: the repo has no README, so nothing was drafted.

### 05. Aptly
- **Tagline:** Explainable opportunity intelligence: not just whether you fit, but why. (draft from README, confirm)
- **GitHub:** https://github.com/vedii-codezz/aptly
- **Live:** https://aptly-chi.vercel.app/
- **Problem:** Job and internship tools give a single "match score" without showing the evidence behind it. (draft from README, confirm)
- **What I built:** A system that compares a profile and resume with an opportunity's requirements. Gemini interprets the text, and a deterministic TypeScript engine decides eligibility and shows the evidence, gaps, strategy and ATS risks. (draft from README, confirm)
- **My contribution:** Solo build; the README credits Bedantika Mondal. (draft from README, confirm)
- **Stack:** Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Google Gemini API, Zod, Zustand, pdf-parse, Mammoth, Vercel. (draft from README, confirm)
- **Result:** TODO: ask Vedii
- **Screenshot:** [placeholder: Aptly screenshot]

Luma is removed (replaced by Pengu).

## My Story
One continuous vine, three chapters, one lotus per chapter. Chapters in this order only.

### Chapter 1: Education
- **Heading:** TODO: ask Vedii
- **Body:** TODO: ask Vedii
- **Lotus label:** TODO: ask Vedii

### Chapter 2: Build with Gemma buildathon
- **Heading:** TODO: ask Vedii
- **Body:** TODO: ask Vedii
- **Lotus label:** TODO: ask Vedii

### Chapter 3: Hackrit
- **Heading:** TODO: ask Vedii
- **Body:** TODO: ask Vedii
- **Lotus label:** TODO: ask Vedii

## Certificates
- [placeholder: certificate 1, title, issuer, date, link]
- [placeholder: certificate 2]
- [placeholder: certificate 3]
- TODO: ask Vedii (full list and whether to show issuer logos)

## Resume
- **Link:** [placeholder: resume PDF path, `public/files/resume.pdf`]
- **Label:** Download resume (PDF)

## Contact
- **Heading:** TODO: ask Vedii
- **Line:** TODO: ask Vedii
- **Email:** TODO: ask Vedii
- **Links:** GitHub, LinkedIn (see Site meta), resume

## Footer
- **Line:** TODO: ask Vedii
- **Year:** generated at build time

## Accessibility and SEO copy
- **Skip link:** Skip to content
- **Preloader label (screen reader):** Loading
- **Preloader skip:** Skip
- **Alt text rule:** every image gets alt text from this file. Screenshots: TODO: ask Vedii for alt text per screenshot.
