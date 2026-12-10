import { PearlAnchor } from "@/components/ui/PearlAnchor";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { FieldText } from "@/components/ui/FieldText";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { minorProjects } from "@/content/work";

/** Quieter section: two editorial rows. */
export function MinorWorks() {
  return (
    <section id="minor" aria-labelledby="minor-title" className="py-24 md:py-32">
      <Container>
        <SectionHeading id="minor-title">
          Minor Project Works
          <PearlAnchor />
        </SectionHeading>
        <ul className="mt-12 border-t border-line">
          {minorProjects.map((p) => (
            <li key={p.slug} className="border-b border-line">
              <ScrollReveal className="grid gap-4 py-8 md:grid-cols-12 md:gap-8">
                <h3 className="font-heading text-h3 font-semibold text-fg md:col-span-3">{p.title}</h3>
                <div className="space-y-2 md:col-span-6">
                  <p className="max-w-[60ch]">
                    <FieldText field={p.summary} />
                  </p>
                  <p className="text-meta text-muted">
                    <FieldText field={p.stack} />
                  </p>
                </div>
                <p className="flex gap-6 md:col-span-3 md:justify-end">
                  <Link href={p.github} className="inline-flex min-h-11 min-w-11 items-center justify-center">
                    GitHub<span className="sr-only">: {p.title}</span>
                  </Link>
                  <Link href={p.live} className="inline-flex min-h-11 min-w-11 items-center justify-center">
                    Live<span className="sr-only">: {p.title}</span>
                  </Link>
                </p>
              </ScrollReveal>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
