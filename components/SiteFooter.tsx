import { LOTUS } from "@/components/illustrations/lotus";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

const social = [
  { label: "Email", href: `mailto:${site.email}` },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
];

const linkClass =
  "inline-flex min-h-11 items-center text-meta text-espresso underline-offset-4 transition-colors duration-150 ease-out hover:text-amaranth hover:underline";

// Cached so the page can still be prerendered (Next 16 Cache Components); refreshed on rebuild/revalidate.
async function Year() {
  "use cache";
  return new Date().getFullYear();
}

export function SiteFooter() {
  return (
    <footer className="border-t border-chalk py-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <svg viewBox="0 0 120 96" aria-hidden="true" className="w-10">
            <path d={LOTUS} className="fill-powder-rose stroke-petal-dust" fillOpacity="0.3" strokeWidth="2.5" strokeLinejoin="round" />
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
              {/* "#top" scrolls to the top of the document by HTML spec, no element needed */}
              <a href="#top" className={linkClass}>
                Back to top
              </a>
            </li>
          </ul>
        </nav>
      </Container>
    </footer>
  );
}
