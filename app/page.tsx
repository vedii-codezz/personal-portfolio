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

// The new page (docs/Phases.md, "The pond"), off until its last pull request: NEXT_PUBLIC_POND=1 at build time.
const pond = process.env.NEXT_PUBLIC_POND === "1" ? import("@/components/pond/PondPage") : null;

export default async function Home() {
  if (pond) {
    const { PondPage } = await pond;
    return <PondPage />;
  }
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
