import { Container } from "@/components/ui/Container";
import { nav } from "@/content/site";

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-wineblossom px-4 py-2 text-ivory-bloom focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:inline-flex focus:min-h-11 focus:items-center"
      >
        Skip to content
      </a>
      <header className="sticky top-0 z-40 border-b border-chalk bg-ivory-bloom">
        <Container>
          <nav aria-label="Main">
            <ul className="flex justify-end gap-5 sm:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="inline-flex min-h-12 min-w-11 items-center justify-center text-meta text-espresso underline-offset-4 transition-colors duration-150 ease-out hover:text-amaranth hover:underline"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </header>
    </>
  );
}
