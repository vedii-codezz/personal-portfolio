import { Container } from "@/components/ui/Container";
import { HeaderState } from "@/components/HeaderState";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { nav } from "@/content/site";

export function SiteHeader() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded-sm bg-fg px-4 py-2 text-bg focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:inline-flex focus:min-h-11 focus:items-center"
      >
        Skip to content
      </a>
      {/* transparent at the top; a solid bg and a hairline once scrolled (globals.css, ".site-header") */}
      <header className="site-header sticky top-0 z-40 border-b border-transparent">
        <Container className="flex items-center justify-between gap-3">
          <a href="#main" aria-label="Bedantika Mondal, back to top" className="-ml-2 inline-flex min-h-12 min-w-11 items-center justify-center text-deco">
            <LotusMark />
          </a>
          <nav aria-label="Main" className="site-nav">
            <ul className="flex items-center gap-1 min-[400px]:gap-5 sm:gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative inline-flex min-h-12 min-w-11 items-center justify-center text-meta text-fg underline-offset-4 transition-colors duration-150 ease-out hover:underline hover:decoration-accent"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <ThemeToggle />
              </li>
            </ul>
          </nav>
        </Container>
        <HeaderState />
      </header>
    </>
  );
}

/** Compact geometric lotus: three petals on a base line. Our own drawing. */
function LotusMark() {
  return (
    <svg viewBox="0 0 28 28" className="size-7" aria-hidden="true" focusable="false">
      <g fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" strokeLinecap="round">
        <path d="M14 4c3.5 4 3.5 10 0 15c-3.5-5-3.5-11 0-15Z" />
        <path d="M13 19c-4.5-.5-8-4-8.5-9c4 .5 7 2.5 8.5 6" />
        <path d="M15 19c4.5-.5 8-4 8.5-9c-4 .5-7 2.5-8.5 6" />
        <path d="M5 23h18" />
      </g>
    </svg>
  );
}
