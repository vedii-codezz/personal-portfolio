import { LOTUS } from "@/components/illustrations/lotus";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

const social = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
];

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center justify-center text-meta text-fg underline-offset-4 transition-colors duration-150 ease-out hover:underline hover:decoration-accent";

// Cached so the page can still be prerendered (Next 16 Cache Components); refreshed on rebuild/revalidate.
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="pb-10">
      {/* thin alpona line echoing the preloader lotus */}
      <Container aria-hidden="true" className="flex items-center gap-3 pb-8">
        <span className="h-px flex-1 bg-deco-2" />
        <span className="size-1 rounded-full bg-deco-2" />
        <svg viewBox="0 0 120 96" className="w-9">
          <path d={LOTUS} fill="none" strokeWidth="2.5" strokeLinejoin="round" className="stroke-deco" />
        </svg>
        <span className="size-1 rounded-full bg-deco-2" />
        <span className="h-px flex-1 bg-deco-2" />
      </Container>
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 120 96" aria-hidden="true" className="w-10">
            <path d={LOTUS} className="fill-deco-2 stroke-deco" fillOpacity="0.3" strokeWidth="2.5" strokeLinejoin="round" />
          </svg>
          <p className="text-meta">© <Year /> {site.fullName}</p>
        </div>
        <nav aria-label="Social and page">
          <ul className="flex flex-wrap gap-x-6">
            {social.map((s) => (
              <li key={s.label}>
                <a href={s.href} className={linkClass}>
                  {s.label}
                </a>
              </li>
            ))}
            <li>
              {/* #main: scrolls to the top and moves the focus start there too */}
              <a href="#main" className={`${linkClass} gap-2 rounded-sm border border-line px-3`}>
                <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4">
                  <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
