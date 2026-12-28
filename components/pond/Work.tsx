import { WorkProjects } from "@/components/sections/SelectedWork";
import { Link } from "@/components/ui/Link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/work";
import { Stop } from "./Stop";

const [first] = projects;

/** Selected Work opens on the first project's balance, made of grains; then the five projects slide over the scene. */
export function Work() {
  return (
    <section id="work" aria-labelledby="work-title">
      <Stop at={1} className="pond-work">
        <div>
          <SectionHeading id="work-title">Selected Work</SectionHeading>
          <p className="mt-6 font-heading text-h3 text-fg">{first.title}</p>
          <p className="mt-2">{first.tagline?.text}</p>
          <p className="mt-4 flex gap-6">
            <Link href="#work-1" className="inline-flex min-h-11 items-center font-semibold">
              See the project
            </Link>
          </p>
        </div>
      </Stop>
      <div data-cover className="relative bg-bg pt-8">
        <WorkProjects />
      </div>
    </section>
  );
}
