import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { site } from "@/content/site";

const [user, domain] = site.email.split("@");

const links = [
  // break before "@" on narrow screens instead of mid-word
  { label: <>{user}<wbr />@{domain}</>, href: `mailto:${site.email}` },
  { label: "GitHub", href: site.github },
  { label: "LinkedIn", href: site.linkedin },
];

/** Heading and three large serif text links. No form. */
export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="flex min-h-[80svh] items-center py-16 md:py-24">
      <Container>
        <SectionHeading id="contact-title" className="max-w-[22ch]">
          Have something in mind? Let’s make it real.
        </SectionHeading>
        <ul className="mt-10 space-y-3">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-heading text-h3 font-semibold break-words text-wineblossom underline decoration-1 underline-offset-8 transition-colors duration-150 ease-out hover:text-amaranth md:text-h2"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
