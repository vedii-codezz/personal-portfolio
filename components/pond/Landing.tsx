import { LOTUS } from "@/components/illustrations/lotus";
import { Button } from "@/components/ui/Button";
import { Link } from "@/components/ui/Link";
import { site } from "@/content/site";
import { Stop } from "./Stop";

/** The name stands large and centred from the first paint; the 3D draws it in the same place (host.ts, drawName). */
export function Landing() {
  return (
    <section aria-labelledby="hero-title">
      <Stop at={-1} className="pond-landing">
        {/* where the lotus will be: a soft glow, and a drawing of it when there is no 3D */}
        <div aria-hidden="true" className="pond-bud">
          <svg viewBox="0 0 120 96" className="text-deco">
            <path d={LOTUS} fill="none" stroke="currentColor" strokeWidth={0.6} strokeLinejoin="round" />
          </svg>
        </div>
        <h1 id="hero-title" className="pond-name font-heading text-fg">
          {site.fullName}
        </h1>
        <div className="pond-intro">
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
        <p aria-hidden="true" className="pond-cue">
          Scroll
        </p>
      </Stop>
    </section>
  );
}
