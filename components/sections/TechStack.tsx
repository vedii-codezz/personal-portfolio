import { PearlAnchor } from "@/components/ui/PearlAnchor";
import { StackMotif } from "@/components/illustrations/StackMotif";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { stackGroups, stackIntro } from "@/content/stack";

/** 19 items in 4 labelled groups, all visible at once. 4 columns at lg, 2 at md, 1 on mobile. */
export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="py-16 md:py-24">
      <Container>
        <p className="text-meta text-muted">{stackIntro.label}</p>
        <SectionHeading id="stack-title" className="mt-2">
          {stackIntro.heading}
          <PearlAnchor />
        </SectionHeading>
        <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
          {stackGroups.map((g, i) => (
            <div key={g.label}>
              <StackMotif index={i} className="size-12" />
              <h3 className="mt-4 font-heading text-h3 font-semibold text-fg">{g.label}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <li key={item}>
                    <Tag>{item}</Tag>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
