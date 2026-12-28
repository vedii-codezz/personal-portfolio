import { AlponaRing } from "@/components/illustrations/AlponaRing";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { site } from "@/content/site";
import { Stop } from "./Stop";

/** The name is real text until the 3D has drawn it standing on the water (.pond-word), and stays the page's <h1>. */
export function Landing() {
  return (
    <section aria-labelledby="hero-title">
      <Stop at={0} className="pond-landing">
        <AlponaRing className="pond-word pond-ring text-deco" />
        <div>
          <h1 id="hero-title" className="pond-word font-heading text-fg">
            {site.fullName}
          </h1>
          <p className="text-label font-semibold tracking-[0.14em] text-muted uppercase">{site.label}</p>
          <p className="pond-tagline mt-3 font-heading text-fg italic">{site.tagline}</p>
          <p className="mt-3">{site.intro}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-3">
            <Button href="#work">Explore my work</Button>
            <Link href="#contact" className="inline-flex min-h-11 items-center font-semibold underline-offset-[6px]">
              Get in touch
            </Link>
          </div>
        </div>
      </Stop>
    </section>
  );
}
