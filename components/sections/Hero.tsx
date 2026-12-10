import type { CSSProperties } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Link } from "@/components/ui/Link";
import { site } from "@/content/site";
import photoDark from "@/public/images/landscape-dark.webp";
import photoLight from "@/public/images/landscape-light.webp";

// The two duotones of Vedii's landscape photo fill the name on hover only (docs/Design.md, "Hero name"); the
// blur placeholder sits under each until it loads, and solid fg under both.
const photo = (img: typeof photoDark) => `url(${img.src}), url(${img.blurDataURL})`;
const nameStyle = { "--photo-dark": photo(photoDark), "--photo-light": photo(photoLight) } as CSSProperties;
const [firstName, ...rest] = site.fullName.split(" ");

// The loading page reveals this by scroll: .intro-wrap adds 150svh of scroll while .intro-stage is pinned,
// and the intro-* parts come in from --reveal (app/globals.css, "Loading page"). They stay at opacity 1
// under the overlay until then (LCP, SEO). Without JS: a plain, visible hero.
// Layout (V2 Phase 01, docs/Design.md "Hero layout"): label, name, tagline, intro, actions; the portrait sits
// lower on desktop, with an offset frame and a faint alpona halo. Nothing decorative behind any text.
export function Hero() {
  return (
    <div className="intro-wrap">
      <section aria-labelledby="hero-title" className="intro-stage relative isolate flex min-h-[calc(100svh-3rem)] items-center overflow-x-clip py-20 lg:py-28">
        <Container className="grid items-center gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="intro-text text-label font-semibold tracking-[0.14em] text-muted uppercase">{site.label}</p>
            {/* tabIndex -1: the loading page moves focus here when it closes */}
            <h1 id="hero-title" tabIndex={-1} style={nameStyle} className="hero-name intro-name mt-5 font-display font-semibold outline-none">
              <span className="hero-line">
                <span>{firstName}</span>
              </span>{" "}
              <span className="hero-line">
                <span>{rest.join(" ")}</span>
              </span>
            </h1>
            <div className="intro-text mt-6 space-y-5">
              <p className="font-heading text-tagline font-medium text-fg italic">{site.tagline}</p>
              <p className="max-w-[40ch] text-muted">{site.intro}</p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4 pt-4">
                <Button href="#work">Explore my work</Button>
                <Link href="#contact" className="inline-flex min-h-11 items-center font-semibold underline-offset-[6px]">
                  Get in touch
                </Link>
              </div>
            </div>
          </div>
          <div className="intro-portrait relative mx-auto w-full max-w-sm lg:col-span-5 lg:mt-32 lg:max-w-none">
            <AlponaHalo />
            <span aria-hidden="true" className="absolute inset-0 -translate-x-4 -translate-y-4 rounded-md border border-deco" />
            {/* The file is uncropped 9:16; the 4:5 frame shows face and shoulders via object-position. */}
            <div className="relative aspect-[4/5] overflow-hidden rounded-md bg-surface">
              <Image
                src="/images/profile.jpg"
                alt="Portrait of Bedantika Mondal"
                width={675}
                height={1200}
                sizes="(min-width: 1024px) 430px, 384px"
                preload
                className="h-full w-full object-cover object-[50%_18%]"
              />
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}

/** A faint alpona ring behind the portrait: 16 petals, dots and two circles, in deco. Our own drawing. */
function AlponaHalo() {
  return (
    <svg
      aria-hidden="true"
      viewBox="-100 -100 200 200"
      className="pointer-events-none absolute top-1/2 left-1/2 -z-10 aspect-square w-[125%] -translate-1/2 text-deco opacity-35"
    >
      <g fill="none" stroke="currentColor" strokeWidth={0.6}>
        <circle r={62} />
        <circle r={99} />
        {Array.from({ length: 16 }, (_, i) => (
          <g key={i} transform={`rotate(${i * 22.5})`}>
            <path d="M0-64C7-74 7-86 0-95C-7-86-7-74 0-64Z" />
            <circle cy={-97} r={1.2} fill="currentColor" stroke="none" transform="rotate(11.25)" />
          </g>
        ))}
      </g>
    </svg>
  );
}
