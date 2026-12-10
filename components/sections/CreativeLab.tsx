import type { CSSProperties, ReactNode } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Container } from "@/components/ui/Container";
import { FieldText } from "@/components/ui/FieldText";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { funProject, minorProjects } from "@/content/work";
import { ChromaMini } from "./lab/ChromaMini";
import { IteraMini } from "./lab/IteraMini";
import { PenguMini } from "./lab/PenguMini";

const [chroma, itera] = minorProjects;
const cards: { title: string; github: string; live: string; mini: ReactNode; text: ReactNode; stack?: ReactNode }[] = [
  { ...chroma, mini: <ChromaMini />, text: <FieldText field={chroma.summary} />, stack: <FieldText field={chroma.stack} /> },
  { ...itera, mini: <IteraMini />, text: <FieldText field={itera.summary} />, stack: <FieldText field={itera.stack} /> },
  { ...funProject, mini: <PenguMini live={funProject.live} />, text: funProject.line },
];

/** The Creative Lab (V2 Phase 03): three cards, each with a real miniature; GitHub and Live always visible. */
export function CreativeLab() {
  return (
    <section id="lab" aria-labelledby="lab-title" className="py-16 md:py-24">
      <Container>
        <SectionHeading id="lab-title">The Creative Lab</SectionHeading>
        <ScrollReveal className="mt-12 grid gap-8 lg:grid-cols-3">
          {cards.map((c, i) => (
            <article key={c.title} style={{ "--i": i } as CSSProperties} className="rv-unfold flex flex-col rounded-md border border-line bg-surface p-4">
              <div className="overflow-hidden rounded-md border border-line bg-bg">{c.mini}</div>
              <h3 className="mt-6 px-2 font-heading text-h3 font-semibold text-fg">{c.title}</h3>
              <p className="mt-2 px-2">{c.text}</p>
              {c.stack && <p className="mt-2 px-2 text-meta text-muted">{c.stack}</p>}
              <p className="mt-auto flex gap-6 px-2 pt-4">
                <Link href={c.github} className="inline-flex min-h-11 items-center">
                  GitHub<span className="sr-only">: {c.title}</span>
                </Link>
                <Link href={c.live} className="inline-flex min-h-11 items-center">
                  Live<span className="sr-only">: {c.title}</span>
                </Link>
              </p>
            </article>
          ))}
        </ScrollReveal>
      </Container>
    </section>
  );
}
