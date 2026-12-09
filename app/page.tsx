import { INTRO_SCRIPT } from "@/components/motion/intro-script";
import { Preloader } from "@/components/motion/Preloader";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { FunProject } from "@/components/sections/FunProject";
import { Hero } from "@/components/sections/Hero";
import { MinorWorks } from "@/components/sections/MinorWorks";
import { SectionStub } from "@/components/sections/SectionStub";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Preloader />
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Hero />
        <SelectedWork />
        <MinorWorks />
        <FunProject />
        <SectionStub id="story" title="My Story" />
        <SectionStub id="stack" title="Tech Stack" />
        <SectionStub id="contact" title="Have something in mind? Let’s make it real." />
      </main>
    </>
  );
}
