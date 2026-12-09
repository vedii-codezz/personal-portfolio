import { INTRO_SCRIPT } from "@/components/motion/intro-script";
import { Preloader } from "@/components/motion/Preloader";
import { Hero } from "@/components/sections/Hero";
import { SiteHeader } from "@/components/SiteHeader";

export default function Home() {
  return (
    <>
      {/* Runs during HTML parsing, before the hero paints: decides whether the preloader plays. */}
      <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }} />
      <Preloader />
      <SiteHeader />
      <main id="main">
        <Hero />
      </main>
    </>
  );
}
