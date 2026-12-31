import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { FieldText, isProd } from "@/components/ui/FieldText";
import { Tag } from "@/components/ui/Tag";
import type { Field, Project } from "@/content/work";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * One project as plain HTML: the stacked card (fallback). WorkGallery restyles the same markup into the
 * pinned stage (globals.css, ".wg"). Real screenshot or an honest placeholder, never a made-up interface.
 */
export function ProjectCard({ project, index, stage = false }: { project: Project; index: number; stage?: boolean }) {
  const n = index + 1;
  const titleId = `work-${n}-title`;
  const outcome = project.oneLine ?? project.tagline;
  const team = project.teamOrSolo && (project.teamOrSolo === "team" ? "Team project" : "Solo project");
  // stage (the grain gallery): contribution first, and the links after the text. `keep` marks what its pinned view leaves out first.
  const problem: [string, Field, string?] = ["Problem", project.problem, "unpinned"];
  const built: [string, Field, string?] = [project.builtLabel, project.built, "built"];
  const contribution: [string, Field, string?] = ["My contribution", project.contribution];
  const stack: [string, Field, string?] = ["Stack", project.stack, "stack"];
  const rows = stage ? [contribution, built, stack, problem] : [problem, built, contribution, stack];
  // Results only when there is a real one (Vedii, V2 Phase 02).
  if (project.result) rows.push(["Results", project.result, "unpinned"]);
  let i = 0; // stagger order of the info items in the pinned transition
  const stagger = () => ({ "--i": i++ }) as React.CSSProperties;

  const links = (
  <div className="wg-in flex flex-wrap gap-3" style={{ "--i": 0 } as React.CSSProperties}>
    <Button href={project.github} variant="secondary">
      GitHub<span className="sr-only">: {project.title}</span>
    </Button>
    <Button href={project.live}>
      {project.liveLabel ?? "Live"}<span className="sr-only">: {project.title}</span>
    </Button>
  </div>
  );

  return (
    <article id={stage ? undefined : `work-${n}`} aria-labelledby={titleId} className="wg-card grid gap-8 border-t border-line py-12 md:py-16 lg:grid-cols-12 lg:gap-12">
      <figure className="wg-media lg:col-span-7">
        <div className="wg-frame overflow-hidden rounded-md border border-line">
          <div className="wg-shot aspect-[16/10] bg-surface">
            {project.demo && project.cover ? (
              <video
                src={project.demo}
                poster={project.cover.desktop}
                width={1440}
                height={900}
                muted
                loop
                playsInline
                controls
                preload="none"
                aria-label={`Silent demo of ${project.title}`}
                className="size-full object-cover"
              />
            ) : project.cover ? (
              <Image
                src={project.cover.desktop}
                alt={project.cover.alt}
                width={1440}
                height={900}
                sizes="(min-width: 1024px) 57vw, 100vw"
                loading={index === 0 ? "eager" : "lazy"}
                className="size-full object-cover object-top"
              />
            ) : (
              <div className="grid size-full place-items-center rounded-md border border-dashed border-line">
                <p className="text-meta text-muted">
                  Screenshot coming<span className="sr-only">: no screenshot of {project.title} yet</span>
                </p>
              </div>
            )}
          </div>
        </div>
      </figure>

      <div className="wg-info flex flex-col gap-4 lg:col-span-5">
        <p className="wg-in text-label font-semibold tracking-[0.14em] text-muted uppercase" style={stagger()}>
          Project {pad(n)}
          {/* where a short phone screen says it, to save a line (gallery.css) */}
          {stage && team && <span className="wg-team-label ml-3 text-meta font-normal tracking-normal normal-case">{team}</span>}
        </p>
        <h3 id={titleId} className="wg-mask -mt-2 overflow-hidden font-heading text-h2 font-semibold text-fg">
          <span className="wg-title block">{project.title}</span>
        </h3>
        {(outcome || !isProd) && (
          <p className="wg-in text-lead text-fg italic" style={stagger()}>
            <FieldText field={outcome} />
          </p>
        )}
        <div className="wg-in wg-meta flex flex-wrap items-center gap-x-3 gap-y-2 text-meta text-muted" style={stagger()}>
          {[project.category, project.role].map((f, k) =>
            f || !isProd ? (
              <span key={k}>
                <FieldText field={f} />
              </span>
            ) : null,
          )}
          {team && <span className="wg-team">{team}</span>}
          {project.status && <Tag>{project.status === "shipped" ? "Shipped" : "Prototype"}</Tag>}
        </div>
        {!stage && links}
        <dl className="mt-2 space-y-3 text-[1.0625rem] leading-relaxed">
          {rows.map(([label, field, part]) =>
            field || !isProd ? (
              <div key={label} className="wg-in wg-row" data-part={part} style={stagger()}>
                <dt className="inline font-semibold text-fg">{label}: </dt>
                <dd className="inline text-muted">
                  {stage && part === "built" && project.builtShort ? (
                    <>
                      <span className="wg-short">
                        <FieldText field={project.builtShort} />
                      </span>
                      <span>
                        <FieldText field={field} />
                      </span>
                    </>
                  ) : (
                    <FieldText field={field} />
                  )}
                </dd>
              </div>
            ) : null,
          )}
        </dl>
        <div className="wg-actions flex flex-col items-start gap-[inherit]">
        {stage && links}
        <div className="wg-in" style={stagger()}>
          {/* Opens the native modal with no JS where `command` is supported; WorkGallery covers the rest. */}
          <button
            type="button"
            {...{ commandfor: `case-${project.slug}`, command: "show-modal" }}
            aria-haspopup="dialog"
            className="inline-flex min-h-11 items-center font-semibold text-action underline decoration-accent underline-offset-[6px]"
          >
            Read the case study<span className="sr-only">: {project.title}</span>
          </button>
        </div>
        </div>
      </div>
    </article>
  );
}

/** The full case study as a native modal dialog (focus in, Escape closes, focus returns, background inert). */
export function CaseStudy({ project }: { project: Project }) {
  const sections: [string, Field][] = [
    ["Problem", project.problem],
    [project.builtLabel, project.built],
    ["Planned, not built yet", project.planned ?? null],
    ["My contribution", project.contribution],
    ["Technical decisions", project.decisions],
    ["Architecture", project.architecture],
    ["Results", project.result],
    ["Limitations", project.limitations],
    ["Stack", project.stack],
  ];
  const id = `case-${project.slug}`;
  return (
    <dialog id={id} aria-labelledby={`${id}-title`} {...{ closedby: "any" }} className="case-study">
      <div className="sticky -top-px z-10 flex items-start justify-between gap-6 border-b border-line bg-bg px-6 pt-[17px] pb-4 md:px-10">
        <h2 id={`${id}-title`} className="pt-2 font-heading text-h2 font-semibold text-fg">
          {project.title}
          <span className="sr-only">: case study</span>
        </h2>
        <form method="dialog">
          <button className="mt-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-sm px-3 font-semibold text-action underline underline-offset-4">
            Close
          </button>
        </form>
      </div>
      <div className="space-y-8 px-6 py-8 md:px-10">
        {project.study?.sections.map(([label, paragraphs]) => (
          <section key={label}>
            <h3 className="font-heading text-h3 font-semibold text-fg">{label}</h3>
            {paragraphs.map((text) => (
              <p key={text} className="mt-2 max-w-[60ch]">
                {text}
              </p>
            ))}
          </section>
        ))}
        {!project.study && sections.map(([label, field]) =>
          field || (!isProd && label !== "Planned, not built yet") ? (
            <section key={label}>
              <h3 className="font-heading text-h3 font-semibold text-fg">{label}</h3>
              <p className="mt-2 max-w-[60ch]">
                <FieldText field={field} />
              </p>
            </section>
          ) : null,
        )}
        {project.study && (
          <section className="space-y-6">
            <h3 className="font-heading text-h3 font-semibold text-fg">Screenshots</h3>
            {project.study.shots.map(({ caption, ...shot }) => (
              <figure key={shot.src}>
                <Image {...shot} alt={shot.alt} sizes="(min-width: 768px) 690px, 90vw" className="h-auto w-full rounded-md border border-line" />
                <figcaption className="mt-2 text-meta text-muted">{caption}</figcaption>
              </figure>
            ))}
          </section>
        )}
        {!project.study && project.cover && (
          <section>
            <h3 className="font-heading text-h3 font-semibold text-fg">Screenshots</h3>
            <div className="mt-4 grid items-start gap-4 sm:grid-cols-[3fr_1fr]">
              <Image src={project.cover.desktop} alt={project.cover.alt} width={1440} height={900} sizes="(min-width: 768px) 540px, 90vw" className="rounded-md border border-line" />
              <Image src={project.cover.mobile} alt={project.cover.mobileAlt} width={390} height={844} sizes="(min-width: 640px) 180px, 90vw" className="mx-auto w-1/2 rounded-md border border-line sm:w-full" />
            </div>
          </section>
        )}
      </div>
    </dialog>
  );
}
