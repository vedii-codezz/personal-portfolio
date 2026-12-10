import { PearlAnchor } from "@/components/ui/PearlAnchor";
import { CornerLotus, VineFrame } from "@/components/illustrations/backdrops";
import { LOTUS } from "@/components/illustrations/lotus";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

const [user, domain] = site.email.split("@");

const linkClass =
  "font-heading font-semibold break-words text-action decoration-accent decoration-1 underline-offset-8 transition-colors duration-150 ease-out hover:underline focus-visible:underline";

/** Large heading and serif text links. No form. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate flex min-h-[calc(100svh-4rem)] items-center py-24 md:py-40">
      <VineFrame />
      <div aria-hidden="true" className="bd-lazy pointer-events-none absolute top-0 right-0 -z-10 w-[min(40vw,20rem)]">
        <div className="bd-drift">
          <CornerLotus from="top-right" className="w-full" />
        </div>
      </div>
      <Container>
        <svg viewBox="0 0 120 96" aria-hidden="true" className="w-16 md:w-20">
          <path d={LOTUS} fill="none" strokeWidth="1.6" strokeLinejoin="round" className="stroke-deco" />
        </svg>
        <SectionHeading id="contact-title" className="mt-8 max-w-[22ch]">
          Have something in mind? Let’s make it real.
        </SectionHeading>
        <p className="mt-12">
          {/* break before "@" on narrow screens instead of mid-word */}
          <a href={`mailto:${site.email}`} className={`${linkClass} text-h3 md:text-h2`}>
            {user}
            <wbr />@{domain}
          </a>
          <PearlAnchor className="ml-[calc(1.5rem+var(--pearl)/2)] inline-block size-0 align-middle" />
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-2">
          <li>
            <a href={site.github} className={`${linkClass} inline-flex min-h-11 items-center text-h3`}>
              GitHub
            </a>
          </li>
          <li>
            <a href={site.linkedin} className={`${linkClass} inline-flex min-h-11 items-center text-h3`}>
              LinkedIn
            </a>
          </li>
        </ul>
      </Container>
    </section>
  );
}
