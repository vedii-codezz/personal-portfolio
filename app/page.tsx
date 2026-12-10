import { AlponaDivider } from "@/components/illustrations/AlponaDivider";
import { LoadingLotus } from "@/components/illustrations/LoadingLotus";
import { INTRO_SCRIPT } from "@/components/motion/intro-script";
import { Preloader } from "@/components/motion/Preloader";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { Contact } from "@/components/sections/Contact";
import { CreativeLab } from "@/components/sections/CreativeLab";
import { Hero } from "@/components/sections/Hero";
import { MyStory } from "@/components/sections/MyStory";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TechStack } from "@/components/sections/TechStack";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";


export default function Home() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Preloader>
        <LoadingLotus />
      </Preloader>
      <ScrollProgress />
      <SiteHeader />
      <main id="main">
        <Hero />
        <SelectedWork />
        <AlponaDivider />
        <CreativeLab />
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
