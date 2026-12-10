// Tech Stack: exactly 19 items in 4 cards, all visible at once. Source: docs/Content.md.
// These are Vedii's skills, not this site's dependencies.
import { minorProjects, projects } from "./work";

export const stackIntro = { label: "Tech Stack", heading: "Tools I reach for." };

export const stackGroups = [
  { label: "Languages", items: ["Python", "JavaScript", "HTML5", "CSS3", "C", "Java"] },
  { label: "Creative development", items: ["GSAP", "Framer Motion", "Spline"] },
  {
    label: "AI/ML and backend",
    items: ["Generative AI", "Gemini API", "Multi-Agent Systems", "NumPy", "FastAPI"],
  },
  { label: "Tools and deployment", items: ["Git", "GitHub", "VS Code", "Vercel", "Kaggle"] },
];

// Build-time guard: the brief fixes the count at 19.
const total = stackGroups.reduce((n, g) => n + g.items.length, 0);
if (total !== 19) throw new Error(`Tech Stack must list exactly 19 items, found ${total}`);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const names = (stack: string, item: string) => new RegExp(`(?<![\\w-])${escape(item)}(?![\\w-])`, "i").test(stack);

/** Projects whose stack field names one of the items as a whole word (docs/Content.md, "Used in"). Nothing guessed. */
export function usedIn(items: string[]) {
  return [...projects, ...minorProjects].filter((p) => p.stack && items.some((item) => names(p.stack!.text, item))).map((p) => p.title);
}

// Self-check of the matcher: whole words only.
if (!names("Google Gemini API", "Gemini API") || names("JavaScript", "Java") || names("GitHub Actions", "Git"))
  throw new Error("usedIn matcher: whole-word matching broke");
