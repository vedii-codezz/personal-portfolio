// Projects, in page order (Vedii, 2026-12-10: Aptly, Veyra, Luma, Nikot-e-Metro, Finora). Source of truth: docs/Content.md.
// Field: null = TODO: ask Vedii. draft: true = drafted from the repo README, to confirm with Vedii.

export type Field = { text: string; draft?: true } | null;

type Links = { github: string; live: string };

export type Project = Links & {
  slug: string;
  title: string;
  area: Field;
  tagline: Field;
  problem: Field;
  built: Field;
  /** Team projects must not claim the code. */
  builtLabel: "What I built" | "What the team built";
  contribution: Field;
  stack: Field;
  result: Field;
  /** Shown when a project is unfinished: what is planned, not built (from its README). */
  planned?: Field;
  /** Case-study panel (V2 Phase 02), from the README only. */
  decisions: Field;
  architecture: Field;
  limitations: Field;
  // Gallery card fields. null = TODO: ask Vedii (shows nothing in production); never invented.
  oneLine: Field;
  category: Field;
  role: Field;
  status: "shipped" | "prototype" | null;
  teamOrSolo: "team" | "solo" | null;
  /** Real screenshots of the public live page (1440×900 and 390×844 WebP); null = "Screenshot coming". Never a made-up interface. */
  cover: Cover | null;
  /** A real silent 6 to 10s demo loop (WebM or MP4) from Vedii; the cover is its poster. */
  demo: string | null;
};

type Cover = { desktop: string; mobile: string; alt: string; mobileAlt: string };

export type MinorProject = Links & { slug: string; title: string; summary: Field; stack: Field };

export const projects: Project[] = [
  {
    slug: "aptly",
    title: "Aptly",
    area: null,
    tagline: {
      text: "Explainable opportunity intelligence: not just whether you fit, but why.",
      draft: true,
    },
    github: "https://github.com/vedii-codezz/aptly",
    live: "https://aptly-chi.vercel.app/",
    problem: {
      text: "Job and internship tools give a single “match score” without showing the evidence behind it.",
      draft: true,
    },
    built: {
      text: "A system that compares a profile and resume with an opportunity’s requirements. Gemini interprets the text; a deterministic TypeScript engine decides eligibility and shows the evidence, gaps, strategy and ATS risks.",
      draft: true,
    },
    builtLabel: "What I built",
    contribution: { text: "Solo build (the README credits Bedantika Mondal).", draft: true },
    stack: {
      text: "Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Google Gemini API, Zod, Zustand, pdf-parse, Mammoth, Vercel.",
      draft: true,
    },
    result: null,
    decisions: {
      text: "Gemini only interprets messy language; a deterministic TypeScript engine decides eligibility, so mandatory rules give the same answer every time. Missing evidence stays UNKNOWN instead of becoming FAILED.",
      draft: true,
    },
    architecture: {
      text: "Unstructured input → Gemini → structured JSON → Zod validation → normalization → deterministic core → evidence and decision → explainable report. Opportunity links are validated, fetched, extracted, structured and reviewed before analysis, with private-address and redirect checks.",
      draft: true,
    },
    limitations: {
      text: "Dynamic or blocked job pages may need the description pasted in; universal website support is not claimed. It does not predict recruiter decisions or hiring chances.",
      draft: true,
    },
    oneLine: null,
    category: null,
    role: null,
    status: null,
    teamOrSolo: null,
    cover: {
      desktop: "/projects/aptly/cover.webp",
      mobile: "/projects/aptly/mobile.webp",
      alt: "Aptly’s live landing page on desktop: the headline “Can I actually apply?” with Start analysis and Try demo buttons, above eligibility, evidence and strategy notes.",
      mobileAlt: "Aptly’s landing page on a phone: the same headline and Start analysis button.",
    },
    demo: null,
  },
  {
    slug: "veyra",
    title: "Veyra",
    area: null,
    tagline: { text: "Budget analysis." },
    github: "https://github.com/vedii-codezz/budget-analysis-veyra",
    live: "https://budget-analysis-veyra.vercel.app/",
    problem: {
      text: "Raw transaction lists make it hard to see spending patterns, budget pressure and cash flow.",
      draft: true,
    },
    built: {
      text: "An interactive budget-analysis site that turns one ledger into a cash-flow view, category budgets, savings tracking, a health score and insights, told as a scroll-driven story.",
      draft: true,
    },
    builtLabel: "What I built",
    contribution: null,
    stack: {
      text: "Next.js (App Router, TypeScript), Tailwind CSS, Zustand, GSAP and ScrollTrigger, Framer Motion, Lenis.",
      draft: true,
    },
    result: null,
    decisions: {
      text: "The hero, the cash-flow river and the story all derive from one ledger in a pure finance module instead of separate illustrative totals. ₹3,840 of small charges were split out of bundled demo purchases, so the micro-purchase insight has real ledger rows while category totals and the ₹17,920 cash retained stay the same.",
      draft: true,
    },
    architecture: {
      text: "Decoupled calculation modules (cash retention, burn pace, category budgets, the VEYRA SCORE), Zustand state, browser-local transaction recording, and a GSAP ScrollTrigger story with Framer Motion and Lenis. Finance assertions run with node --test.",
      draft: true,
    },
    limitations: {
      text: "Runs on an August 2026 demo ledger; category caps and the retention target are demo settings, and entries you add are saved only in your browser.",
      draft: true,
    },
    oneLine: null,
    category: null,
    role: null,
    status: null,
    teamOrSolo: null,
    cover: {
      desktop: "/projects/veyra/cover.webp",
      mobile: "/projects/veyra/mobile.webp",
      alt: "Veyra’s live site on desktop: “Your money. In focus.” on a dark page, with ₹17,920 cash retained from the demo ledger and an Explore Trajectory button.",
      mobileAlt: "Veyra on a phone: the same headline and the ₹17,920 cash-retained figure.",
    },
    demo: null,
  },
  {
    slug: "luma",
    title: "Luma",
    area: null,
    tagline: { text: "A study workspace, in progress.", draft: true },
    github: "https://github.com/vedii-codezz/luma",
    live: "https://luma-rust-beta.vercel.app/",
    problem: {
      text: "Students need one place to keep study material and find the gaps in what they know.",
      draft: true,
    },
    // Shipped, per the README's "Current implementation".
    built: {
      text: "Email sign-up, login and password recovery with Supabase; subjects you can create, rename, describe and delete; private PDF upload, download and deletion. A public demo shows the tutor, quiz and progress screens with sample data only.",
      draft: true,
    },
    builtLabel: "What I built",
    // The README states these are not implemented; never present them as working.
    planned: {
      text: "AI tutoring with Gemini, RAG over notes, PDF text extraction, AI-generated quizzes and computed mastery.",
      draft: true,
    },
    contribution: null,
    stack: {
      text: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Supabase.",
      draft: true,
    },
    result: null,
    decisions: {
      text: "Live accounts never receive demo subjects or mastery scores; the sample workspace at /demo is kept separate. Uploaded PDFs are stored privately but not yet extracted or indexed.",
      draft: true,
    },
    architecture: {
      text: "Next.js App Router with Supabase SSR auth and a session proxy, per-request clients, four owner-scoped tables with row-level security and composite foreign keys, a private PDF bucket, and pgTAP ownership checks.",
      draft: true,
    },
    limitations: {
      text: "The README says live sign-in, row-level security and storage tests have not been run yet.",
      draft: true,
    },
    oneLine: null,
    category: null,
    role: null,
    status: null,
    teamOrSolo: null,
    cover: {
      desktop: "/projects/luma/cover.webp",
      mobile: "/projects/luma/mobile.webp",
      alt: "Luma’s public sample workspace on desktop, with demo data: a sidebar of subjects, “Your learning today”, a continue card and concepts that need review.",
      mobileAlt: "Luma’s sample workspace on a phone, with demo data: “Your learning today” and a continue card.",
    },
    demo: null,
  },
  {
    slug: "nikot-e-metro",
    title: "Nikot-e-Metro",
    area: null,
    tagline: null,
    github: "https://github.com/vedii-codezz/nikot-e-metro",
    live: "https://nikot-e-metro.vercel.app/",
    problem: null,
    built: null,
    builtLabel: "What I built",
    contribution: null,
    stack: null,
    result: null,
    decisions: null,
    architecture: null,
    limitations: null,
    oneLine: null,
    category: null,
    role: null,
    status: null,
    teamOrSolo: null,
    cover: null,
    demo: null,
  },
  {
    slug: "finora",
    title: "Finora",
    area: { text: "AI / multi-agent systems" },
    tagline: { text: "Team project, Build with Gemma buildathon, 2nd runner-up." },
    github: "https://github.com/Adhirajsingh2507/Error-404-Not-Found",
    live: "https://vibeforge-cyan.vercel.app/",
    problem: {
      text: "Finance apps show charts and leave the thinking to the user, and a single-prompt AI finance app can get the arithmetic wrong.",
      draft: true,
    },
    built: {
      text: "An AI “personal CFO”: a multi-agent system that answers money questions with deterministic calculations, a rule-based judge that checks every recommendation, and a visible trace of which agents ran.",
      draft: true,
    },
    builtLabel: "What the team built",
    contribution: {
      text: "The demo video and the pitch speech. I did not work on the engineering; the code is the team’s.",
    },
    stack: {
      text: "FastAPI, Python, multi-agent orchestrator, Groq-hosted LLM, three.js, Vercel serverless, GitHub Actions (team’s stack).",
      draft: true,
    },
    result: { text: "2nd runner-up, Build with Gemma buildathon." },
    decisions: {
      text: "Deterministic Python does all the money maths; the LLM only chooses tools and phrases the answer. A rule-based judge checks each recommendation against financial guardrails, an intent router lets simple lookups skip the model, and conversation memory rides in a signed token so the server stays stateless.",
      draft: true,
    },
    architecture: {
      text: "Intent router → orchestrator (plan, act, reflect) → seven deterministic specialist agents → rule-based judge → answer plus trace, which drives the Agent Theatre view. One Vercel Python function serves the API and the single-page app.",
      draft: true,
    },
    limitations: null,
    oneLine: null,
    category: null,
    role: null,
    status: null,
    teamOrSolo: "team", // Vedii: the code is the team's
    cover: {
      desktop: "/projects/finora/cover.webp",
      mobile: "/projects/finora/mobile.webp",
      alt: "Finora’s live demo on desktop: a 3D ring of coloured budget arcs on a dark page with the greeting “Good day, Robin.” for its sample user.",
      mobileAlt: "Finora on a phone: overview cards for net worth, portfolio, bills, the AI orchestrator and the Forge, with sample figures.",
    },
    demo: null,
  },
];

export const minorProjects: MinorProject[] = [
  {
    slug: "chroma-lab",
    title: "Chroma Lab",
    github: "https://github.com/vedii-codezz/chromalab",
    live: "https://chroma-lab-lovat.vercel.app/",
    summary: {
      text: "A colour lab: start from one colour, generate OKLCH tonal scales and harmonies, check contrast, and preview the palette in sample interfaces.",
      draft: true,
    },
    stack: { text: "Next.js, TypeScript, Tailwind CSS, GSAP, Zustand, Culori.", draft: true },
  },
  {
    slug: "itera",
    title: "Itera",
    github: "https://github.com/vedii-codezz/itera",
    live: "https://itera-algo-visualizer.vercel.app/",
    summary: {
      text: "An algorithm visualizer: step through sorting, search and Kadane’s algorithm with synced pseudocode and explanations, or race two sorts side by side.",
      draft: true,
    },
    stack: { text: "React, Vite, JavaScript, Tailwind CSS, Motion, SVG.", draft: true },
  },
];

export const funProject = {
  slug: "pengu",
  title: "Pengu",
  line: "A virtual pet that lives on a webpage.",
  github: "https://github.com/vedii-codezz/virtual-pet-pengu",
  live: "https://pengu-three-omega.vercel.app/",
};
