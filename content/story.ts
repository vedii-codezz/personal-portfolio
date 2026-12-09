// My Story chapters, in order. Source: docs/Content.md. All facts from Vedii (2026-12-09), to confirm.

export type StoryLink = { label: string; href: string | null }; // href null = file not supplied yet (dev-only TODO)

export type Chapter = {
  slug: string;
  title: string;
  meta: string[];
  body?: string;
  links: StoryLink[];
};

export const chapters: Chapter[] = [
  {
    slug: "education",
    title: "Education",
    meta: ["Techno India University", "B.Tech CSE (AI/ML)", "Aug 2025 to Aug 2029"],
    body: "CGPA 9.1 (SGPA 9.16 in semester 1, 9.04 in semester 2).",
    links: [],
  },
  {
    slug: "gemma-buildathon",
    title: "Build with Gemma buildathon",
    meta: ["GDG TIU", "July 24–25, 2026"],
    body: "Team The Orchestrators built “Multi-Agent Personal CFO” (Finora) and placed 2nd runner-up. My role: the demo video and the pitch speech.",
    links: [
      { label: "Kaggle winners page", href: "https://www.kaggle.com/competitions/gemma-ai-buildathon/hackathon-winners" },
      { label: "Team writeup", href: "https://www.kaggle.com/competitions/gemma-ai-buildathon/writeups/multi-agent-personal-cfo" },
      { label: "Certificate (BedantikaMondal-Buildathon)", href: null },
    ],
  },
  {
    slug: "hackrit",
    title: "Hackrit",
    meta: ["GDG TIU", "Sept 10–11, 2026"],
    body: "A 24-hour on-campus hackathon organised by GDG TIU. I participated.",
    links: [{ label: "Certificate (BedantikaMondal-Hackrit)", href: null }],
  },
];
