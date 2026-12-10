import { CornerLotus } from "@/components/illustrations/backdrops";
import { ProjectMark } from "@/components/illustrations/ProjectMark";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FieldText, isProd } from "@/components/ui/FieldText";
import type { Field, Project } from "@/content/work";

const PETALS = [6, 5, 8, 4, 7];

/** One project as a tall scroll chapter: number and title stick while the details reveal. */
export function WorkChapter({ project, index }: { project: Project; index: number }) {
  const number = String(index + 1).padStart(2, "0");
  const titleId = `work-${project.slug}-title`;
  const rows: [string, Field][] = [
    ["Problem", project.problem],
    [project.builtLabel, project.built],
    ["My contribution", project.contribution],
    ["Stack", project.stack],
    ["Result", project.result],
  ];

  return (
    <article id={`work-${project.slug}`} aria-labelledby={titleId} className="min-h-svh border-t border-line py-16 md:py-24">
      <Container className="grid gap-8 md:grid-cols-12 md:gap-16">
        <header className="sticky top-[3.0625rem] z-10 -mx-6 flex items-baseline gap-4 border-b border-line bg-bg px-6 py-3 md:top-28 md:col-span-4 md:mx-0 md:block md:self-start md:border-0 md:bg-transparent md:p-0">
          <p className="font-heading text-h3 leading-none font-semibold text-accent lining-nums md:text-hero">
            <span className="sr-only">Project </span>
            {number}
          </p>
          <h3 id={titleId} className="font-heading text-h3 font-semibold text-fg md:mt-4 md:text-h2">
            {project.title}
          </h3>
        </header>

        <div className="space-y-10 md:col-span-8">
          <ScrollReveal className="space-y-2">
            {(project.area || !isProd) && (
              <p className="text-meta text-muted">
                <FieldText field={project.area} />
              </p>
            )}
            {(project.tagline || !isProd) && (
              <p className="text-lead text-muted italic">
                <FieldText field={project.tagline} />
              </p>
            )}
          </ScrollReveal>

          {project.planned && (
            <ScrollReveal>
              <p className="rounded-md border border-line bg-surface px-5 py-4">
                <span className="font-semibold text-fg">Planned, not built yet: </span>
                <FieldText field={project.planned} />
              </p>
            </ScrollReveal>
          )}

          <dl className="space-y-8">
            {rows.map(([label, field]) =>
              field || !isProd ? (
                <ScrollReveal key={label}>
                  <dt className="font-heading text-h3 font-semibold text-fg">{label}</dt>
                  <dd className="mt-2 max-w-[60ch]">
                    <FieldText field={field} />
                  </dd>
                </ScrollReveal>
              ) : null,
            )}
          </dl>

          <ScrollReveal rise={32}>
            <figure className="relative isolate grid aspect-[16/10] place-items-center overflow-hidden rounded-md border border-line bg-surface">
              {/* a very faint lotus-and-leaf watercolour wash behind the visual */}
              <div aria-hidden="true" className="bd-lazy pointer-events-none absolute inset-0 -z-10 opacity-[0.08]">
                <div className="bd-drift size-full">
                  <CornerLotus slice className="size-full" />
                </div>
              </div>
              <ProjectMark petals={PETALS[index % PETALS.length]} className="w-2/5 max-w-56" />
              <figcaption className="sr-only">Abstract illustration, not a screenshot</figcaption>
            </figure>
          </ScrollReveal>

          <ScrollReveal className="flex flex-wrap gap-4">
            <Button href={project.github} variant="secondary">
              GitHub<span className="sr-only">: {project.title}</span>
            </Button>
            <Button href={project.live}>
              Live<span className="sr-only">: {project.title}</span>
            </Button>
          </ScrollReveal>
        </div>
      </Container>
    </article>
  );
}
