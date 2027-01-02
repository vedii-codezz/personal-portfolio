// Projects, in page order (Vedii, 2026-12-28: Assay, Aptly, Veyra, Luma, Finora). Source of truth: docs/Content.md.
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
  /** For the pinned card when `built` doesn't fit (the case study keeps the full text). Vedii's wording only. */
  builtShort?: Field;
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
  /** Real screenshots of the public live page (Assay: a crop of its 3D still; its local app appears in `study`) (1440×900 and 390×844 WebP); null = "Screenshot coming". Never a made-up interface. */
  cover: Cover | null;
  /** A real silent 6 to 10s demo loop (WebM or MP4) from Vedii; the cover is its poster. */
  demo: string | null;
  /** Text of the live link; "Live" unless the app itself isn't online. */
  liveLabel?: string;
  /** A longer case study: replaces the dialog's standard sections and screenshots. */
  study?: { sections: [label: string, paragraphs: string[]][]; shots: Shot[] };
};

type Shot = { src: string; width: number; height: number; alt: string; caption: string };

type Cover = { desktop: string; mobile: string; alt: string; mobileAlt: string };

export type MinorProject = Links & { slug: string; title: string; summary: Field; stack: Field };

export const projects: Project[] = [
  {
    slug: "assay",
    title: "Assay",
    area: null,
    tagline: { text: "Estimates what a company is worth, with sources for its figures." },
    github: "https://github.com/vedii-codezz/assay",
    live: "https://assay-tan.vercel.app",
    liveLabel: "Landing page",
    problem: { text: "Finding comparable companies and checking each number by hand is slow." },
    built: { text: "Peer Finder, Valuation, Precedent Deals, Source Trail and Excel export." },
    builtLabel: "What I built",
    contribution: { text: "Product decisions, design direction and testing, built with Claude Code." },
    stack: { text: "Python, FastAPI, SQLite, openpyxl, React, TypeScript, Vite, Tailwind CSS, React Three Fiber, GSAP." },
    result: null,
    decisions: null,
    architecture: null,
    limitations: null,
    oneLine: null,
    category: null,
    role: null,
    status: null,
    teamOrSolo: "solo", // confirmed by Vedii
    cover: {
      desktop: "/projects/assay/cover.webp",
      mobile: "/projects/assay/mobile.webp",
      alt: "Assay’s 3D balance scale in a dim stone hall, with an amber stone in one pan and a stack of paper in the other.",
      mobileAlt: "The same 3D balance scale, framed for a phone.",
    },
    demo: null,
    study: {
      sections: [
        ["Problem", [
          "Finding comparable companies and checking each number by hand is slow. Comps built that way are also hard to reproduce or audit. Assay is for the analysts who build them and the associates who review them.",
        ]],
        ["What I built", [
          "Assay is a tool that finds comparable public companies and past M&A deals, then estimates what a company is worth, with sources for its figures. It runs on your own computer; only the landing page is online.",
          "Peer Finder ranks US public companies by how closely their 10-K business descriptions match, and shows why each one came up.",
          "Valuation turns the peers you keep into EV/EBITDA, EV/Revenue and P/E multiples and an implied value range. Share prices are typed in by the user.",
          "Precedent Deals is a set of 20 researched deals from merger proxies. It is read-only, and each deal still needs review.",
          "Source Trail: click a number on the Valuation or deals screen to open its formula and filings. Passages for company and deal figures aren’t built yet.",
          "Excel export downloads a workbook with live formulas and a sheet of sources.",
        ]],
        ["One real example", [
          "Toast, valued from five peers on EV/Revenue, came out at $33.25 a share, with a range of $24.44 to $43.66, against a $34.37 price on 24 December 2026. Five peers were counted: Flywire, Block, Agilysys, Shift4 and PAR.",
          "Two more on the list were left out. BILL is being bought, so its price follows the offer. Marqeta mainly provides card issuing technology, while Toast sells point of sale, software and payments to restaurants. It was judged by hand to be the loosest business match before any share prices were entered, although the Peer Finder scored it highest of the seven. With Marqeta included, the value would be $30.88 and the range $24.01 to $40.47.",
          "This is one test, not proof of accuracy. Some figures behind it still carry warnings and no person has reviewed them.",
        ]],
        ["Evidence", [
          "In a test on 17 companies, using each company’s full 10-K, the Peer Finder found on average 63.9% of the peers bankers chose in its top 20, against 29.8% using industry codes alone. 6 of the 17 scored below 50%.",
          "The score counts only banker-chosen peers that file 10-Ks with the SEC.",
        ]],
        ["Hard problems", [
          "Several share classes: a company like Toast reports a separate share count for each class. Assay adds them only when a filing says the classes have equal economic rights, and otherwise shows no figure and says why.",
          "A peer being bought out: BILL’s price follows the offer, not the market. Assay flags it, links the merger proxy and lets a person decide whether to leave it out.",
          "Profit near zero: dividing by almost nothing gives a huge multiple that means nothing. When EBITDA or net income is under 1% of revenue, EV/EBITDA or P/E is marked not meaningful and kept out of the average.",
        ]],
        ["Limits", [
          "Figures need a person’s review. Assay hasn’t been tested with analysts yet. It searches only the companies it has downloaded. The Excel formulas were checked in LibreOffice, not Microsoft Excel.",
          "Assay is not investment advice.",
        ]],
        ["My role", ["Product decisions, design direction and testing. Built with Claude Code."]],
        ["Tech stack", [
          "Python, FastAPI, SQLite and openpyxl on data from SEC EDGAR; React, TypeScript, Vite and Tailwind CSS in the browser; React Three Fiber and GSAP for the 3D scale and motion.",
        ]],
      ],
      shots: [
        {
          src: "/projects/assay/scale.webp", width: 880, height: 495,
          alt: "A 3D golden balance scale in a dim stone hall, weighing an amber stone against a stack of paper.",
          caption: "The 3D scale from the landing page.",
        },
        {
          src: "/projects/assay/valuation.webp", width: 1038, height: 665,
          alt: "Assay’s implied value range for Toast from EV/Revenue: $24.44, $33.25 and $43.66 per share, with equity value, enterprise value and warnings.",
          caption: "Toast, valued on EV/Revenue.",
        },
        {
          src: "/projects/assay/source.webp", width: 719, height: 1105,
          alt: "The Source Trail panel for Block’s revenue of $25,646.4m: the last-twelve-months sum and the three SEC filings behind it.",
          caption: "Source Trail for Block’s revenue.",
        },
        {
          src: "/projects/assay/excel.webp", width: 1692, height: 605,
          alt: "Summary sheet of the Excel export for Toast, with low, harmonic mean and high values per share of 24.44, 33.25 and 43.66 dollars.",
          caption: "The Excel summary, opened in LibreOffice.",
        },
      ],
    },
  },
  {
    slug: "aptly",
    title: "Aptly",
    area: null,
    tagline: {
      text: "Explainable opportunity intelligence: not just whether you fit, but why.",
      draft: true,
    },
    github: "https://github.com/vedii-codezz/aptly-next",
    live: "https://aptly-eligibilitychecker.vercel.app/",
    problem: {
      text: "Job and internship tools give a single “match score” without showing the evidence behind it.",
      draft: true,
    },
    built: {
      text: "A system that compares a profile and resume with an opportunity’s requirements. Gemini reads only the job posting, and a deterministic parser reads the resume; a deterministic TypeScript engine decides eligibility and shows the evidence, gaps, ATS risks and resume fixes.",
      draft: true,
    },
    builtShort: { text: "Checks a resume against a job's requirements. Gemini reads only the job posting; fixed rules decide eligibility and show the evidence." },
    builtLabel: "What I built",
    contribution: { text: "Solo build." },
    stack: {
      text: "Next.js, React, TypeScript, Tailwind CSS, Motion, GSAP, Google Gemini API, Zod, pdf-parse, Mammoth, Vercel.",
      draft: true,
    },
    result: null,
    decisions: {
      text: "Gemini only reads the job posting; a deterministic TypeScript engine decides eligibility, so mandatory rules give the same answer every time. Missing evidence stays UNKNOWN instead of becoming FAILED.",
      draft: true,
    },
    architecture: {
      text: "Job posting → Gemini → structured JSON → Zod validation → user review, and resume → deterministic parser → user confirms details; then deterministic core → evidence and decision → explainable report. Opportunity links are validated, fetched, extracted, structured and reviewed before analysis, with private-address and redirect checks.",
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
    teamOrSolo: "solo", // confirmed by Vedii
    cover: {
      desktop: "/projects/aptly/cover.webp",
      mobile: "/projects/aptly/mobile.webp",
      alt: "Aptly’s live landing page on desktop: the headline “No mysterious percentages.” beside a struck-through 78%, with Check my resume and Scroll a sample report buttons.",
      mobileAlt: "Aptly’s landing page on a phone: the same headline and buttons above the struck-through 78%.",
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
    contribution: { text: "Solo build." },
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
    teamOrSolo: "solo", // confirmed by Vedii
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
    contribution: { text: "Solo build." },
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
    teamOrSolo: "solo", // confirmed by Vedii
    cover: {
      desktop: "/projects/luma/cover.webp",
      mobile: "/projects/luma/mobile.webp",
      alt: "Luma’s public sample workspace on desktop, with demo data: a sidebar of subjects, “Your learning today”, a continue card and concepts that need review.",
      mobileAlt: "Luma’s sample workspace on a phone, with demo data: “Your learning today” and a continue card.",
    },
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
    builtShort: { text: "An AI “personal CFO”: agents answer money questions with fixed calculations, and a rule-based judge checks every recommendation." },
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

// How many projects the grain gallery shows, the one place it is set; any after them go in the "More work" grid.
const FEATURED = 5;
export const featured = projects.slice(0, FEATURED);
export const moreWork = projects.slice(FEATURED);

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
  title: "Blub",
  line: "A virtual pet that lives on a webpage.",
  github: "https://github.com/vedii-codezz/blub",
  live: "https://blub-pengu.vercel.app/",
};
