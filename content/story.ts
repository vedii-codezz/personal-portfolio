// My Story chapters, forward in time. Source: docs/Content.md. All facts from Vedii (2026-12-09), to confirm.

export type StoryLink = { label: string; href: string | null; newTab?: boolean }; // href null = file not supplied yet (dev-only TODO)

export type Chapter = {
  slug: string;
  year: number;
  dateRange: string;
  title: string;
  subtitle: string;
  bullets: [string, string];
  links: StoryLink[];
};

export const storyIntro = { label: "My Story", heading: "The journey so far." };

export const chapters: Chapter[] = [
  {
    slug: "education",
    year: 2025,
    dateRange: "Aug 2025 – Aug 2029",
    title: "Education",
    subtitle: "Techno India University · B.Tech CSE (AI/ML)",
    bullets: ["CGPA 9.1", "SGPA 9.16 in semester 1, 9.04 in semester 2"],
    links: [],
  },
  {
    slug: "gemma-buildathon",
    year: 2026,
    dateRange: "July 24–25, 2026",
    title: "Build with Gemma buildathon",
    subtitle: "GDG TIU · Team The Orchestrators",
    bullets: ["“Multi-Agent Personal CFO” (Finora), 2nd runner-up", "My role: the demo video and the pitch speech"],
    links: [
      { label: "Kaggle winners page", href: "https://www.kaggle.com/competitions/gemma-ai-buildathon/hackathon-winners" },
      { label: "Team writeup", href: "https://www.kaggle.com/competitions/gemma-ai-buildathon/writeups/multi-agent-personal-cfo" },
      { label: "View certificate", href: "/certificates/buildathon-certificate.png", newTab: true },
    ],
  },
  {
    slug: "hackrit",
    year: 2026,
    dateRange: "Sept 10–11, 2026",
    title: "Hackrit",
    subtitle: "GDG TIU",
    bullets: ["A 24-hour on-campus hackathon organised by GDG TIU", "Participated"],
    links: [{ label: "View certificate", href: "/certificates/hackrit-certificate.png", newTab: true }],
  },
];
