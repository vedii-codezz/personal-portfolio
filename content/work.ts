// Selected Work, in page order. Source of truth: docs/Content.md.
// Field: null = TODO: ask Vedii. draft: true = drafted from the repo README, to confirm with Vedii.

export type Field = { text: string; draft?: true } | null;

export type Project = {
  slug: string;
  title: string;
  tagline: Field;
  github: string;
  live: string;
  problem: Field;
  built: Field;
  contribution: Field;
  stack: Field;
  result: Field;
  /** Label for the "built" field; team projects must not claim the code. */
  builtLabel: "What I built" | "What the team built";
};

export const projects: Project[] = [
  {
    slug: "pengu",
    title: "Pengu",
    tagline: { text: "A virtual pet that lives on a webpage." },
    github: "https://github.com/vedii-codezz/virtual-pet-pengu",
    live: "https://pengu-three-omega.vercel.app/",
    problem: null,
    built: null,
    contribution: null,
    stack: null,
    result: null,
    builtLabel: "What I built",
  },
  {
    slug: "finora",
    title: "Finora",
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
    contribution: {
      text: "The demo video and the pitch speech. I did not work on the engineering; the code is the team’s.",
    },
    stack: {
      text: "FastAPI, Python, multi-agent orchestrator, Groq-hosted LLM, three.js, Vercel serverless, GitHub Actions (team’s stack).",
      draft: true,
    },
    result: { text: "2nd runner-up, Build with Gemma buildathon." },
    builtLabel: "What the team built",
  },
  {
    slug: "veyra",
    title: "Veyra",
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
    contribution: null,
    stack: {
      text: "Next.js (App Router, TypeScript), Tailwind CSS, Zustand, GSAP and ScrollTrigger, Framer Motion, Lenis.",
      draft: true,
    },
    result: null,
    builtLabel: "What I built",
  },
  {
    slug: "nikot-e-metro",
    title: "Nikot-e-Metro",
    tagline: null,
    github: "https://github.com/vedii-codezz/nikot-e-metro",
    live: "https://nikot-e-metro.vercel.app/",
    problem: null,
    built: null,
    contribution: null,
    stack: null,
    result: null,
    builtLabel: "What I built",
  },
  {
    slug: "aptly",
    title: "Aptly",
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
    contribution: { text: "Solo build (the README credits Bedantika Mondal).", draft: true },
    stack: {
      text: "Next.js, React, TypeScript, Tailwind CSS, Framer Motion, Google Gemini API, Zod, Zustand, pdf-parse, Mammoth, Vercel.",
      draft: true,
    },
    result: null,
    builtLabel: "What I built",
  },
];
