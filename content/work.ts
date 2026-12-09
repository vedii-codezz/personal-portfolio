// Projects, in page order. Source of truth: docs/Content.md.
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
  /** Shown when a project is unfinished: what is planned, not built. */
  status?: Field;
};

export type MinorProject = Links & { slug: string; title: string; summary: Field; stack: Field };

export const projects: Project[] = [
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
  },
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
    built: {
      text: "A study workspace with email sign-in (Supabase), subjects you can create and edit, and private PDF uploads. A public demo shows the planned tutor, quiz and progress screens with sample data.",
      draft: true,
    },
    builtLabel: "What I built",
    // The README states these are not implemented; never present them as working.
    status: {
      text: "AI tutoring, RAG over notes, PDF extraction, AI quizzes and mastery tracking are planned, not built yet.",
      draft: true,
    },
    contribution: null,
    stack: {
      text: "Next.js 16, React 19, TypeScript, Tailwind CSS 4, Framer Motion, Supabase.",
      draft: true,
    },
    result: null,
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
