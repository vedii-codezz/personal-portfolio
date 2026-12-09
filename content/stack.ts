// Tech Stack: exactly 19 items in 4 groups, all visible at once. Source: docs/Content.md.
// These are Vedii's skills, not this site's dependencies.

export const stackIntro = { label: "Tech Stack", heading: "Tools I reach for." };

export const stackGroups = [
  { label: "Languages", items: ["Python", "JavaScript", "HTML5", "CSS3", "C", "Java"] },
  { label: "Frontend and creative", items: ["GSAP", "Framer Motion", "Spline"] },
  {
    label: "AI/ML and backend",
    items: ["Generative AI", "Gemini API", "Multi-Agent Systems", "NumPy", "FastAPI"],
  },
  { label: "Tools, data and deployment", items: ["Git", "GitHub", "VS Code", "Vercel", "Kaggle"] },
];

// Build-time guard: the brief fixes the count at 19.
const total = stackGroups.reduce((n, g) => n + g.items.length, 0);
if (total !== 19) throw new Error(`Tech Stack must list exactly 19 items, found ${total}`);
