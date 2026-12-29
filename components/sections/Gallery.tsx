import { CaseStudy, ProjectCard } from "@/components/sections/ProjectCard";
import { Container } from "@/components/ui/Container";
import { projects } from "@/content/work";
import { DialogFallback } from "./DialogFallback";
import type { CSSProperties } from "react";

// shortcut: step 1 of the grain gallery has two projects in grains; step 2 makes this 5 and adds "More work".
const FEATURED = 2;
const pad = (n: number) => String(n).padStart(2, "0");

/** Selected Work: plain stacked cards, which gallery.css pins into one track while the pond runs (gallery.ts drives it). */
export function Gallery() {
  return (
    <>
      <div data-stop={1} className="gw" style={{ "--n": FEATURED } as CSSProperties}>
        <div className="gw-bar">
          <h2 id="work-title" className="font-heading text-h2 text-fg">Selected Work</h2>
          <ul className="flex" aria-label="Projects">
            {projects.map((p, i) => (
              <li key={p.slug}>
                <a href={`#work-${i + 1}`} className="gw-chip">
                  {pad(i + 1)}
                  <span className="sr-only">: {p.title}</span>
                </a>
              </li>
            ))}
          </ul>
          <a href="#lab" className="inline-flex min-h-11 min-w-11 items-center text-meta font-semibold text-action underline underline-offset-4">
            <span>
              Skip<span className="gw-skip"> to The Creative Lab</span>
            </span>
          </a>
        </div>
        {projects.slice(0, FEATURED).map((project, i) => (
          <div key={project.slug} className="gw-item" style={{ "--i": i } as CSSProperties}>
            {/* where the project's rest starts (the link target) and ends */}
            <span id={`work-${i + 1}`} className="gw-from" />
            <span className="gw-to" />
            <div className="gw-pin">
              <Container>
                <ProjectCard project={project} index={i} stage />
              </Container>
            </div>
          </div>
        ))}
      </div>
      <div data-cover className="relative bg-bg">
        <Container>
          {projects.slice(FEATURED).map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={FEATURED + i} />
          ))}
        </Container>
      </div>
      {projects.map((project) => (
        <CaseStudy key={project.slug} project={project} />
      ))}
      <DialogFallback />
    </>
  );
}
