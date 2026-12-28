import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/work";
import { CaseStudy, ProjectCard } from "./ProjectCard";
import { WorkGallery } from "./WorkGallery";

/** Selected Work: plain HTML cards, enhanced to the pinned gallery by WorkGallery (V2 Phase 02). */
export function SelectedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="pt-16 md:pt-24">
      <Container className="pb-4">
        {/* the golden line that introduces Selected Work; grows in as it scrolls into view (globals.css) */}
        <div aria-hidden="true" className="work-line mb-12" />
        <SectionHeading id="work-title">Selected Work</SectionHeading>
      </Container>
      <WorkProjects />
    </section>
  );
}

/** The five projects: gallery, "All projects" and the case-study dialogs. Inside #work. */
export function WorkProjects() {
  return (
    <>
      <WorkGallery titles={projects.map((p) => p.title)}>
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </WorkGallery>
      {/* The escape from the pin ("View all projects"); shown only in pinned mode (globals.css). */}
      <Container id="work-list" className="work-list py-16">
        <h3 className="font-heading text-h3 font-semibold text-fg">All projects</h3>
        <ol className="mt-4 divide-y divide-line border-y border-line">
          {projects.map((p, i) => (
            <li key={p.slug} className="flex flex-wrap items-center gap-x-6 gap-y-1 py-2">
              <a href={`#work-${i + 1}`} className="inline-flex min-h-11 grow items-center font-semibold text-fg underline-offset-4 hover:underline">
                {String(i + 1).padStart(2, "0")} · {p.title}
              </a>
              <a href={p.github} className="inline-flex min-h-11 items-center text-action underline underline-offset-4">
                GitHub<span className="sr-only">: {p.title}</span>
              </a>
              <a href={p.live} className="inline-flex min-h-11 items-center text-action underline underline-offset-4">
                {p.liveLabel ?? "Live"}<span className="sr-only">: {p.title}</span>
              </a>
            </li>
          ))}
        </ol>
      </Container>
      {projects.map((project) => (
        <CaseStudy key={project.slug} project={project} />
      ))}
    </>
  );
}
