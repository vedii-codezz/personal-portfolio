import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/work";
import { WorkChapter } from "./WorkChapter";

export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-16 md:pt-24">
      <Container className="pb-12 md:pb-16">
        <SectionHeading id="work-title">Selected Work</SectionHeading>
      </Container>
      {projects.map((project, i) => (
        <WorkChapter key={project.slug} project={project} index={i} />
      ))}
    </section>
  );
}
