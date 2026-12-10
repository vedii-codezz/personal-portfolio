import type { CSSProperties } from "react";
import { StackMotif } from "@/components/illustrations/StackMotif";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { stackGroups, stackIntro, usedIn } from "@/content/stack";

const step = (i: number) => ({ "--i": i }) as CSSProperties;

/** 19 items in 4 editorial cards, all visible at once; "Used in" derived from content/work.ts. No levels or bars. */
export function TechStack() {
  return (
    <section id="stack" aria-labelledby="stack-title" className="py-16 md:py-24">
      <Container>
        <p className="text-meta text-muted">{stackIntro.label}</p>
        <SectionHeading id="stack-title" className="mt-2">
          {stackIntro.heading}
        </SectionHeading>
        <ScrollReveal className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {stackGroups.map((g, i) => {
            const used = usedIn(g.items);
            return (
              <article key={g.label} style={step(i)} className="rv-rise flex flex-col rounded-md border border-line bg-surface p-8 [--rise:16px]">
                <StackMotif index={i} className="size-12" />
                <h3 className="mt-4 font-heading text-h3 font-semibold text-fg">{g.label}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {g.items.map((item, j) => (
                    <li key={item} style={step(i + j + 2)} className="rv-rise [--rise:8px]">
                      <Tag className="border border-line">{item}</Tag>
                    </li>
                  ))}
                </ul>
                {used.length > 0 && <p className="mt-auto pt-6 text-meta text-muted">Used in: {used.join(", ")}</p>}
              </article>
            );
          })}
        </ScrollReveal>
      </Container>
    </section>
  );
}
