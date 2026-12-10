import { CornerLotus, VineFrame } from "@/components/illustrations/backdrops";
import { LotusBud } from "@/components/illustrations/LotusBud";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";
import { CopyEmail } from "./CopyEmail";

const [user, domain] = site.email.split("@");

const linkClass =
  "font-heading font-semibold break-words text-action decoration-accent decoration-1 underline-offset-8 transition-colors duration-150 ease-out hover:underline focus-visible:underline";

/** Large heading and serif text links. No form. The frame, heading and lotus enter once (V2 Phase 03);
 *  the email, Copy email, GitHub and LinkedIn are never animated, usable from the first frame. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate flex min-h-[calc(100svh-4rem)] items-center py-24 md:py-40">
      <ScrollReveal className="w-full">
      <div className="rv-frame pointer-events-none absolute inset-0 -z-10">
        <VineFrame />
      </div>
      <div aria-hidden="true" className="bd-lazy pointer-events-none absolute top-0 right-0 -z-10 w-[min(40vw,20rem)]">
        <div className="bd-drift">
          <CornerLotus from="top-right" className="w-full" />
        </div>
      </div>
      <Container>
        <div className="rv-bloom w-16 md:w-20">
          <LotusBud className="w-full" />
        </div>
        <SectionHeading id="contact-title" className="rv-rise mt-8 max-w-[22ch] [--dur:0.5s] [--rise:24px]">
          Have something in mind? Let’s make it real.
        </SectionHeading>
        <p className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
          {/* break before "@" on narrow screens instead of mid-word */}
          <a href={`mailto:${site.email}`} className={`${linkClass} text-h3 md:text-h2`}>
            {user}
            <wbr />@{domain}
          </a>
          <CopyEmail email={site.email} />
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
      </ScrollReveal>
    </section>
  );
}
