import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CreativeLab } from "@/components/sections/CreativeLab";
import { Contact } from "@/components/sections/Contact";
import { MyStory } from "@/components/sections/MyStory";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechStack } from "@/components/sections/TechStack";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import { stackGroups } from "@/content/stack";
import { projects } from "@/content/work";
import { instrument } from "./font";
import { Landing } from "./Landing";
import { Pond } from "./Pond";
import { POND_SCRIPT } from "./pond-script";
import "./pond.css";

/** Each chapter's date, short enough for the grains to write; the full dates are in the text. */
const DATES = ["2025", "July 2026", "Sept 2026"];

/** The page with the pond behind it (docs/Phases.md, "The pond"). */
export function PondPage() {
  return (
    <div className={`pond ${instrument.variable}`}>
      <script dangerouslySetInnerHTML={{ __html: POND_SCRIPT }} />
      <Pond name={site.fullName} dates={DATES} stack={stackGroups} covers={projects.flatMap((p) => p.cover?.desktop ?? [])} />
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Landing />
        <div data-cover className="relative bg-bg">
          <SelectedWork />
          <CreativeLab />
          <MyStory />
          <TechStack />
          <Contact />
        </div>
      </main>
      <div className="relative bg-bg pt-10">
        <SiteFooter />
      </div>
    </div>
  );
}
