import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CreativeLab } from "@/components/sections/CreativeLab";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";
import { stackGroups } from "@/content/stack";
import { projects } from "@/content/work";
import { Landing } from "@/components/pond/Landing";
import { Pond } from "@/components/pond/Pond";
import { POND_SCRIPT } from "@/components/pond/pond-script";
import "@/components/pond/pond.css";
import { Reach } from "@/components/pond/Reach";
import { Stack } from "@/components/pond/Stack";
import { Story } from "@/components/pond/Story";
import { Work } from "@/components/pond/Work";

/** Each chapter's date, short enough for the grains to write; the full dates are in the text. */
const DATES = ["2025", "July 2026", "Sept 2026"];

/** One long page, with the 3D pond behind it (docs/Motion.md). */
export default function Home() {
  return (
    <div className="pond">
      <script dangerouslySetInnerHTML={{ __html: POND_SCRIPT }} />
      <Pond name={site.fullName} dates={DATES} stack={stackGroups} covers={projects.flatMap((p) => p.cover?.desktop ?? [])} />
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Landing />
        <Work />
        <div data-cover className="relative bg-bg">
          <CreativeLab />
        </div>
        <Story />
        <Stack />
        <Reach />
      </main>
      <div className="pond-foot relative bg-bg pt-10">
        <SiteFooter />
      </div>
    </div>
  );
}
