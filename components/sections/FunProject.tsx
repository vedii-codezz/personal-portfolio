import { PearlAnchor } from "@/components/ui/PearlAnchor";
import { PenguMark } from "@/components/illustrations/PenguMark";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { funProject } from "@/content/work";

/** Short, playful section: a line, a small drawing, two links. Not a rebuild of the app. */
export function FunProject() {
  return (
    <section id="fun" aria-labelledby="fun-title" className="bg-surface py-24 md:py-32">
      <Container className="grid items-center gap-10 md:grid-cols-12">
        <ScrollReveal rise={32} className="md:col-span-3">
          <PenguMark className="mx-auto w-28 -rotate-6 md:w-36" />
        </ScrollReveal>
        <ScrollReveal className="space-y-4 md:col-span-9">
          <p className="text-meta text-muted">Fun project</p>
          <h2 id="fun-title" className="font-heading text-h2 font-semibold text-fg">
            {funProject.title}
            <PearlAnchor />
          </h2>
          <p className="text-lead text-muted italic">{funProject.line}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Button href={funProject.live}>
              Live<span className="sr-only">: Pengu</span>
            </Button>
            <Button href={funProject.github} variant="secondary">
              GitHub<span className="sr-only">: Pengu</span>
            </Button>
          </div>
        </ScrollReveal>
      </Container>
    </section>
  );
}
