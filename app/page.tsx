import { AlponaDivider } from "@/components/illustrations/AlponaDivider";
import { INTRO_SCRIPT } from "@/components/motion/intro-script";
import { Preloader } from "@/components/motion/Preloader";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Contact } from "@/components/sections/Contact";
import { FunProject } from "@/components/sections/FunProject";
import { Hero } from "@/components/sections/Hero";
import { MinorWorks } from "@/components/sections/MinorWorks";
import { MyStory } from "@/components/sections/MyStory";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechStack } from "@/components/sections/TechStack";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { site } from "@/content/site";

const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  alternateName: site.name,
  url: site.url,
  jobTitle: "Creative developer",
  sameAs: [site.github, site.linkedin],
};

export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
      <Preloader />
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Hero />
        <AlponaDivider />
        <SelectedWork />
        <AlponaDivider />
        <MinorWorks />
        <AlponaDivider />
        <FunProject />
        <AlponaDivider />
        <MyStory />
        <AlponaDivider />
        <TechStack />
        <AlponaDivider />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
